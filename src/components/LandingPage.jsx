/* ========================================================================
   FileForge AI — Landing Page (Page 1)
   Premium hero section with features, flow steps, and CTA
   ======================================================================== */

import { FILE_TYPES } from '../lib/fileEngine';

export default function LandingPage({ onStart }) {
  const steps = [
    { num: '01', title: 'Provide Code', desc: 'Paste JavaScript, generate with AI, or upload a .js file', icon: '⌨️' },
    { num: '02', title: 'Pick Format', desc: 'Choose PDF, DOCX, PPTX, or XLSX output', icon: '📁' },
    { num: '03', title: 'Generate & Edit', desc: 'AI adapts your code, then refine via chat', icon: '✨' },
  ];

  return (
    <div className="landing-page" id="landing-page">
      {/* Animated background orbs */}
      <div className="landing-bg-orb landing-bg-orb-1" />
      <div className="landing-bg-orb landing-bg-orb-2" />
      <div className="landing-bg-orb landing-bg-orb-3" />

      <div className="landing-content">
        {/* Hero */}
        <div className="landing-hero">
          <div className="landing-badge" id="landing-badge">
            <span className="badge-dot" />
            AI-Powered Document Generation
          </div>

          <h1 className="landing-title">
            Turn <span className="gradient-text">JavaScript</span> into
            <br />professional documents
          </h1>

          <p className="landing-subtitle">
            Provide your code, pick a format, and let AI adapt it into
            downloadable PDF, DOCX, PPTX, or XLSX files — then refine with chat.
          </p>

          {/* Format badges */}
          <div className="landing-formats">
            {Object.entries(FILE_TYPES).map(([key, info]) => (
              <div
                key={key}
                className="format-badge"
                style={{ '--format-color': info.color }}
              >
                <span className="format-icon">{info.icon}</span>
                <span className="format-label">{info.label}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            className="landing-cta"
            id="start-building-btn"
            onClick={onStart}
          >
            Start Building
            <span className="cta-arrow">→</span>
          </button>
        </div>

        {/* Steps */}
        <div className="landing-steps">
          {steps.map((step, i) => (
            <div key={step.num} className="step-card" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="step-num">{step.num}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="landing-footer">
          Built with React + Vite · Powered by Claude
        </div>
      </div>
    </div>
  );
}
