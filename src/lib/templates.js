/* ========================================================================
   FileForge AI — Pre-built Code Templates
   Rich, realistic templates for each file type
   ======================================================================== */

export const templates = {
  /* ------------------------------------------------------------------ */
  /*  PDF Templates                                                      */
  /* ------------------------------------------------------------------ */
  pdf: {
    invoice: {
      keywords: ['invoice', 'bill', 'receipt', 'payment', 'charge'],
      label: 'Professional Invoice',
      code: `function generateFile() {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Colors
    const primary = [99, 102, 241];
    const dark = [15, 23, 42];
    const gray = [100, 116, 139];

    // Header gradient bar
    doc.setFillColor(...primary);
    doc.rect(0, 0, 210, 8, 'F');

    // Company
    doc.setFontSize(26);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...dark);
    doc.text('INVOICE', 20, 30);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text('FileForge Inc.', 20, 40);
    doc.text('123 Innovation Drive, San Francisco, CA 94105', 20, 46);
    doc.text('billing@fileforge.ai', 20, 52);

    // Invoice details (right side)
    doc.setFontSize(10);
    doc.setTextColor(...dark);
    doc.setFont('helvetica', 'bold');
    doc.text('Invoice #:', 130, 30);
    doc.text('Date:', 130, 37);
    doc.text('Due Date:', 130, 44);
    doc.text('Status:', 130, 51);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text('INV-2025-0042', 165, 30);
    doc.text('May 25, 2025', 165, 37);
    doc.text('June 24, 2025', 165, 44);

    doc.setTextColor(52, 211, 153);
    doc.setFont('helvetica', 'bold');
    doc.text('UNPAID', 165, 51);

    // Divider
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 62, 190, 62);

    // Bill To
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primary);
    doc.text('BILL TO', 20, 72);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...dark);
    doc.setFontSize(10);
    doc.text('Acme Corporation', 20, 79);
    doc.setTextColor(...gray);
    doc.text('456 Business Blvd, New York, NY 10001', 20, 85);
    doc.text('accounts@acme.com', 20, 91);

    // Table
    doc.autoTable({
      startY: 102,
      head: [['#', 'Description', 'Qty', 'Unit Price', 'Amount']],
      body: [
        ['1', 'UI/UX Design Services — Landing Page', '40 hrs', '$125.00', '$5,000.00'],
        ['2', 'Frontend Development — React Components', '60 hrs', '$150.00', '$9,000.00'],
        ['3', 'API Integration & Backend Logic', '30 hrs', '$150.00', '$4,500.00'],
        ['4', 'Quality Assurance & Testing', '15 hrs', '$100.00', '$1,500.00'],
        ['5', 'Project Management & Coordination', '10 hrs', '$110.00', '$1,100.00'],
      ],
      theme: 'grid',
      headStyles: {
        fillColor: primary,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 9,
        halign: 'center'
      },
      bodyStyles: {
        fontSize: 9,
        textColor: dark,
        lineColor: [226, 232, 240],
        lineWidth: 0.3
      },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { halign: 'center', cellWidth: 12 },
        1: { cellWidth: 80 },
        2: { halign: 'center', cellWidth: 22 },
        3: { halign: 'right', cellWidth: 28 },
        4: { halign: 'right', cellWidth: 28, fontStyle: 'bold' }
      },
      margin: { left: 20, right: 20 }
    });

    // Totals
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(10);
    doc.setTextColor(...gray);
    doc.text('Subtotal:', 140, finalY);
    doc.text('Tax (8%):', 140, finalY + 8);

    doc.setTextColor(...dark);
    doc.setFont('helvetica', 'normal');
    doc.text('$21,100.00', 190, finalY, { align: 'right' });
    doc.text('$1,688.00', 190, finalY + 8, { align: 'right' });

    doc.setDrawColor(226, 232, 240);
    doc.line(135, finalY + 13, 190, finalY + 13);

    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primary);
    doc.text('Total Due:', 135, finalY + 22);
    doc.text('$22,788.00', 190, finalY + 22, { align: 'right' });

    // Footer
    doc.setFillColor(248, 250, 252);
    doc.rect(20, finalY + 35, 170, 20, 'F');
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text('Payment Terms: Net 30 · Bank: Chase · Account: ****4289 · Routing: 021000021', 105, finalY + 46, { align: 'center' });
    doc.text('Thank you for your business!', 105, finalY + 53, { align: 'center' });

    // Bottom bar
    doc.setFillColor(...primary);
    doc.rect(0, 289, 210, 8, 'F');

    doc.save('invoice.pdf');
  } catch (err) {
    console.error('FileForge PDF error:', err);
  }
}`,
    },

    report: {
      keywords: ['report', 'sales', 'quarterly', 'summary', 'analytics', 'data', 'chart', 'dashboard'],
      label: 'Sales Report',
      code: `function generateFile() {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const primary = [99, 102, 241];
    const dark = [15, 23, 42];
    const gray = [100, 116, 139];

    // Header bar
    doc.setFillColor(...primary);
    doc.rect(0, 0, 210, 6, 'F');

    // Title
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...dark);
    doc.text('Sales Report — Q1 2025', 20, 25);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text('January 1 – March 31, 2025 · Prepared by FileForge Analytics', 20, 34);

    // Divider
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 40, 190, 40);

    // KPI Boxes
    const kpis = [
      { label: 'Total Revenue', value: '$1.24M', change: '+18.3%' },
      { label: 'New Customers', value: '847', change: '+12.1%' },
      { label: 'Avg Deal Size', value: '$14,620', change: '+5.7%' },
      { label: 'Win Rate', value: '68%', change: '+3.2%' },
    ];

    kpis.forEach((kpi, i) => {
      const x = 20 + i * 43;
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(x, 47, 40, 30, 2, 2, 'F');
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...gray);
      doc.text(kpi.label, x + 5, 55);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...dark);
      doc.text(kpi.value, x + 5, 65);
      doc.setFontSize(9);
      doc.setTextColor(52, 211, 153);
      doc.text(kpi.change, x + 5, 73);
    });

    // Revenue Table
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...dark);
    doc.text('Revenue by Product Line', 20, 92);

    doc.autoTable({
      startY: 97,
      head: [['Product', 'Units Sold', 'Revenue', 'Growth', 'Margin']],
      body: [
        ['Enterprise Suite', '124', '$542,800', '+22.4%', '72%'],
        ['Pro Plan', '318', '$381,600', '+15.8%', '68%'],
        ['Starter Plan', '892', '$213,700', '+11.2%', '81%'],
        ['Add-ons & Services', '456', '$102,100', '+28.6%', '85%'],
      ],
      theme: 'striped',
      headStyles: { fillColor: primary, fontSize: 9, fontStyle: 'bold' },
      bodyStyles: { fontSize: 9, textColor: dark },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: 20, right: 20 }
    });

    // Top Performers
    const topY = doc.lastAutoTable.finalY + 15;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...dark);
    doc.text('Top Sales Representatives', 20, topY);

    doc.autoTable({
      startY: topY + 5,
      head: [['Rank', 'Name', 'Region', 'Deals Closed', 'Revenue', '% of Target']],
      body: [
        ['1', 'Sarah Chen', 'West Coast', '34', '$298,400', '142%'],
        ['2', 'James Wilson', 'East Coast', '28', '$245,200', '128%'],
        ['3', 'Maria Garcia', 'Central', '25', '$198,750', '115%'],
        ['4', 'David Kim', 'International', '19', '$172,300', '108%'],
        ['5', 'Emily Turner', 'Southeast', '22', '$156,800', '102%'],
      ],
      theme: 'striped',
      headStyles: { fillColor: [30, 41, 59], fontSize: 9, fontStyle: 'bold' },
      bodyStyles: { fontSize: 9, textColor: dark },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: { 0: { halign: 'center', cellWidth: 14 } },
      margin: { left: 20, right: 20 }
    });

    // Footer
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text('Confidential — FileForge Inc. · Generated on May 25, 2025', 105, 285, { align: 'center' });

    doc.setFillColor(...primary);
    doc.rect(0, 291, 210, 6, 'F');

    doc.save('sales-report-q1-2025.pdf');
  } catch (err) {
    console.error('FileForge PDF error:', err);
  }
}`,
    },

    default: {
      keywords: [],
      label: 'PDF Document',
      code: `function generateFile() {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header accent
    doc.setFillColor(99, 102, 241);
    doc.rect(0, 0, 210, 6, 'F');

    // Title
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text('My Document', 20, 25);

    // Subtitle
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('Created with FileForge AI · ' + new Date().toLocaleDateString(), 20, 34);

    doc.setDrawColor(226, 232, 240);
    doc.line(20, 40, 190, 40);

    // Body
    doc.setFontSize(12);
    doc.setTextColor(30, 41, 59);
    const text = 'This PDF was generated using FileForge AI. You can customize every aspect of this document — add tables, images, headers, footers, and more. Simply describe what you want in the chat!';
    const lines = doc.splitTextToSize(text, 170);
    doc.text(lines, 20, 52);

    doc.setFillColor(99, 102, 241);
    doc.rect(0, 291, 210, 6, 'F');

    doc.save('document.pdf');
  } catch (err) {
    console.error('FileForge PDF error:', err);
  }
}`,
    },
  },

  /* ------------------------------------------------------------------ */
  /*  DOCX Templates                                                     */
  /* ------------------------------------------------------------------ */
  docx: {
    resume: {
      keywords: ['resume', 'cv', 'curriculum', 'job', 'career', 'experience', 'hire', 'application'],
      label: 'Professional Resume',
      code: `function generateFile() {
  try {
    const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, TabStopPosition, TabStopType } = window.docx;

    const doc = new Document({
      styles: {
        default: {
          document: {
            run: { font: 'Calibri', size: 22, color: '1e293b' },
          },
        },
      },
      sections: [{
        properties: { page: { margin: { top: 720, bottom: 720, left: 900, right: 900 } } },
        children: [
          // Name
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [
              new TextRun({ text: 'ALEXANDRA CHEN', bold: true, size: 36, color: '6366f1', font: 'Calibri' }),
            ],
          }),
          // Contact
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({ text: 'San Francisco, CA · (415) 555-0189 · alex.chen@email.com · linkedin.com/in/alexchen', size: 18, color: '64748b' }),
            ],
          }),
          // Divider
          new Paragraph({
            border: { bottom: { color: '6366f1', space: 4, size: 6, style: BorderStyle.SINGLE } },
            spacing: { after: 200 },
            children: [],
          }),
          // Summary
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: 'PROFESSIONAL SUMMARY', bold: true, size: 22, color: '6366f1', font: 'Calibri' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [
              new TextRun({ text: 'Senior Full-Stack Engineer with 8+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud architecture. Led teams of 5-12 engineers at high-growth startups. Passionate about developer experience, performance optimization, and mentoring.', size: 20, color: '334155' }),
            ],
          }),
          // Experience
          new Paragraph({
            spacing: { after: 80 },
            border: { bottom: { color: 'e2e8f0', space: 2, size: 2, style: BorderStyle.SINGLE } },
            children: [
              new TextRun({ text: 'EXPERIENCE', bold: true, size: 22, color: '6366f1' }),
            ],
          }),
          // Job 1
          new Paragraph({
            spacing: { before: 120, after: 40 },
            children: [
              new TextRun({ text: 'Senior Software Engineer', bold: true, size: 22 }),
              new TextRun({ text: '  ·  Stripe', size: 20, color: '64748b' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: 'Jan 2022 – Present · San Francisco, CA', size: 18, color: '94a3b8', italics: true }),
            ],
          }),
          new Paragraph({ spacing: { after: 40 }, bullet: { level: 0 }, children: [new TextRun({ text: 'Architected a real-time payments dashboard serving 50K+ merchants, reducing load time by 65%', size: 20, color: '334155' })] }),
          new Paragraph({ spacing: { after: 40 }, bullet: { level: 0 }, children: [new TextRun({ text: 'Led migration of legacy monolith to microservices (Node.js, Go), cutting deploy times from 45min to 3min', size: 20, color: '334155' })] }),
          new Paragraph({ spacing: { after: 40 }, bullet: { level: 0 }, children: [new TextRun({ text: 'Mentored 4 junior engineers; 3 promoted within 12 months', size: 20, color: '334155' })] }),
          // Job 2
          new Paragraph({
            spacing: { before: 160, after: 40 },
            children: [
              new TextRun({ text: 'Full-Stack Developer', bold: true, size: 22 }),
              new TextRun({ text: '  ·  Notion', size: 20, color: '64748b' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: 'Mar 2019 – Dec 2021 · San Francisco, CA', size: 18, color: '94a3b8', italics: true }),
            ],
          }),
          new Paragraph({ spacing: { after: 40 }, bullet: { level: 0 }, children: [new TextRun({ text: 'Built the collaborative editing engine used by 30M+ users with CRDT-based conflict resolution', size: 20, color: '334155' })] }),
          new Paragraph({ spacing: { after: 40 }, bullet: { level: 0 }, children: [new TextRun({ text: 'Designed and implemented the Notion API (REST + WebSocket) with 99.97% uptime SLA', size: 20, color: '334155' })] }),
          // Education
          new Paragraph({
            spacing: { before: 200, after: 80 },
            border: { bottom: { color: 'e2e8f0', space: 2, size: 2, style: BorderStyle.SINGLE } },
            children: [
              new TextRun({ text: 'EDUCATION', bold: true, size: 22, color: '6366f1' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({ text: 'B.S. Computer Science', bold: true, size: 22 }),
              new TextRun({ text: '  ·  Stanford University  ·  2015-2019', size: 20, color: '64748b' }),
            ],
          }),
          // Skills
          new Paragraph({
            spacing: { before: 200, after: 80 },
            border: { bottom: { color: 'e2e8f0', space: 2, size: 2, style: BorderStyle.SINGLE } },
            children: [
              new TextRun({ text: 'SKILLS', bold: true, size: 22, color: '6366f1' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({ text: 'Languages: ', bold: true, size: 20 }),
              new TextRun({ text: 'TypeScript, JavaScript, Python, Go, SQL', size: 20, color: '334155' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({ text: 'Frameworks: ', bold: true, size: 20 }),
              new TextRun({ text: 'React, Next.js, Node.js, Express, FastAPI', size: 20, color: '334155' }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Cloud & Tools: ', bold: true, size: 20 }),
              new TextRun({ text: 'AWS, GCP, Docker, Kubernetes, Terraform, PostgreSQL, Redis', size: 20, color: '334155' }),
            ],
          }),
        ],
      }],
    });

    Packer.toBlob(doc).then(blob => {
      saveAs(blob, 'alexandra-chen-resume.docx');
    });
  } catch (err) {
    console.error('FileForge DOCX error:', err);
  }
}`,
    },

    letter: {
      keywords: ['letter', 'formal', 'business letter', 'cover letter', 'correspondence', 'memo'],
      label: 'Business Letter',
      code: `function generateFile() {
  try {
    const { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle } = window.docx;

    const doc = new Document({
      styles: { default: { document: { run: { font: 'Calibri', size: 22, color: '1e293b' } } } },
      sections: [{
        properties: { page: { margin: { top: 1000, bottom: 800, left: 1100, right: 1100 } } },
        children: [
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({ text: 'FileForge Inc.', bold: true, size: 28, color: '6366f1' }),
            ],
          }),
          new Paragraph({
            spacing: { after: 40 },
            children: [ new TextRun({ text: '123 Innovation Drive · San Francisco, CA 94105', size: 18, color: '64748b' }) ],
          }),
          new Paragraph({
            spacing: { after: 300 },
            children: [ new TextRun({ text: 'info@fileforge.ai · (415) 555-0100', size: 18, color: '64748b' }) ],
          }),
          new Paragraph({
            border: { bottom: { color: '6366f1', space: 6, size: 6, style: BorderStyle.SINGLE } },
            spacing: { after: 300 },
            children: [],
          }),
          new Paragraph({ spacing: { after: 200 }, children: [ new TextRun({ text: 'May 25, 2025', size: 22 }) ] }),
          new Paragraph({ children: [ new TextRun({ text: 'Mr. Jonathan Mitchell', bold: true, size: 22 }) ] }),
          new Paragraph({ children: [ new TextRun({ text: 'VP of Engineering', size: 22, color: '64748b' }) ] }),
          new Paragraph({ children: [ new TextRun({ text: 'Acme Corporation', size: 22, color: '64748b' }) ] }),
          new Paragraph({ spacing: { after: 300 }, children: [ new TextRun({ text: '456 Business Blvd, New York, NY 10001', size: 22, color: '64748b' }) ] }),
          new Paragraph({ spacing: { after: 200 }, children: [ new TextRun({ text: 'Dear Mr. Mitchell,', size: 22 }) ] }),
          new Paragraph({
            spacing: { after: 200 },
            children: [ new TextRun({ text: "I am writing to formally propose a partnership between FileForge Inc. and Acme Corporation for our upcoming AI-powered document generation platform. Based on our preliminary discussions, I believe there is significant synergy between our organizations.", size: 22 }) ],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [ new TextRun({ text: "Our platform processes over 2 million documents monthly and has demonstrated a 73% reduction in document creation time for enterprise clients. By integrating with Acme's distribution network, we project a combined addressable market of $4.2B by 2026.", size: 22 }) ],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [ new TextRun({ text: "I would welcome the opportunity to schedule a detailed presentation for your leadership team. Please feel free to reach out at your earliest convenience to arrange a meeting.", size: 22 }) ],
          }),
          new Paragraph({ spacing: { after: 200 }, children: [ new TextRun({ text: 'Warm regards,', size: 22 }) ] }),
          new Paragraph({ spacing: { before: 100 }, children: [ new TextRun({ text: 'Sarah Williams', bold: true, size: 22, color: '6366f1' }) ] }),
          new Paragraph({ children: [ new TextRun({ text: 'Chief Executive Officer · FileForge Inc.', size: 20, color: '64748b' }) ] }),
        ],
      }],
    });

    Packer.toBlob(doc).then(blob => { saveAs(blob, 'business-letter.docx'); });
  } catch (err) {
    console.error('FileForge DOCX error:', err);
  }
}`,
    },

    default: {
      keywords: [],
      label: 'Word Document',
      code: `function generateFile() {
  try {
    const { Document, Packer, Paragraph, TextRun, HeadingLevel } = window.docx;

    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun({ text: 'My Document', bold: true, color: '6366f1' })],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [new TextRun({ text: 'Created with FileForge AI on ' + new Date().toLocaleDateString(), color: '64748b' })],
          }),
          new Paragraph({
            children: [new TextRun('This Word document was generated by FileForge AI. You can customize the content, formatting, add tables, lists, images, and more. Just describe what you need in the chat!')],
          }),
        ],
      }],
    });

    Packer.toBlob(doc).then(blob => { saveAs(blob, 'document.docx'); });
  } catch (err) {
    console.error('FileForge DOCX error:', err);
  }
}`,
    },
  },

  /* ------------------------------------------------------------------ */
  /*  PPTX Templates                                                     */
  /* ------------------------------------------------------------------ */
  pptx: {
    presentation: {
      keywords: ['presentation', 'slides', 'deck', 'pitch', 'startup', 'business', 'meeting'],
      label: 'Business Presentation',
      code: `function generateFile() {
  try {
    const pres = new PptxGenJS();
    pres.layout = 'LAYOUT_16x9';
    pres.author = 'FileForge AI';

    // Define colors
    const primary = '6366f1';
    const dark = '0f172a';
    const white = 'FFFFFF';
    const gray = '94a3b8';
    const lightBg = 'f1f5f9';

    // Slide 1 — Title
    const slide1 = pres.addSlide();
    slide1.background = { fill: dark };
    slide1.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: '100%', h: 0.08, fill: { color: primary } });
    slide1.addText('Product Strategy\\n2025', {
      x: 0.8, y: 1.2, w: 8, h: 2.5,
      fontSize: 44, fontFace: 'Arial', color: white, bold: true, lineSpacingMultiple: 1.2
    });
    slide1.addText('Accelerating Growth Through Innovation', {
      x: 0.8, y: 3.8, w: 8, h: 0.6,
      fontSize: 18, fontFace: 'Arial', color: gray
    });
    slide1.addShape(pres.ShapeType.rect, { x: 0.8, y: 4.6, w: 1.5, h: 0.06, fill: { color: primary } });
    slide1.addText('FileForge Inc. · Confidential', {
      x: 0.8, y: 4.9, w: 4, h: 0.4, fontSize: 11, color: '64748b'
    });

    // Slide 2 — Key Metrics
    const slide2 = pres.addSlide();
    slide2.background = { fill: white };
    slide2.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: '100%', h: 0.06, fill: { color: primary } });
    slide2.addText('Key Metrics', {
      x: 0.6, y: 0.4, w: 8, h: 0.6, fontSize: 28, fontFace: 'Arial', color: dark, bold: true
    });

    const metrics = [
      { label: 'Annual Revenue', value: '$12.4M', sub: '+34% YoY' },
      { label: 'Active Users', value: '2.1M', sub: '+52% YoY' },
      { label: 'Net Retention', value: '142%', sub: '+8pts' },
      { label: 'NPS Score', value: '78', sub: 'Industry: 42' },
    ];

    metrics.forEach((m, i) => {
      const x = 0.6 + i * 2.35;
      slide2.addShape(pres.ShapeType.roundRect, {
        x, y: 1.4, w: 2.15, h: 1.8, fill: { color: 'f8fafc' },
        rectRadius: 0.1, line: { color: 'e2e8f0', width: 1 }
      });
      slide2.addText(m.label, { x, y: 1.55, w: 2.15, h: 0.35, fontSize: 11, color: gray, align: 'center' });
      slide2.addText(m.value, { x, y: 1.9, w: 2.15, h: 0.6, fontSize: 32, color: primary, bold: true, align: 'center' });
      slide2.addText(m.sub, { x, y: 2.55, w: 2.15, h: 0.35, fontSize: 12, color: '34d399', align: 'center' });
    });

    // Add chart
    slide2.addChart(pres.charts.LINE, [{
      name: 'Revenue ($M)',
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      values: [2.4, 3.1, 3.2, 3.7]
    }], {
      x: 0.6, y: 3.5, w: 8.8, h: 1.6,
      showLegend: false,
      lineSmooth: true,
      lineSize: 3,
      chartColors: [primary],
      catAxisHidden: false,
      valAxisHidden: true,
      showTitle: false,
    });

    // Slide 3 — Roadmap
    const slide3 = pres.addSlide();
    slide3.background = { fill: dark };
    slide3.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: '100%', h: 0.06, fill: { color: primary } });
    slide3.addText('Product Roadmap', {
      x: 0.6, y: 0.4, w: 8, h: 0.6, fontSize: 28, fontFace: 'Arial', color: white, bold: true
    });

    const phases = [
      { q: 'Q1 2025', items: 'AI Document\\nGeneration\\nTemplate Library' },
      { q: 'Q2 2025', items: 'Real-time\\nCollaboration\\nAPI Launch' },
      { q: 'Q3 2025', items: 'Desktop App\\nEnterprise SSO\\nAudit Logs' },
      { q: 'Q4 2025', items: 'Mobile App\\nMarketplace\\nWhite-label' },
    ];

    phases.forEach((p, i) => {
      const x = 0.6 + i * 2.35;
      slide3.addShape(pres.ShapeType.roundRect, {
        x, y: 1.4, w: 2.15, h: 2.8, fill: { color: '1e293b' },
        rectRadius: 0.1, line: { color: '334155', width: 1 }
      });
      slide3.addText(p.q, { x, y: 1.55, w: 2.15, h: 0.4, fontSize: 14, color: primary, bold: true, align: 'center' });
      slide3.addText(p.items, { x: x + 0.2, y: 2.1, w: 1.75, h: 1.8, fontSize: 12, color: 'cbd5e1', lineSpacingMultiple: 1.5 });
    });

    // Slide 4 — Thank You
    const slide4 = pres.addSlide();
    slide4.background = { fill: dark };
    slide4.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: '100%', h: '100%', fill: { color: dark } });
    slide4.addText('Thank You', {
      x: 0, y: 1.5, w: '100%', h: 1.2,
      fontSize: 48, fontFace: 'Arial', color: white, bold: true, align: 'center'
    });
    slide4.addText('Questions? Reach us at hello@fileforge.ai', {
      x: 0, y: 3, w: '100%', h: 0.5,
      fontSize: 16, color: gray, align: 'center'
    });
    slide4.addShape(pres.ShapeType.rect, { x: 4.2, y: 3.8, w: 1.6, h: 0.06, fill: { color: primary } });

    pres.writeFile({ fileName: 'product-strategy-2025.pptx' });
  } catch (err) {
    console.error('FileForge PPTX error:', err);
  }
}`,
    },

    default: {
      keywords: [],
      label: 'Presentation',
      code: `function generateFile() {
  try {
    const pres = new PptxGenJS();
    pres.layout = 'LAYOUT_16x9';

    const slide = pres.addSlide();
    slide.background = { fill: '0f172a' };
    slide.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: '100%', h: 0.08, fill: { color: '6366f1' } });
    slide.addText('My Presentation', {
      x: 0, y: 1.5, w: '100%', h: 1.2,
      fontSize: 44, fontFace: 'Arial', color: 'FFFFFF', bold: true, align: 'center'
    });
    slide.addText('Created with FileForge AI', {
      x: 0, y: 3, w: '100%', h: 0.5,
      fontSize: 18, color: '94a3b8', align: 'center'
    });

    pres.writeFile({ fileName: 'presentation.pptx' });
  } catch (err) {
    console.error('FileForge PPTX error:', err);
  }
}`,
    },
  },

  /* ------------------------------------------------------------------ */
  /*  XLSX Templates                                                     */
  /* ------------------------------------------------------------------ */
  xlsx: {
    budget: {
      keywords: ['budget', 'expense', 'spending', 'finance', 'money', 'cost', 'tracking', 'monthly'],
      label: 'Monthly Budget Tracker',
      code: `function generateFile() {
  try {
    const wb = XLSX.utils.book_new();

    // Budget Data
    const budgetData = [
      ['MONTHLY BUDGET TRACKER — 2025', '', '', '', '', ''],
      [''],
      ['Category', 'January', 'February', 'March', 'Q1 Total', 'Budget'],
      ['Housing & Rent', 2800, 2800, 2800, 8400, 8400],
      ['Utilities', 245, 312, 278, 835, 900],
      ['Groceries', 680, 720, 695, 2095, 2100],
      ['Transportation', 350, 280, 310, 940, 1050],
      ['Insurance', 420, 420, 420, 1260, 1260],
      ['Healthcare', 150, 85, 220, 455, 600],
      ['Entertainment', 200, 340, 180, 720, 600],
      ['Dining Out', 380, 420, 350, 1150, 900],
      ['Shopping', 250, 180, 410, 840, 750],
      ['Savings', 1000, 1000, 1000, 3000, 3000],
      ['Subscriptions', 89, 89, 89, 267, 300],
      ['Miscellaneous', 120, 245, 180, 545, 600],
      [''],
      ['TOTAL', 6684, 6891, 6932, 20507, 20460],
      ['Income', 8500, 8500, 8500, 25500, 25500],
      ['NET SAVINGS', 1816, 1609, 1568, 4993, 5040],
    ];

    const ws = XLSX.utils.aoa_to_sheet(budgetData);

    // Column widths
    ws['!cols'] = [
      { wch: 20 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }
    ];

    XLSX.utils.book_append_sheet(wb, ws, 'Budget');

    // Summary sheet
    const summaryData = [
      ['BUDGET SUMMARY — Q1 2025', '', ''],
      [''],
      ['Metric', 'Value', 'Status'],
      ['Total Income', 25500, 'On Track'],
      ['Total Expenses', 20507, 'Over Budget'],
      ['Net Savings', 4993, 'On Track'],
      ['Savings Rate', '19.6%', 'Good'],
      ['Largest Expense', 'Housing', '41%'],
      ['Most Over Budget', 'Dining Out', '+28%'],
    ];

    const ws2 = XLSX.utils.aoa_to_sheet(summaryData);
    ws2['!cols'] = [{ wch: 22 }, { wch: 14 }, { wch: 14 }];
    XLSX.utils.book_append_sheet(wb, ws2, 'Summary');

    XLSX.writeFile(wb, 'budget-tracker-2025.xlsx');
  } catch (err) {
    console.error('FileForge XLSX error:', err);
  }
}`,
    },

    directory: {
      keywords: ['employee', 'directory', 'team', 'staff', 'roster', 'contacts', 'hr', 'people', 'list', 'table', 'data', 'spreadsheet'],
      label: 'Employee Directory',
      code: `function generateFile() {
  try {
    const wb = XLSX.utils.book_new();

    const data = [
      ['EMPLOYEE DIRECTORY — FileForge Inc.', '', '', '', '', '', ''],
      [''],
      ['ID', 'Full Name', 'Department', 'Title', 'Email', 'Location', 'Start Date'],
      ['EMP-001', 'Sarah Williams', 'Executive', 'CEO', 'sarah@fileforge.ai', 'San Francisco', '2022-01-15'],
      ['EMP-002', 'James Park', 'Engineering', 'VP Engineering', 'james@fileforge.ai', 'San Francisco', '2022-02-01'],
      ['EMP-003', 'Maria Santos', 'Design', 'Head of Design', 'maria@fileforge.ai', 'New York', '2022-03-10'],
      ['EMP-004', 'David Kim', 'Engineering', 'Senior Engineer', 'david@fileforge.ai', 'San Francisco', '2022-06-15'],
      ['EMP-005', 'Emily Zhang', 'Engineering', 'Senior Engineer', 'emily@fileforge.ai', 'Remote', '2022-07-01'],
      ['EMP-006', 'Michael Chen', 'Product', 'Product Manager', 'michael@fileforge.ai', 'San Francisco', '2022-09-01'],
      ['EMP-007', 'Lisa Johnson', 'Marketing', 'Marketing Lead', 'lisa@fileforge.ai', 'New York', '2023-01-15'],
      ['EMP-008', 'Robert Taylor', 'Sales', 'Account Executive', 'robert@fileforge.ai', 'Chicago', '2023-03-01'],
      ['EMP-009', 'Anna Kowalski', 'Engineering', 'Frontend Engineer', 'anna@fileforge.ai', 'Remote', '2023-06-01'],
      ['EMP-010', 'Thomas Brown', 'Engineering', 'Backend Engineer', 'thomas@fileforge.ai', 'San Francisco', '2023-08-15'],
      ['EMP-011', 'Jessica Lee', 'Design', 'UX Designer', 'jessica@fileforge.ai', 'New York', '2023-11-01'],
      ['EMP-012', 'Daniel Martinez', 'Sales', 'Sales Manager', 'daniel@fileforge.ai', 'Chicago', '2024-01-10'],
    ];

    const ws = XLSX.utils.aoa_to_sheet(data);
    ws['!cols'] = [
      { wch: 10 }, { wch: 18 }, { wch: 14 }, { wch: 20 },
      { wch: 26 }, { wch: 16 }, { wch: 12 }
    ];

    XLSX.utils.book_append_sheet(wb, ws, 'Directory');
    XLSX.writeFile(wb, 'employee-directory.xlsx');
  } catch (err) {
    console.error('FileForge XLSX error:', err);
  }
}`,
    },

    default: {
      keywords: [],
      label: 'Spreadsheet',
      code: `function generateFile() {
  try {
    const wb = XLSX.utils.book_new();

    const data = [
      ['My Spreadsheet — FileForge AI'],
      [''],
      ['Column A', 'Column B', 'Column C'],
      ['Row 1', 100, 'Active'],
      ['Row 2', 200, 'Pending'],
      ['Row 3', 300, 'Complete'],
    ];

    const ws = XLSX.utils.aoa_to_sheet(data);
    ws['!cols'] = [{ wch: 16 }, { wch: 12 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, 'spreadsheet.xlsx');
  } catch (err) {
    console.error('FileForge XLSX error:', err);
  }
}`,
    },
  },
};

/**
 * Find the best matching template for a given file type and user message
 */
export function findTemplate(fileType, userMessage) {
  const typeTemplates = templates[fileType];
  if (!typeTemplates) return templates.pdf.default;

  const msg = userMessage.toLowerCase();

  // Check each template's keywords
  for (const [key, template] of Object.entries(typeTemplates)) {
    if (key === 'default') continue;
    if (template.keywords.some(kw => msg.includes(kw))) {
      return template;
    }
  }

  return typeTemplates.default;
}

/**
 * Get suggested prompts for a given file type
 */
export function getSuggestedPrompts(fileType) {
  const prompts = {
    pdf: [
      { icon: '🧾', text: 'Create a professional invoice with a product table' },
      { icon: '📊', text: 'Generate a quarterly sales report with KPIs' },
      { icon: '📄', text: 'Make a simple one-page document with a title' },
    ],
    docx: [
      { icon: '📝', text: 'Build a professional resume for a software engineer' },
      { icon: '✉️', text: 'Write a formal business partnership letter' },
      { icon: '📋', text: 'Create a project proposal document' },
    ],
    pptx: [
      { icon: '📈', text: 'Design a product strategy presentation with metrics' },
      { icon: '🎯', text: 'Create a startup pitch deck' },
      { icon: '🗓️', text: 'Build a project status update with roadmap' },
    ],
    xlsx: [
      { icon: '💰', text: 'Create a monthly budget tracker with categories' },
      { icon: '👥', text: 'Generate an employee directory spreadsheet' },
      { icon: '📦', text: 'Build an inventory tracking worksheet' },
    ],
  };

  return prompts[fileType] || prompts.pdf;
}
