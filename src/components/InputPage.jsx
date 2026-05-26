/* ========================================================================
   FileForge AI — Input Page (Page 2)
   Three input methods: Paste Code, Claude API, File Upload
   ======================================================================== */

import { useState, useRef, useCallback } from 'react';
import { aiService } from '../lib/ai';

const TABS = [
  { id: 'paste', label: 'Paste Code', icon: '📋' },
  { id: 'ai', label: 'Claude API', icon: '🤖' },
  { id: 'upload', label: 'File Upload', icon: '📂' },
];

const CODE_PLACEHOLDER = `// Paste your JavaScript code here...
//
// Examples of what you can paste:
//
// • Data definitions (arrays, objects)
// • Content generation logic
// • Calculation functions
// • Any JS that produces data you want in a document
//
// The AI will adapt your code into a file generator.`;

export default function InputPage({ onSubmit, onBack, settings }) {
  const [activeTab, setActiveTab] = useState('paste');
  const [pasteCode, setPasteCode] = useState('');
  const [aiDescription, setAiDescription] = useState('');
  const [aiGeneratedCode, setAiGeneratedCode] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [uploadedCode, setUploadedCode] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Get the current code based on active tab
  const getCurrentCode = () => {
    switch (activeTab) {
      case 'paste': return pasteCode;
      case 'ai': return aiGeneratedCode;
      case 'upload': return uploadedCode;
      default: return '';
    }
  };

  const canContinue = getCurrentCode().trim().length > 0;

  // Handle continue
  const handleContinue = () => {
    const code = getCurrentCode().trim();
    if (code) {
      onSubmit(code);
    }
  };

  /* ---- Tab A: Paste Code ---- */

  const renderPasteTab = () => (
    <div className="input-tab-content" id="paste-tab-content">
      <textarea
        className="code-input-textarea"
        id="paste-code-input"
        value={pasteCode}
        onChange={(e) => setPasteCode(e.target.value)}
        placeholder={CODE_PLACEHOLDER}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
      />
    </div>
  );

  /* ---- Tab B: Claude API ---- */

  const handleGenerate = useCallback(async () => {
    if (!aiDescription.trim()) return;

    if (!aiService.hasApiKey()) {
      setAiError('API key required. Set your Anthropic API key in Settings (⚙️).');
      return;
    }

    setAiLoading(true);
    setAiError('');
    setAiGeneratedCode('');

    try {
      const result = await aiService.generateCodeFromDescription(aiDescription);
      setAiGeneratedCode(result.code);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  }, [aiDescription]);

  const renderAiTab = () => (
    <div className="input-tab-content" id="ai-tab-content">
      <div className="ai-input-section">
        <label className="input-label" htmlFor="ai-description">
          Describe what you want to create
        </label>
        <textarea
          className="ai-description-input"
          id="ai-description"
          value={aiDescription}
          onChange={(e) => setAiDescription(e.target.value)}
          placeholder="e.g., A quarterly sales report with revenue data, customer metrics, and regional breakdown..."
          rows={4}
          disabled={aiLoading}
        />

        {!aiService.hasApiKey() && (
          <div className="ai-key-notice">
            <span>🔑</span>
            <span>API key required. Configure it in <strong>Settings</strong> (⚙️) to use Claude AI.</span>
          </div>
        )}

        <button
          className="ai-generate-btn"
          id="ai-generate-btn"
          onClick={handleGenerate}
          disabled={!aiDescription.trim() || aiLoading || !aiService.hasApiKey()}
        >
          {aiLoading ? (
            <>
              <span className="spinner" />
              Generating...
            </>
          ) : (
            <>✦ Generate Code</>
          )}
        </button>

        {aiError && (
          <div className="ai-error">{aiError}</div>
        )}
      </div>

      {aiGeneratedCode && (
        <div className="ai-preview-section">
          <label className="input-label">Generated Code Preview</label>
          <textarea
            className="code-input-textarea ai-code-preview"
            value={aiGeneratedCode}
            onChange={(e) => setAiGeneratedCode(e.target.value)}
            spellCheck={false}
          />
        </div>
      )}
    </div>
  );

  /* ---- Tab C: File Upload ---- */

  const handleFile = useCallback((file) => {
    if (!file) return;
    if (!file.name.endsWith('.js') && !file.name.endsWith('.mjs') && !file.name.endsWith('.txt')) {
      setUploadedCode('');
      setUploadedFileName('');
      return;
    }

    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedCode(e.target.result);
    };
    reader.readAsText(file);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const renderUploadTab = () => (
    <div className="input-tab-content" id="upload-tab-content">
      <div
        className={`upload-zone${dragOver ? ' drag-over' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        id="upload-drop-zone"
        role="button"
        tabIndex={0}
        aria-label="Upload a JavaScript file"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".js,.mjs,.txt"
          onChange={(e) => handleFile(e.target.files[0])}
          style={{ display: 'none' }}
          id="file-input"
        />
        <div className="upload-icon">📂</div>
        <p className="upload-text">
          {uploadedFileName
            ? <>Loaded: <strong>{uploadedFileName}</strong></>
            : <>Drop a <strong>.js</strong> file here or click to browse</>
          }
        </p>
        <p className="upload-hint">Supports .js, .mjs, and .txt files</p>
      </div>

      {uploadedCode && (
        <div className="upload-preview-section">
          <label className="input-label">File Preview</label>
          <textarea
            className="code-input-textarea upload-preview"
            value={uploadedCode}
            onChange={(e) => setUploadedCode(e.target.value)}
            spellCheck={false}
          />
        </div>
      )}
    </div>
  );

  return (
    <div className="input-page page-container" id="input-page">
      <div className="page-content">
        <div className="page-header">
          <div className="page-step-badge">Step 1 of 3</div>
          <h1 className="page-title">Provide Your Code</h1>
          <p className="page-subtitle">
            Choose how you want to provide the JavaScript code that generates your content.
          </p>
        </div>

        {/* Tab bar */}
        <div className="input-tabs" id="input-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`input-tab${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={activeTab === tab.id}
              id={`tab-${tab.id}`}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="input-content">
          {activeTab === 'paste' && renderPasteTab()}
          {activeTab === 'ai' && renderAiTab()}
          {activeTab === 'upload' && renderUploadTab()}
        </div>

        {/* Actions */}
        <div className="page-actions">
          <button className="btn-secondary" onClick={onBack} id="input-back-btn">
            ← Back
          </button>
          <button
            className="btn-primary"
            onClick={handleContinue}
            disabled={!canContinue}
            id="input-continue-btn"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
