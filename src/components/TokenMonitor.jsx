/* ========================================================================
   FileForge AI — Token Monitor Component
   Collapsible panel showing session token usage, cost, and per-call log
   ======================================================================== */

import { useState } from 'react';
import { formatTokenNumber, PRICING } from '../lib/tokenTracker';

export default function TokenMonitor({ session, model, onReset }) {
  const [expanded, setExpanded] = useState(false);
  const [logExpanded, setLogExpanded] = useState(false);

  if (session.totalCalls === 0) return null;

  const modelLabel = model.includes('opus') ? 'Opus 4' : 'Sonnet 4';
  const budgetPercent = Math.min((session.totalEstimatedCostUSD / 0.25) * 100, 100);

  return (
    <div className={`token-monitor${expanded ? ' expanded' : ''}`} id="token-monitor">
      {/* Collapsed bar */}
      <button
        className="token-monitor-bar"
        onClick={() => setExpanded(!expanded)}
        id="token-monitor-toggle"
        aria-expanded={expanded}
        aria-label="Toggle token monitor"
      >
        <div className="token-bar-left">
          <span className="token-bar-icon">📊</span>
          <span className="token-bar-label">Tokens</span>
          <span className="token-bar-value">{formatTokenNumber(session.totalTokens)}</span>
          <span className="token-bar-separator">·</span>
          <span className="token-bar-label">Cost</span>
          <span className="token-bar-value">${session.totalEstimatedCostUSD.toFixed(4)}</span>
          <span className="token-bar-separator">·</span>
          <span className="token-bar-model">{modelLabel}</span>
        </div>
        <div className="token-bar-right">
          <span className="token-bar-calls">{session.totalCalls} call{session.totalCalls !== 1 ? 's' : ''}</span>
          <span className="token-bar-chevron">{expanded ? '▾' : '▴'}</span>
        </div>
      </button>

      {/* Expanded panel */}
      {expanded && (
        <div className="token-monitor-panel">
          {/* Budget bar */}
          <div className="token-budget-bar">
            <div
              className={`token-budget-fill${budgetPercent >= 100 ? ' danger' : budgetPercent >= 40 ? ' warning' : ''}`}
              style={{ width: `${budgetPercent}%` }}
            />
          </div>

          {/* Stats grid */}
          <div className="token-stats-grid">
            <div className="token-stat">
              <span className="token-stat-label">Calls</span>
              <span className="token-stat-value">{session.totalCalls}</span>
            </div>
            <div className="token-stat">
              <span className="token-stat-label">Input Tokens</span>
              <span className="token-stat-value">{formatTokenNumber(session.totalInputTokens)}</span>
            </div>
            <div className="token-stat">
              <span className="token-stat-label">Output Tokens</span>
              <span className="token-stat-value">{formatTokenNumber(session.totalOutputTokens)}</span>
            </div>
            <div className="token-stat">
              <span className="token-stat-label">Total Tokens</span>
              <span className="token-stat-value">{formatTokenNumber(session.totalTokens)}</span>
            </div>
            <div className="token-stat">
              <span className="token-stat-label">Est. Cost</span>
              <span className="token-stat-value token-cost">${session.totalEstimatedCostUSD.toFixed(4)} USD</span>
            </div>
            <div className="token-stat">
              <span className="token-stat-label">Model</span>
              <span className="token-stat-value">{modelLabel}</span>
            </div>
          </div>

          {/* Per-call log */}
          <div className="token-log-section">
            <button
              className="token-log-toggle"
              onClick={() => setLogExpanded(!logExpanded)}
              id="token-log-toggle"
            >
              <span>📋 Call Log ({session.callLog.length})</span>
              <span>{logExpanded ? '▾' : '▸'}</span>
            </button>

            {logExpanded && (
              <div className="token-log-list">
                {session.callLog.map((record) => (
                  <div key={record.callId} className="token-log-entry">
                    <div className="log-entry-header">
                      <span className={`log-mode-badge ${record.mode}`}>
                        {record.mode}
                      </span>
                      <span className="log-filetype">{record.fileType.toUpperCase()}</span>
                      <span className="log-time">
                        {new Date(record.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="log-entry-stats">
                      <span>In: {formatTokenNumber(record.inputTokens)}</span>
                      <span>Out: {formatTokenNumber(record.outputTokens)}</span>
                      <span>${record.estimatedCostUSD}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="token-monitor-footer">
            <a
              href="https://anthropic.com/pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="token-pricing-link"
            >
              Costs are estimated · View pricing →
            </a>
            <button
              className="token-reset-btn"
              onClick={onReset}
              id="token-reset-btn"
            >
              Reset Session
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
