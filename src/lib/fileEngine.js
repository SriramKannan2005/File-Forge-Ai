/* ========================================================================
   FileForge AI — File Generation Engine
   Executes generated code in a controlled manner
   ======================================================================== */

/**
 * Execute a generateFile() function string
 * @param {string} codeString - The JavaScript code containing generateFile()
 * @returns {{ success: boolean, logs: string[], error?: string }}
 */
export function executeCode(codeString) {
  const logs = [];

  // Capture console output
  const origLog = console.log;
  const origErr = console.error;
  const origWarn = console.warn;

  console.log = (...args) => {
    logs.push({ type: 'info', text: args.map(a => String(a)).join(' ') });
    origLog.apply(console, args);
  };
  console.error = (...args) => {
    logs.push({ type: 'error', text: args.map(a => String(a)).join(' ') });
    origErr.apply(console, args);
  };
  console.warn = (...args) => {
    logs.push({ type: 'info', text: args.map(a => String(a)).join(' ') });
    origWarn.apply(console, args);
  };

  try {
    // Validate code
    if (!codeString || !codeString.trim()) {
      throw new Error('No code to execute. Generate code first by describing your file in the chat.');
    }

    if (!codeString.includes('generateFile')) {
      throw new Error('Code must contain a generateFile() function.');
    }

    // Execute the code - this defines generateFile() in the eval scope
    // We wrap it to capture the function and call it
    const wrappedCode = `
      ${codeString}
      if (typeof generateFile === 'function') {
        generateFile();
      } else {
        throw new Error('generateFile() function not found in the code.');
      }
    `;

    // eslint-disable-next-line no-eval
    const result = eval(wrappedCode);

    // If result is a Promise (e.g., DOCX Packer.toBlob), handle it
    if (result && typeof result.then === 'function') {
      result.catch(err => {
        console.error('Async file generation error:', err.message);
      });
    }

    logs.push({ type: 'success', text: '✓ File generated successfully!' });

    return { success: true, logs };
  } catch (err) {
    const errorMsg = err.message || 'Unknown error during code execution';
    logs.push({ type: 'error', text: `✗ Error: ${errorMsg}` });
    return { success: false, logs, error: errorMsg };
  } finally {
    // Restore console
    console.log = origLog;
    console.error = origErr;
    console.warn = origWarn;
  }
}

/**
 * Validate code before execution
 * @param {string} codeString
 * @returns {{ valid: boolean, issues: string[] }}
 */
export function validateCode(codeString) {
  const issues = [];

  if (!codeString || !codeString.trim()) {
    issues.push('Code is empty');
    return { valid: false, issues };
  }

  if (!codeString.includes('function generateFile')) {
    issues.push('Missing generateFile() function declaration');
  }

  // Check for common issues
  if (codeString.includes('import ') || codeString.includes('require(')) {
    issues.push('Do not use import/require — libraries are pre-loaded as globals');
  }

  return { valid: issues.length === 0, issues };
}

/**
 * Get file type info
 */
export const FILE_TYPES = {
  pdf: {
    label: 'PDF',
    icon: '📄',
    color: '#ef4444',
    extension: '.pdf',
    library: 'jsPDF',
    description: 'Documents, invoices, reports, certificates',
    gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
  },
  docx: {
    label: 'DOCX',
    icon: '📝',
    color: '#3b82f6',
    extension: '.docx',
    library: 'docx.js',
    description: 'Word documents, letters, resumes, proposals',
    gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  },
  pptx: {
    label: 'PPTX',
    icon: '📊',
    color: '#f97316',
    extension: '.pptx',
    library: 'PptxGenJS',
    description: 'Presentations, pitch decks, slide shows',
    gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
  },
  xlsx: {
    label: 'XLSX',
    icon: '📗',
    color: '#22c55e',
    extension: '.xlsx',
    library: 'SheetJS',
    description: 'Spreadsheets, budgets, data tables, trackers',
    gradient: 'linear-gradient(135deg, #22c55e, #16a34a)',
  },
};
