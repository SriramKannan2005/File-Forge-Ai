/* ========================================================================
   FileForge AI — Main Application
   4-page state machine: Landing → Input → FileType → Editor
   ======================================================================== */

import { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import InputPage from './components/InputPage';
import FileTypePage from './components/FileTypePage';
import EditorPage from './components/EditorPage';
import SettingsModal from './components/SettingsModal';
import ToastContainer from './components/ToastContainer';
import { aiService } from './lib/ai';

let toastIdCounter = 0;

export default function App() {
  // Page state machine (1-4)
  const [page, setPage] = useState(1);

  // Flow data
  const [userProvidedCode, setUserProvidedCode] = useState('');
  const [selectedFileType, setSelectedFileType] = useState('');

  // Settings
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState(() => {
    // Load persisted settings
    const savedKey = localStorage.getItem('fileforge_api_key') || '';
    const savedModel = localStorage.getItem('fileforge_model') || 'claude-sonnet-4-20250514';
    return {
      apiKey: savedKey,
      model: savedModel,
    };
  });

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Editor page key — forces remount when starting a new file
  const [editorKey, setEditorKey] = useState(0);

  // Sync AI service with settings
  useEffect(() => {
    aiService.setApiKey(settings.apiKey);
    aiService.setModel(settings.model);
  }, [settings]);

  // Toast helpers
  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = ++toastIdCounter;
    setToasts(prev => [...prev, { id, message, type, duration }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Page transitions
  const goToPage = useCallback((pageNum) => {
    setPage(pageNum);
  }, []);

  // Page 1 → 2
  const handleStartBuilding = useCallback(() => {
    goToPage(2);
  }, [goToPage]);

  // Page 2 → 3
  const handleCodeSubmit = useCallback((code) => {
    setUserProvidedCode(code);
    goToPage(3);
  }, [goToPage]);

  // Page 3 → 4
  const handleFileTypeSelect = useCallback((type) => {
    setSelectedFileType(type);
    setEditorKey(prev => prev + 1); // Force fresh EditorPage mount
    goToPage(4);
  }, [goToPage]);

  // Page 4 → 2 (New File)
  const handleNewFile = useCallback(() => {
    setUserProvidedCode('');
    setSelectedFileType('');
    goToPage(2);
  }, [goToPage]);

  // Page N → N-1
  const handleBack = useCallback(() => {
    if (page > 1) {
      goToPage(page - 1);
    }
  }, [page, goToPage]);

  // Settings
  const handleSaveSettings = useCallback((newSettings) => {
    setSettings(newSettings);
    addToast('Settings saved', 'success');
  }, [addToast]);

  // Run code (called from header on Page 4)
  const [editorRunTrigger, setEditorRunTrigger] = useState(0);
  const handleDownload = useCallback(() => {
    // This will be handled by EditorPage directly via ref
    // For now, dispatch a custom event
    window.dispatchEvent(new CustomEvent('fileforge-run'));
  }, []);

  // Track if editor has code (for header button visibility)
  const [hasEditorCode, setHasEditorCode] = useState(false);

  // Listen for code changes from EditorPage
  useEffect(() => {
    const handler = (e) => setHasEditorCode(!!e.detail);
    window.addEventListener('fileforge-code-change', handler);
    return () => window.removeEventListener('fileforge-code-change', handler);
  }, []);

  return (
    <div className="app-container" id="app-container">
      {/* Header — shown on all pages except landing */}
      {page > 1 && (
        <Header
          page={page}
          fileType={selectedFileType}
          onSettingsOpen={() => setSettingsOpen(true)}
          onDownload={handleDownload}
          onNewFile={handleNewFile}
          hasCode={hasEditorCode}
        />
      )}

      {/* Page content */}
      <div className={`page-wrapper page-${page}`} id="page-wrapper">
        {page === 1 && (
          <LandingPage onStart={handleStartBuilding} />
        )}

        {page === 2 && (
          <InputPage
            onSubmit={handleCodeSubmit}
            onBack={handleBack}
            settings={settings}
          />
        )}

        {page === 3 && (
          <FileTypePage
            onSelect={handleFileTypeSelect}
            onBack={handleBack}
            userCode={userProvidedCode}
          />
        )}

        {page === 4 && (
          <EditorPage
            key={editorKey}
            userProvidedCode={userProvidedCode}
            fileType={selectedFileType}
            settings={settings}
            addToast={addToast}
          />
        )}
      </div>

      {/* Landing page has its own settings button */}
      {page === 1 && (
        <button
          className="landing-settings-btn btn-icon"
          onClick={() => setSettingsOpen(true)}
          id="landing-settings-btn"
          title="Settings"
          aria-label="Open settings"
        >
          ⚙️
        </button>
      )}

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
