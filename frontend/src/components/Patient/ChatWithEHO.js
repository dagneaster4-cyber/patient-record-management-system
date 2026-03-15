import React, { useState, useEffect } from 'react';
import { patientAPI } from '../../services/api';

const ChatWithEHO = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      // Mock data for now
      setMessages([
        {
          id: 1,
          sender: 'eho',
          sender_name: 'Dr. Meron Assefa (EHO)',
          message: 'Hello! How can I help you with your health concerns today?',
          created_at: '2024-01-30T10:00:00Z'
        },
        {
          id: 2,
          sender: 'patient',
          sender_name: 'You',
          message: 'I have been experiencing some respiratory issues lately.',
          created_at: '2024-01-30T10:05:00Z'
        },
        {
          id: 3,
          sender: 'eho',
          sender_name: 'Dr. Meron Assefa (EHO)',
          message: 'I understand your concern. Can you describe the symptoms in more detail? When did they start?',
          created_at: '2024-01-30T10:07:00Z'
        }
      ]);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const message = {
        id: messages.length + 1,
        sender: 'patient',
        sender_name: 'You',
        message: newMessage,
        created_at: new Date().toISOString()
      };

      setMessages([...messages, message]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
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
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Chat with EHO</h2>
          <p className="text-sm text-gray-600">Communicate with Environmental Health Officer</p>
        </div>

        {/* Messages */}
        <div className="p-6">
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender === 'patient'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-900'
                  }`}
                >
                  <p className="text-sm font-medium mb-1">{message.sender_name}</p>
                  <p className="text-sm">{message.message}</p>
                  <p className="text-xs mt-1 opacity-75">
                    {new Date(message.created_at).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <form onSubmit={sendMessage} className="mt-6">
            <div className="flex space-x-4">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Health Tips */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Health Tips from EHO</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Environmental Safety</h4>
            <p className="text-sm text-blue-700">
              Keep your living environment clean and well-ventilated to prevent respiratory issues.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Water Quality</h4>
            <p className="text-sm text-green-700">
              Always use clean, treated water for drinking and cooking to prevent waterborne diseases.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWithEHO;