import React from 'react';
import { Paperclip, Mic, Send } from 'lucide-react';
import './ChatInput.css';

const ChatInput = () => {
  return (
    <div className="chat-input-wrapper">
      <div className="chat-input-container">
        <button className="icon-button attach-btn">
          <Paperclip size={20} />
        </button>
        
        <textarea 
          className="chat-textarea" 
          placeholder="Ask about your study material..."
          rows={1}
        />
        
        <div className="chat-actions-right">
          <button className="icon-button mic-btn">
            <Mic size={20} />
          </button>
          <button className="send-btn">
            <Send size={18} />
          </button>
        </div>
      </div>
      <p className="disclaimer">
        PDF Bot may occasionally provide inaccurate information. Please verify important facts.
      </p>
    </div>
  );
};

export default ChatInput;
