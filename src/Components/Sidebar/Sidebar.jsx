import React from 'react';
import { Plus, Search, ChevronLeft, UploadCloud, MessageSquare } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="text-serif logo">PDF Bot</h1>
        <button className="icon-button"><ChevronLeft size={20} /></button>
      </div>

      <div className="sidebar-actions">
        <button className="new-chat-btn">
          <Plus size={18} />
          New Chat
        </button>

        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search chats..." className="search-input" />
        </div>
      </div>

      <div className="sidebar-section">
        <h2 className="section-title">Recent Chats</h2>
        <div className="chat-item active">
          <div className="chat-item-content">
            <span className="chat-title">Current Conversation</span>
            <span className="chat-meta">Today • 2 messages</span>
          </div>
        </div>
      </div>

      <div className="sidebar-section bottom-section">
        <h2 className="section-title">Uploaded Documents (0)</h2>
        <div className="empty-state">
          <UploadCloud size={24} className="empty-icon" />
          <p>No documents yet</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
