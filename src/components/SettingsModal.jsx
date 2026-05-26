/* ========================================================================
   FileForge AI — Settings Modal Component
   API key, model selector, and mode configuration
   Persists API key to localStorage
   ======================================================================== */

import { useState, useEffect } from 'react';

const MODELS = [
  { id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4', desc: 'Fast & cost-effective' },
  { id: 'claude-opus-4-20250514', label: 'Claude Opus 4', desc: 'Highest quality (5× cost)' },
];

export default function SettingsModal({ isOpen, onClose, settings, onSave }) {
  const [apiKey, setApiKey] = useState(settings.apiKey || '');
  const [model, setModel] = useState(settings.model || 'claude-sonnet-4-20250514');

  useEffect(() => {
    setApiKey(settings.apiKey || '');
    setModel(settings.model || 'claude-sonnet-4-20250514');
  }, [settings, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmedKey = apiKey.trim();

    // Persist to localStorage
    if (trimmedKey) {
      localStorage.setItem('fileforge_api_key', trimmedKey);
    } else {
      localStorage.removeItem('fileforge_api_key');
    }
    localStorage.setItem('fileforge_model', model);

    onSave({
      apiKey: trimmedKey,
      model,
    });
    onClose();
  };

  const handleClearKey = () => {
    setApiKey('');
    localStorage.removeItem('fileforge_api_key');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className="modal-overlay"
      id="settings-modal-overlay"
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
    >
      <div className="modal" id="settings-modal">
        <div className="modal-header">
          <h2 className="modal-title">⚙️ Settings</h2>
          <button
            className="modal-close"
            onClick={onClose}
            id="settings-close-btn"
            aria-label="Close settings"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          {/* API Key */}
          <div className="form-group">
            <label className="form-label" htmlFor="api-key-input">
              Anthropic API Key
            </label>
            <div className="input-with-action">
              <input
                type="password"
                className="form-input"
                id="api-key-input"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-api..."
                autoComplete="off"
              />
              {apiKey && (
                <button
                  className="input-action-btn"
                  onClick={handleClearKey}
                  title="Clear API key"
                  type="button"
                >
                  ✕
                </button>
              )}
            </div>
            <p className="form-hint">
              Stored locally in your browser. Never sent to our servers.
              Get your key from{' '}
              <a
                href="https://console.anthropic.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-accent)' }}
              >
                console.anthropic.com
              </a>
            </p>
          </div>

          {/* Model Selector */}
          <div className="form-group">
            <label className="form-label">Model</label>
            <div className="model-selector">
              {MODELS.map((m) => (
                <button
                  key={m.id}
                  className={`model-option${model === m.id ? ' active' : ''}`}
                  onClick={() => setModel(m.id)}
                  id={`model-${m.id}`}
                  type="button"
                >
                  <div className="model-option-header">
                    <span className="model-radio">{model === m.id ? '●' : '○'}</span>
                    <span className="model-name">{m.label}</span>
                  </div>
                  <span className="model-desc">{m.desc}</span>
                </button>
              ))}
            </div>
            <p className="form-hint">
              Sonnet is recommended for iteration. Use Opus for final, high-quality output.
            </p>
          </div>

          {/* About */}
          <div className="form-group" style={{ marginTop: 24 }}>
            <label className="form-label">About</label>
            <p className="form-hint" style={{ lineHeight: 1.7 }}>
              <strong style={{ color: 'var(--text-primary)' }}>FileForge AI</strong> generates professional documents
              using browser-based libraries. Supports PDF (jsPDF), DOCX (docx.js), PPTX (PptxGenJS), and XLSX (SheetJS).
              <br /><br />
              Built with React + Vite · Powered by Claude
            </p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose} id="settings-cancel-btn">
            Cancel
          </button>
          <button className="btn-primary" onClick={handleSave} id="settings-save-btn">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
