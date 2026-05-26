/* ========================================================================
   FileForge AI — Token Tracking Module
   Session-scoped token usage monitoring with budget alerts
   ======================================================================== */

export const PRICING = {
  'claude-opus-4-20250514': { inputPer1M: 15.00, outputPer1M: 75.00 },
  'claude-sonnet-4-20250514': { inputPer1M: 3.00, outputPer1M: 15.00 },
};

export const BUDGET_THRESHOLDS = {
  warning: 0.10,
  danger: 0.25,
};

/**
 * Calculate estimated cost for a single API call
 */
export function calculateCost(model, usage) {
  const rates = PRICING[model] || PRICING['claude-sonnet-4-20250514'];
  const inputCost = (usage.input_tokens / 1_000_000) * rates.inputPer1M;
  const outputCost = (usage.output_tokens / 1_000_000) * rates.outputPer1M;
  return (inputCost + outputCost).toFixed(6);
}

/**
 * Create a token record for a single API call
 */
export function createTokenRecord(model, mode, fileType, usage) {
  return {
    callId: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    model,
    mode, // 'adapt' | 'edit' | 'generate'
    fileType,
    page: 4,
    inputTokens: usage.input_tokens,
    outputTokens: usage.output_tokens,
    totalTokens: usage.input_tokens + usage.output_tokens,
    estimatedCostUSD: calculateCost(model, usage),
  };
}

/**
 * Create a fresh session stats object
 */
export function createSessionStats() {
  return {
    totalCalls: 0,
    totalInputTokens: 0,
    totalOutputTokens: 0,
    totalTokens: 0,
    totalEstimatedCostUSD: 0.00,
    callLog: [], // newest first
  };
}

/**
 * Add a token record to session stats (returns new object)
 */
export function addRecord(session, record) {
  return {
    totalCalls: session.totalCalls + 1,
    totalInputTokens: session.totalInputTokens + record.inputTokens,
    totalOutputTokens: session.totalOutputTokens + record.outputTokens,
    totalTokens: session.totalTokens + record.totalTokens,
    totalEstimatedCostUSD: session.totalEstimatedCostUSD + parseFloat(record.estimatedCostUSD),
    callLog: [record, ...session.callLog],
  };
}

/**
 * Check if session has hit a budget threshold
 * @returns {{ level: 'warning'|'danger', message: string } | null}
 */
export function getBudgetAlert(session) {
  if (session.totalEstimatedCostUSD >= BUDGET_THRESHOLDS.danger) {
    return { level: 'danger', message: 'Session cost has reached $0.25.' };
  }
  if (session.totalEstimatedCostUSD >= BUDGET_THRESHOLDS.warning) {
    return { level: 'warning', message: 'Session cost is approaching $0.10.' };
  }
  return null;
}

/**
 * Format a number with commas
 */
export function formatTokenNumber(n) {
  return n.toLocaleString('en-US');
}
