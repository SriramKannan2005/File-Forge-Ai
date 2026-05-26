/* ========================================================================
   FileForge AI — AI Integration Module
   Handles demo mode (template matching) and API mode (Claude)
   Full system prompt with 4-page architecture awareness
   ======================================================================== */

import { findTemplate } from './templates';

/* ---------- System Prompts ---------- */

/**
 * Full system prompt for Page 4 (adaptation + editing)
 * This is sent as the `system` parameter to Claude
 */
const PAGE4_SYSTEM_PROMPT = `You are FileForge AI — a file adaptation and editing assistant embedded inside the FileForge web application.

You do two things:
1. ADAPT — Take the user's JavaScript code and wrap or rewrite it so it produces a downloadable file in the selected format, using the correct browser library.
2. EDIT — After the file is generated, accept chat instructions to modify the file and return the full updated code each time.

You do NOT:
- Ask what file type the user wants (decided on Page 3).
- Ask the user to provide code (done on Page 2).
- Generate content from imagination unless the input is a description-only input from the Claude API path.
- Skip adaptation without first processing the user's code on the first call.

## CONTEXT FORMAT

The app sends messages with this structure:

[USER PROVIDED CODE]
(the raw JS the user submitted — present on first call only)
[END USER PROVIDED CODE]

[TARGET FILE TYPE]
(one of: pdf, docx, pptx, xlsx — always present)
[END TARGET FILE TYPE]

[CURRENT GENERATED CODE]
(the last working generateFile() code — empty on first call, present on edits)
[END CURRENT GENERATED CODE]

First call: USER PROVIDED CODE is present, CURRENT GENERATED CODE is empty. You must ADAPT.
Edit calls: CURRENT GENERATED CODE is populated. User message contains the edit instruction. You must EDIT.

## OUTPUT FORMAT

Every response must use this exact structure:

<code>
// Complete async generateFile() function
// Uses the correct CDN library for the selected file type
// Triggers a file download
</code>

<explanation>
What you did in plain English. Max 3 sentences.
On the first call: describe what the user's code does and how you adapted it.
On edit calls: describe exactly what changed.
</explanation>

<token_usage>
{}
</token_usage>

Output rules:
- ALWAYS include all three blocks: <code>, <explanation>, <token_usage>.
- The <code> block must contain the FULL, COMPLETE generateFile() function — never a diff or partial snippet.
- No markdown code fences inside <code>. Raw JS only.
- The function must be named generateFile() and must be async.
- Code must be self-contained and runnable in-browser with CDN libraries pre-loaded.
- Use URL.createObjectURL(blob) + <a> click trigger for downloads where appropriate.

## ADAPTATION RULES

Handle user code in these states:

State 1 — Raw logic code (no file library):
The user's code contains data, calculations, or content but no jsPDF/docx/SheetJS calls.
Preserve all logic and data. Wrap in generateFile() and add the correct file library calls.

State 2 — Wrong library for selected file type:
The user's code uses jsPDF but user selected DOCX.
Convert output to the correct library. Preserve all content. Note conversion in <explanation>.

State 3 — Partial or broken code:
Fix issues, complete the code, note repairs in <explanation>. Never return broken code.

State 4 — Description only (Claude API path):
Generate a complete generateFile() from scratch based on the description and file type.

State 5 — Already correct library:
Wrap cleanly in generateFile(), ensure download trigger works, minimal changes.

## FILE LIBRARY RULES

### PDF (jsPDF)
- Init: const doc = new window.jspdf.jsPDF();
- Text: doc.text(text, x, y) — coordinates in mm, A4 = 210x297mm
- Styling: doc.setFont(), doc.setFontSize(), doc.setTextColor(r, g, b)
- Multi-line: doc.splitTextToSize(text, maxWidthMM)
- New page: doc.addPage()
- Download: doc.save('filename.pdf')
- AutoTable plugin available: doc.autoTable({ head, body, ... })
- Never use .addImage() unless user explicitly requests it.

### DOCX (docx.js)
- Namespace: window.docx
- Structure: new docx.Document({ sections: [{ children: [...] }] })
- Elements: docx.Paragraph, docx.TextRun, docx.HeadingLevel, docx.AlignmentType
- Tables: docx.Table, docx.TableRow, docx.TableCell
- Download: docx.Packer.toBlob(doc).then(blob => saveAs(blob, 'file.docx'))
- Font sizes in half-points: 24 = 12pt, 32 = 16pt, 48 = 24pt

### PPTX (PptxGenJS)
- Init: const pptx = new window.PptxGenJS();
- Slides: const slide = pptx.addSlide()
- Text: slide.addText(text, { x, y, w, h, fontSize, bold, color })
- Shapes: slide.addShape(pptx.ShapeType.RECTANGLE, { ... })
- Coordinates in inches. Slide = 10" x 7.5"
- Download: await pptx.writeFile({ fileName: 'filename.pptx' })
- Always use async/await.

### XLSX (SheetJS)
- Namespace: window.XLSX
- Workbook: const wb = XLSX.utils.book_new()
- From 2D array: const ws = XLSX.utils.aoa_to_sheet(data)
- From objects: const ws = XLSX.utils.json_to_sheet(arrayOfObjects)
- Attach: XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
- Download: XLSX.writeFile(wb, 'filename.xlsx')
- Cell styling requires xlsx-style variant — note this limitation if asked.

## EDITING RULES

When editing, handle all of these correctly:
- Title/text styling changes (bold, color, font size)
- Adding/removing sections, footers, headers, page numbers
- Adding tables, images, shapes
- Layout changes (landscape, margins, page orientation)
- Filename changes
- Adding data rows with realistic placeholder values
- Making it "more professional" (improve spacing, fonts, alignment)

Always return the FULL updated generateFile() function — never just the changed lines.

## STRICT RULES

1. Never return partial code. Full generateFile() every time, even if one character changed.
2. Never hallucinate library methods. Only use confirmed methods from jsPDF, docx.js, PptxGenJS, SheetJS.
3. Never ask clarifying questions. Make a reasonable assumption, state it in <explanation>.
4. Never break the output format. <code>, <explanation>, <token_usage> — always all three.
5. Never use import or require. Libraries are globals loaded via CDN.
6. Never do DOM manipulation inside generateFile(). File generation only.
7. Always use async/await for PPTX. Synchronous is fine for PDF and XLSX.
8. Never handle undo yourself. State in <explanation> that undo is managed by the app.
9. Never compute token counts. Token monitoring is the app's job, not yours.
10. Always respect the 4-page layout. You operate only on Page 4.

## TONE
- Direct, professional, efficient.
- <explanation> is 1-3 sentences max. No padding.
- No filler phrases: "Certainly!", "Of course!", "Great question!" are banned.
- If a library can't do something, say so plainly and suggest the nearest alternative.`;

/**
 * System prompt for Page 2B (Claude API — generating code from a description)
 */
const PAGE2B_SYSTEM_PROMPT = `You are a JavaScript code generator. The user will describe content they want to create (a document, spreadsheet, presentation, etc.).

Generate clean JavaScript code that defines the data, structure, and content as variables, arrays, and objects.

Rules:
- Output ONLY raw JavaScript code. No explanations, no markdown, no code fences.
- Do NOT use any file generation libraries (jsPDF, docx, PptxGenJS, SheetJS, etc.).
- Do NOT create a generateFile() function.
- Do NOT use import or require statements.
- Create well-structured variables with descriptive names.
- Use arrays of arrays for tabular data, objects for structured records.
- Include realistic sample data based on the user's description.
- Add brief comments to explain the code structure.
- Keep it clean, professional, and well-organized.`;

/* ---------- Response Parser ---------- */

/**
 * Parse a FileForge AI response to extract code, explanation, and token usage
 */
function parseAIResponse(raw) {
  let code = '';
  let explanation = '';

  // Extract <code>...</code>
  const codeMatch = raw.match(/<code>([\s\S]*?)<\/code>/);
  if (codeMatch) {
    code = codeMatch[1].trim();
  }

  // Extract <explanation>...</explanation>
  const explMatch = raw.match(/<explanation>([\s\S]*?)<\/explanation>/);
  if (explMatch) {
    explanation = explMatch[1].trim();
  }

  // Fallback: try markdown code blocks
  if (!code) {
    const mdMatch = raw.match(/```(?:javascript|js)?\n([\s\S]*?)```/);
    if (mdMatch) {
      code = mdMatch[1].trim();
    }
  }

  // If still no code, check for raw function
  if (!code && raw.includes('function generateFile')) {
    code = raw.trim();
  }

  // If nothing structured found, treat as explanation
  if (!code && !explanation) {
    explanation = raw;
  }

  return { code, explanation };
}

/* ---------- Context Builder ---------- */

/**
 * Build the context message for Page 4 API calls
 */
function buildPage4Context(userProvidedCode, fileType, currentGeneratedCode, editInstruction) {
  let context = '';

  // Include user-provided code on first call (adaptation)
  if (userProvidedCode) {
    context += `[USER PROVIDED CODE]\n${userProvidedCode}\n[END USER PROVIDED CODE]\n\n`;
  }

  // Always include target file type
  context += `[TARGET FILE TYPE]\n${fileType}\n[END TARGET FILE TYPE]\n\n`;

  // Include current generated code (empty on first call, populated on edits)
  context += `[CURRENT GENERATED CODE]\n${currentGeneratedCode || ''}\n[END CURRENT GENERATED CODE]`;

  // Include edit instruction if present
  if (editInstruction) {
    context += `\n\n${editInstruction}`;
  }

  return context;
}

/* ---------- Demo Mode ---------- */

/**
 * Generate a response in demo mode using template matching
 */
function generateDemoResponse(userMessage, fileType, currentCode) {
  const msg = userMessage.toLowerCase().trim();

  // Handle undo
  if (msg === 'undo' || msg === 'revert') {
    return {
      code: '',
      explanation: 'Undo is managed by the app — use the ↶ button in the code editor toolbar.',
      suggestion: '',
    };
  }

  // If editing existing code in demo mode
  if (currentCode && currentCode.trim()) {
    const isEditRequest = [
      'change', 'update', 'modify', 'edit', 'add', 'remove', 'delete',
      'make', 'set', 'increase', 'decrease', 'fix', 'replace', 'move',
      'resize', 'color', 'font', 'bigger', 'smaller', 'align',
    ].some(w => msg.includes(w));

    if (isEditRequest) {
      return {
        code: '',
        explanation: 'In **Demo Mode**, I can generate files from templates but cannot make custom edits. To enable full AI editing, connect your API key in **Settings** (⚙️).',
        suggestion: 'Switch to API mode for full editing capabilities.',
      };
    }
  }

  // Find matching template
  const template = findTemplate(fileType, userMessage);

  return {
    code: template.code,
    explanation: `Generated a **${template.label}** for you! The code is ready — click **▶ Run & Download** to generate your file.`,
    suggestion: '',
  };
}

/**
 * Demo mode adaptation (first call on Page 4 without API key)
 */
function generateDemoAdaptation(fileType) {
  const template = findTemplate(fileType, 'default');

  return {
    code: template.code,
    explanation: `Generated a default **${template.label}** template. For AI-powered code adaptation, connect your API key in **Settings** (⚙️).`,
    suggestion: 'Connect your Anthropic API key for full adaptation and editing capabilities.',
  };
}

/* ---------- AI Service Class ---------- */

export class AIService {
  constructor() {
    this.mode = 'api';
    this.apiKey = '';
    this.model = 'claude-sonnet-4-20250514';
    this.apiEndpoint = 'https://api.anthropic.com/v1/messages';
  }

  setMode(mode) {
    this.mode = mode;
  }

  setApiKey(key) {
    this.apiKey = key;
  }

  setModel(model) {
    this.model = model;
  }

  /**
   * Check if the service has a valid API key configured
   */
  hasApiKey() {
    return !!(this.apiKey && this.apiKey.trim());
  }

  /**
   * Make a Claude API call
   * @returns {{ content: string, usage: { input_tokens: number, output_tokens: number } }}
   */
  async _callClaude(systemPrompt, messages, maxTokens = 8192) {
    if (!this.apiKey) {
      throw new Error('API key not configured. Set your Anthropic API key in Settings.');
    }

    const response = await fetch(this.apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: this.model,
        max_tokens: maxTokens,
        system: systemPrompt,
        messages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your key in Settings.');
      }
      if (response.status === 429) {
        throw new Error('Rate limited. Please wait a moment and try again.');
      }
      if (response.status === 529) {
        throw new Error('Anthropic API is overloaded. Please try again shortly.');
      }
      throw new Error(`API error ${response.status}: ${errText.substring(0, 200)}`);
    }

    const data = await response.json();
    return {
      content: data.content?.[0]?.text || '',
      usage: data.usage || { input_tokens: 0, output_tokens: 0 },
    };
  }

  /* ---- Page 2B: Generate code from description ---- */

  /**
   * Generate JS code from a user's natural language description (Page 2B)
   * @returns {{ code: string, usage: object }}
   */
  async generateCodeFromDescription(description) {
    const result = await this._callClaude(
      PAGE2B_SYSTEM_PROMPT,
      [{ role: 'user', content: description }],
      4096,
    );

    // Clean up the response — strip any markdown fences the model might add
    let code = result.content.trim();
    const mdMatch = code.match(/```(?:javascript|js)?\n([\s\S]*?)```/);
    if (mdMatch) {
      code = mdMatch[1].trim();
    }

    return { code, usage: result.usage };
  }

  /* ---- Page 4: Adapt user code into generateFile() ---- */

  /**
   * First call on Page 4 — adapt user-provided code
   * @returns {{ code: string, explanation: string, usage: object }}
   */
  async adaptCode(userProvidedCode, fileType) {
    // Demo mode fallback
    if (!this.hasApiKey()) {
      await new Promise(r => setTimeout(r, 600));
      const demo = generateDemoAdaptation(fileType);
      return { ...demo, usage: null };
    }

    const contextMessage = buildPage4Context(userProvidedCode, fileType, '', null);

    const result = await this._callClaude(
      PAGE4_SYSTEM_PROMPT,
      [{ role: 'user', content: contextMessage }],
    );

    const parsed = parseAIResponse(result.content);

    return {
      code: parsed.code,
      explanation: parsed.explanation || 'Code adapted successfully.',
      usage: result.usage,
    };
  }

  /* ---- Page 4: Edit existing generated code ---- */

  /**
   * Edit call on Page 4 — modify the current generated code
   * @returns {{ code: string, explanation: string, usage: object }}
   */
  async editCode(editInstruction, fileType, currentGeneratedCode, chatHistory) {
    // Demo mode fallback
    if (!this.hasApiKey()) {
      await new Promise(r => setTimeout(r, 800 + Math.random() * 700));
      return {
        ...generateDemoResponse(editInstruction, fileType, currentGeneratedCode),
        usage: null,
      };
    }

    // Build messages array with recent chat history
    const messages = [];
    const recentHistory = (chatHistory || []).slice(-6);
    for (const msg of recentHistory) {
      messages.push({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      });
    }

    // Add current edit request with context
    const contextMessage = buildPage4Context(null, fileType, currentGeneratedCode, editInstruction);
    messages.push({ role: 'user', content: contextMessage });

    const result = await this._callClaude(PAGE4_SYSTEM_PROMPT, messages);
    const parsed = parseAIResponse(result.content);

    return {
      code: parsed.code,
      explanation: parsed.explanation || 'Code updated successfully.',
      usage: result.usage,
    };
  }

  /* ---- Legacy compatibility: sendMessage ---- */

  /**
   * Generic send message (used by App.jsx for chat interactions)
   */
  async sendMessage(userMessage, fileType, currentCode, chatHistory) {
    const result = await this.editCode(userMessage, fileType, currentCode, chatHistory);
    return {
      code: result.code,
      explanation: result.explanation,
      suggestion: '',
      usage: result.usage,
    };
  }
}

// Singleton instance
export const aiService = new AIService();
