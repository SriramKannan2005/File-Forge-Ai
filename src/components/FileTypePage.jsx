/* ========================================================================
   FileForge AI — File Type Selection Page (Page 3)
   Visual card selector for PDF, DOCX, PPTX, XLSX
   ======================================================================== */

import { FILE_TYPES } from '../lib/fileEngine';

export default function FileTypePage({ onSelect, onBack, userCode }) {
  return (
    <div className="filetype-page page-container" id="filetype-page">
      <div className="page-content">
        <div className="page-header">
          <div className="page-step-badge">Step 2 of 3</div>
          <h1 className="page-title">Choose Output Format</h1>
          <p className="page-subtitle">
            Select the file type you want to generate from your code.
          </p>
        </div>

        {/* File type cards */}
        <div className="filetype-grid" id="filetype-grid">
          {Object.entries(FILE_TYPES).map(([key, info]) => (
            <button
              key={key}
              className="filetype-card"
              onClick={() => onSelect(key)}
              id={`filetype-card-${key}`}
              style={{ '--ft-color': info.color, '--ft-gradient': info.gradient }}
            >
              <div className="filetype-card-glow" />
              <div className="filetype-card-content">
                <div className="filetype-icon">{info.icon}</div>
                <div className="filetype-info">
                  <h3 className="filetype-label">{info.label}</h3>
                  <span className="filetype-library">{info.library}</span>
                </div>
                <p className="filetype-desc">{info.description}</p>
                <div className="filetype-ext">{info.extension}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Code preview (collapsed) */}
        {userCode && (
          <details className="code-preview-details" id="code-preview-details">
            <summary className="code-preview-summary">
              <span>📄 Preview your code</span>
              <span className="preview-lines">{userCode.split('\n').length} lines</span>
            </summary>
            <pre className="code-preview-content">{userCode.substring(0, 1000)}{userCode.length > 1000 ? '\n...' : ''}</pre>
          </details>
        )}

        {/* Actions */}
        <div className="page-actions">
          <button className="btn-secondary" onClick={onBack} id="filetype-back-btn">
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}
