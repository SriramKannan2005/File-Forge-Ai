/* ========================================================================
   FileForge AI — Code Panel Component
   Code editor textarea with action bar and console output
   ======================================================================== */

import { useState, useRef, useEffect } from 'react';
import { FILE_TYPES } from '../lib/fileEngine';

export default function CodePanel({ code, onCodeChange, onRun, onUndo, canUndo, consoleLogs, fileType }) {
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef(null);
  const typeInfo = FILE_TYPES[fileType];

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleKeyDown = (e) => {
    // Tab key inserts spaces
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.target;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      onCodeChange(newValue);
      // Restore cursor
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }

    // Ctrl+Enter to run
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onRun();
    }

    // Ctrl+Z to undo
    if (e.key === 'z' && (e.ctrlKey || e.metaKey) && canUndo) {
      // Let the app-level undo handle it if needed
    }
  };

  return (
    <div className="code-panel" id="code-panel">
      {/* Action Bar */}
      <div className="code-panel-header" id="code-panel-header">
        <div className="code-panel-title">
          <span className="dot"></span>
          <span>generateFile.js</span>
          <span style={{ opacity: 0.5, fontSize: 11 }}>— {typeInfo?.library || ''}</span>
        </div>

        <div className="code-panel-actions">
          {canUndo && (
            <button
              className="code-action-btn"
              onClick={onUndo}
              id="undo-btn"
              title="Undo (restore previous code)"
            >
              ↶ Undo
            </button>
          )}

          <button
            className="code-action-btn"
            onClick={handleCopy}
            id="copy-btn"
            title="Copy code to clipboard"
            disabled={!code}
          >
            {copied ? '✓ Copied' : '📋 Copy'}
          </button>

          <button
            className="code-action-btn run-btn"
            onClick={onRun}
            id="run-btn"
            title="Run code and download file (Ctrl+Enter)"
            disabled={!code}
          >
            ▶ Run & Download
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="code-editor-container" id="code-editor-container">
        {code ? (
          <textarea
            ref={textareaRef}
            className="code-editor-textarea"
            id="code-editor"
            value={code}
            onChange={(e) => onCodeChange(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
          />
        ) : (
          <div className="code-empty-state">
            <div className="empty-icon">{'{ }'}</div>
            <p>No code yet. Describe what you want in the chat and I'll generate the code here.</p>
            <p style={{ fontSize: 12, opacity: 0.5 }}>Supports PDF, DOCX, PPTX & XLSX</p>
          </div>
        )}
      </div>

      {/* Console */}
      {consoleLogs.length > 0 && (
        <div className="console-panel" id="console-panel">
          <div className="console-header">
            <span>Console Output</span>
            <span style={{ fontSize: 10, opacity: 0.5 }}>{consoleLogs.length} lines</span>
          </div>
          <div className="console-content">
            {consoleLogs.map((log, i) => (
              <div key={i} className={`console-line ${log.type}`}>
                {log.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
