import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ehoAPI } from '../../services/api';

const PatientChat = () => {
  const { patientId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (patientId) {
      fetchChatHistory();
      // Set up polling for new messages (in a real app, you'd use WebSockets)
      const interval = setInterval(fetchChatHistory, 5000);
      return () => clearInterval(interval);
    }
  }, [patientId]);

  const fetchChatHistory = async () => {
    try {
      const response = await ehoAPI.getChatHistory(patientId);
      setMessages(response.data);
      if (response.data.length > 0) {
        setPatient(response.data[0].patient);
      }
    } catch (error) {
      console.error('Error fetching chat history:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setSending(true);
    try {
      await ehoAPI.sendMessage(patientId, newMessage);
      setNewMessage('');
      fetchChatHistory(); // Refresh messages
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message: ' + (error.response?.data?.message || error.message));
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">Loading chat...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow flex flex-col h-96">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600 font-medium">
              {patient?.name?.charAt(0) || 'P'}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">
              {patient?.name || 'Patient'}
            </h3>
            <p className="text-sm text-gray-500">
              {patient?.email || 'Loading...'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender_type === 'eho' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender_type === 'eho'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.message}</p>
                <p className={`text-xs mt-1 ${
                  message.sender_type === 'eho' ? 'text-primary-200' : 'text-gray-500'
                }`}>
                  {new Date(message.created_at).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message Input */}
      <div className="px-6 py-4 border-t border-gray-200">
        <form onSubmit={sendMessage} className="flex space-x-4">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            disabled={sending}
          />
          <button
            type="submit"
            disabled={sending || !newMessage.trim()}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? 'Sending...' : 'Send'}
          </button>
        </form>
      </div>

      {/* Quick Responses */}
      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
        <p className="text-sm font-medium text-gray-700 mb-2">Quick Responses:</p>
        <div className="flex flex-wrap gap-2">
          {[
            'Thank you for reaching out.',
            'I understand your concern.',
            'Let me help you with that.',
            'Please provide more details.',
            'I recommend consulting with your doctor.',
            'Stay safe and follow health guidelines.'
          ].map((quickResponse, index) => (
            <button
              key={index}
              onClick={() => setNewMessage(quickResponse)}
              className="text-xs bg-white border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-100 transition-colors"
            >
              {quickResponse}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatientChat;