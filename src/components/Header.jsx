/* ========================================================================
   FileForge AI — Header Component
   Page-aware header with navigation, branding, and actions
   ======================================================================== */

import { FILE_TYPES } from '../lib/fileEngine';

export default function Header({
  page,
  fileType,
  onSettingsOpen,
  onDownload,
  onNewFile,
  hasCode,
}) {
  const typeInfo = fileType ? FILE_TYPES[fileType] : null;

  return (
    <header className="header" id="app-header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon">F</div>
          <div className="logo-text">
            File<span>Forge</span> AI
          </div>
        </div>

        {/* Page 4: File type badge */}
        {page === 4 && typeInfo && (
          <div
            className="header-filetype-badge"
            style={{ '--ft-color': typeInfo.color }}
          >
            <span>{typeInfo.icon}</span>
            <span>{typeInfo.label}</span>
          </div>
        )}
      </div>

      <div className="header-center">
        {/* Step indicator for pages 2-3 */}
        {(page === 2 || page === 3) && (
          <div className="header-steps">
            <div className={`header-step${page >= 2 ? ' active' : ''}`}>
              <span className="step-dot" />
              <span>Input</span>
            </div>
            <div className="header-step-line" />
            <div className={`header-step${page >= 3 ? ' active' : ''}`}>
              <span className="step-dot" />
              <span>Format</span>
            </div>
            <div className="header-step-line" />
            <div className={`header-step${page >= 4 ? ' active' : ''}`}>
              <span className="step-dot" />
              <span>Generate</span>
            </div>
          </div>
        )}
      </div>

      <div className="header-right">
        {/* Page 4: New File button */}
        {page === 4 && (
          <button
            className="btn-secondary btn-sm"
            onClick={onNewFile}
            id="new-file-btn"
            title="Start a new file"
          >
            + New File
          </button>
        )}

        {/* Settings button */}
        <button
          className="btn-icon"
          onClick={onSettingsOpen}
          id="settings-btn"
          title="Settings"
          aria-label="Open settings"
        >
          ⚙️
        </button>

        {/* Page 4: Run & Download */}
        {page === 4 && hasCode && (
          <button
            className="btn-primary"
            onClick={onDownload}
            id="download-btn"
            title="Run code and download file"
          >
            <span>▶</span>
            Run & Download
          </button>
        )}
      </div>
    </header>
  );
}
