import React from 'react';
import { Brain, FileText, Sparkles, MessageSquare } from 'lucide-react';
import './MainContent.css';

const MainContent = () => {
  return (
    <div className="main-content">
      <header className="main-header">
        <div className="header-left">
          <h2 className="text-serif header-title">PDF Study Bot</h2>
          <span className="text-muted header-subtitle">Upload a document to get started</span>
        </div>
        <div className="header-right">
          <div className="status-badge">
            <span className="status-dot"></span>
            Online
          </div>
        </div>
      </header>

      <div className="hero-section">
        <div className="hero-icon-container">
          <Brain size={48} className="hero-icon" />
        </div>
        <h1 className="text-serif hero-title">PDF Study Bot</h1>
        <p className="text-muted hero-description">Upload your study materials and ask anything...</p>

        <div className="feature-grid">
          <div className="feature-card">
            <FileText size={24} className="feature-icon" />
            <h3>Upload Study Material</h3>
            <p>Drop PDFs, docs, or notes...</p>
          </div>
          <div className="feature-card">
            <Brain size={24} className="feature-icon" />
            <h3>Smart RAG Answers</h3>
            <p>Get answers from your docs...</p>
          </div>
          <div className="feature-card">
            <Sparkles size={24} className="feature-icon" />
            <h3>AI-Powered Summaries</h3>
            <p>Summarize chapters, highlight...</p>
          </div>
          <div className="feature-card">
            <MessageSquare size={24} className="feature-icon" />
            <h3>Conversational Learning</h3>
            <p>Have a natural conversation...</p>
          </div>
        </div>

        <div className="suggestion-chips">
          <button className="chip">Summarize this document for me</button>
          <button className="chip">What are the key concepts?</button>
          <button className="chip">Create a study guide</button>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
