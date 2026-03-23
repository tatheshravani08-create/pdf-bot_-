import React from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import MainContent from './components/MainContent/MainContent';
import ChatInput from './components/ChatInput/ChatInput';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <MainContent />
        <ChatInput />
      </div>
    </div>
  );
}

export default App;