import React, { useState, useEffect } from 'react';
import { ehoAPI } from '../../services/api';

const ChatList = () => {
  const [activeChats, setActiveChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActiveChats();
    // Poll for updates every 10 seconds
    const interval = setInterval(fetchActiveChats, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchActiveChats = async () => {
    try {
      const response = await ehoAPI.getActiveChats();
      setActiveChats(response.data);
    } catch (error) {
      console.error('Error fetching active chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const openChat = (patientId) => {
    window.location.href = `/eho/chat/${patientId}`;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">Loading chats...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Patient Chats</h2>

      {activeChats.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="text-gray-500 mb-4">No active chats yet.</p>
          <a
            href="/eho/patients"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            Browse Patients
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {activeChats.map((chat) => (
            <div
              key={chat.patient.id}
              onClick={() => openChat(chat.patient.id)}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-medium text-lg">
                    {chat.patient.name.charAt(0)}
                  </span>
                </div>
              </div>
              
              <div className="ml-4 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">
                    {chat.patient.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    {chat.unread_count > 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {chat.unread_count} new
                      </span>
                    )}
                    <span className="text-xs text-gray-500">
                      {chat.last_message ? new Date(chat.last_message.created_at).toLocaleDateString() : 'No messages'}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 mt-1">
                  {chat.patient.email}
                </p>
                
                {chat.last_message && (
                  <p className="text-sm text-gray-600 mt-2 truncate">
                    <span className="font-medium">
                      {chat.last_message.sender_type === 'eho' ? 'You: ' : `${chat.patient.name}: `}
                    </span>
                    {chat.last_message.message}
                  </p>
                )}
              </div>
              
              <div className="ml-4">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Chat Statistics */}
      {activeChats.length > 0 && (
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{activeChats.length}</p>
              <p className="text-sm text-gray-500">Active Chats</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">
                {activeChats.reduce((sum, chat) => sum + chat.unread_count, 0)}
              </p>
              <p className="text-sm text-gray-500">Unread Messages</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {activeChats.filter(chat => chat.last_message && 
                  new Date(chat.last_message.created_at).toDateString() === new Date().toDateString()
                ).length}
              </p>
              <p className="text-sm text-gray-500">Today's Conversations</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatList;