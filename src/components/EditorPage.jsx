/* ========================================================================
   FileForge AI — Editor Page (Page 4)
   Orchestrates ChatPanel + CodePanel + TokenMonitor
   Auto-fires adaptation on mount, handles chat edits
   ======================================================================== */

import { useState, useCallback, useRef, useEffect } from 'react';
import ChatPanel from './ChatPanel';
import CodePanel from './CodePanel';
import TokenMonitor from './TokenMonitor';
import { aiService } from '../lib/ai';
import { executeCode } from '../lib/fileEngine';
import { createTokenRecord, addRecord, createSessionStats, getBudgetAlert } from '../lib/tokenTracker';

let messageIdCounter = 0;

function createMessage(role, content, suggestion = '') {
  return {
    id: ++messageIdCounter,
    role,
    content,
    suggestion,
    timestamp: Date.now(),
  };
}

export default function EditorPage({
  userProvidedCode,
  fileType,
  settings,
  addToast,
}) {
  // Core state
  const [generatedCode, setGeneratedCode] = useState('');
  const [codeHistory, setCodeHistory] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [adapted, setAdapted] = useState(false);

  // Token tracking
  const [tokenSession, setTokenSession] = useState(createSessionStats());

  // Resizable panels
  const [chatWidth, setChatWidth] = useState(420);
  const resizing = useRef(false);

  // Auto-adapt on first load
  useEffect(() => {
    if (!adapted && userProvidedCode) {
      performAdaptation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * First call: adapt user-provided code into generateFile()
   */
  const performAdaptation = useCallback(async () => {
    setIsTyping(true);
    setAdapted(true);

    // Add a system message indicating adaptation
    const systemMsg = createMessage('ai', 'Adapting your code for **' + fileType.toUpperCase() + '** output...');
    setMessages([systemMsg]);

    try {
      const response = await aiService.adaptCode(userProvidedCode, fileType);

      // Track tokens
      if (response.usage) {
        const record = createTokenRecord(settings.model, 'adapt', fileType, response.usage);
        setTokenSession(prev => addRecord(prev, record));

        // Check budget
        const alert = getBudgetAlert(addRecord(tokenSession, record));
        if (alert) {
          addToast(alert.message, alert.level === 'danger' ? 'error' : 'info', 5000);
        }
      }

      // Update code
      if (response.code) {
        setGeneratedCode(response.code);
      }

      // Replace system message with actual response
      const aiMsg = createMessage('ai', response.explanation || 'Code adapted successfully.', response.suggestion || '');
      setMessages([aiMsg]);
    } catch (err) {
      const errorMsg = createMessage('ai', `**Adaptation failed:** ${err.message}\n\nPlease check your API key in Settings and try again.`);
      setMessages([errorMsg]);
    } finally {
      setIsTyping(false);
    }
  }, [userProvidedCode, fileType, settings.model, tokenSession, addToast]);

  // Code management with undo history
  const updateCode = useCallback((newCode, saveToHistory = true) => {
    if (saveToHistory && generatedCode.trim()) {
      setCodeHistory(prev => [...prev.slice(-20), generatedCode]);
    }
    setGeneratedCode(newCode);
  }, [generatedCode]);

  const handleUndo = useCallback(() => {
    if (codeHistory.length === 0) return;
    const prev = codeHistory[codeHistory.length - 1];
    setCodeHistory(h => h.slice(0, -1));
    setGeneratedCode(prev);
    addToast('Restored previous version', 'success');
  }, [codeHistory, addToast]);

  // Run code
  const handleRun = useCallback(() => {
    if (!generatedCode.trim()) {
      addToast('No code to run. Wait for adaptation to complete.', 'error');
      return;
    }

    setConsoleLogs([]);
    const result = executeCode(generatedCode);
    setConsoleLogs(result.logs);

    if (result.success) {
      addToast('File generated and downloading!', 'success');
    } else {
      addToast(`Error: ${result.error}`, 'error', 5000);
    }
  }, [generatedCode, addToast]);

  // Send chat message (edit mode)
  const handleSendMessage = useCallback(async (text) => {
    const userMsg = createMessage('user', text);
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await aiService.editCode(text, fileType, generatedCode, messages);

      // Track tokens
      if (response.usage) {
        const record = createTokenRecord(settings.model, 'edit', fileType, response.usage);
        setTokenSession(prev => addRecord(prev, record));

        // Check budget
        const newSession = addRecord(tokenSession, record);
        const alert = getBudgetAlert(newSession);
        if (alert) {
          addToast(alert.message, alert.level === 'danger' ? 'error' : 'info', 5000);
        }
      }

      // Add AI message
      const aiMsg = createMessage('ai', response.explanation || 'Code updated.', response.suggestion || '');
      setMessages(prev => [...prev, aiMsg]);

      // Update code
      if (response.code) {
        updateCode(response.code);
      }
    } catch (err) {
      const errorMsg = createMessage('ai', `**Error:** ${err.message}`);
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  }, [fileType, generatedCode, messages, settings.model, tokenSession, updateCode, addToast]);

  // Reset token session
  const handleResetTokens = useCallback(() => {
    setTokenSession(createSessionStats());
    addToast('Token session reset', 'success');
  }, [addToast]);

  // Notify App when code changes (for Header button visibility)
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('fileforge-code-change', { detail: generatedCode.trim() }));
  }, [generatedCode]);

  // Listen for run command from Header
  useEffect(() => {
    const handler = () => handleRun();
    window.addEventListener('fileforge-run', handler);
    return () => window.removeEventListener('fileforge-run', handler);
  }, [handleRun]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (generatedCode.trim()) handleRun();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        handleUndo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [generatedCode, handleRun, handleUndo]);

  // Resize handle
  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    resizing.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handle = e.currentTarget;
    handle.classList.add('active');

    const handleMouseMove = (e) => {
      if (!resizing.current) return;
      const newWidth = Math.max(280, Math.min(e.clientX, window.innerWidth - 300));
      setChatWidth(newWidth);
    };

    const handleMouseUp = () => {
      resizing.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      handle.classList.remove('active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <div className="editor-page" id="editor-page">
      <div className="editor-layout" id="editor-layout">
        <div style={{ width: chatWidth, minWidth: 280, flexShrink: 0, height: '100%' }}>
          <ChatPanel
            messages={messages}
            isTyping={isTyping}
            fileType={fileType}
            onSendMessage={handleSendMessage}
          />
        </div>

        <div
          className="resize-handle"
          id="resize-handle"
          onMouseDown={handleMouseDown}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize panels"
        />

        <CodePanel
          code={generatedCode}
          onCodeChange={(val) => setGeneratedCode(val)}
          onRun={handleRun}
          onUndo={handleUndo}
          canUndo={codeHistory.length > 0}
          consoleLogs={consoleLogs}
          fileType={fileType}
        />
      </div>

      <TokenMonitor
        session={tokenSession}
        model={settings.model}
        onReset={handleResetTokens}
      />
    </div>
  );
}
