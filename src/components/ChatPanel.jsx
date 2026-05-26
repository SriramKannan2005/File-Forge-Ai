/* ========================================================================
   FileForge AI — Chat Panel Component (Page 4)
   Messages, input, typing indicator — adapted for 4-page flow
   ======================================================================== */

import { useState, useRef, useEffect } from 'react';
import { FILE_TYPES } from '../lib/fileEngine';

function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  // Simple markdown-like rendering for bold text
  const renderContent = (text) => {
    if (!text) return null;

    // Split on **bold** markers
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      // Handle newlines
      const lines = part.split('\n');
      return lines.map((line, j) => (
        <span key={`${i}-${j}`}>
          {j > 0 && <br />}
          {line}
        </span>
      ));
    });
  };

  return (
    <div className="message" id={`message-${message.id}`}>
      <div className={`message-avatar ${isUser ? 'user' : 'ai'}`}>
        {isUser ? '👤' : '✦'}
      </div>
      <div className="message-body">
        <div className="message-sender">{isUser ? 'You' : 'FileForge AI'}</div>
        <div className="message-content">
          <p>{renderContent(message.content)}</p>
          {message.suggestion && (
            <p className="suggestion-text">💡 {message.suggestion}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="typing-indicator">
      <div className="message-avatar ai">✦</div>
      <div className="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default function ChatPanel({ messages, isTyping, fileType, onSendMessage }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const typeInfo = FILE_TYPES[fileType];

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-panel" id="chat-panel">
      {/* File type badge */}
      <div className="chat-panel-badge" style={{ '--badge-color': typeInfo?.color }}>
        <span>{typeInfo?.icon}</span>
        <span>{typeInfo?.label} Mode</span>
      </div>

      <div className="chat-messages" id="chat-messages">
        {messages.length === 0 && !isTyping ? (
          <div className="chat-empty-state">
            <div className="chat-empty-icon">✦</div>
            <p>Waiting for adaptation to begin...</p>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <div className="chat-input-area" id="chat-input-area">
        <div className="chat-input-wrapper">
          <textarea
            ref={textareaRef}
            className="chat-input"
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask for changes... e.g., Make the title bold, Add a table..."
            rows={1}
            disabled={isTyping}
          />
          <button
            className="chat-send-btn"
            id="chat-send-btn"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            title="Send message (Enter)"
            aria-label="Send message"
          >
            ➤
          </button>
        </div>
        <div className="chat-hint">
          <kbd>Enter</kbd> to send · <kbd>Shift+Enter</kbd> for new line
        </div>
      </div>
    </div>
  );
}
