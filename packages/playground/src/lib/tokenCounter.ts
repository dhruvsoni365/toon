import { estimateTokenCount } from 'tokenx'

export function getTokenCount(text: string): number {
  try {
    // tokenx uses a heuristic-based estimation
    // GPT-style tokenizers average ~4 chars per token
    return estimateTokenCount(text, { defaultCharsPerToken: 4 })
  }
  catch {
    // Fallback to rough estimation if tokenx fails
    return Math.ceil(text.length / 4)
  }
}

export function calculateSavings(jsonTokens: number, toonTokens: number) {
  const saved = jsonTokens - toonTokens
  const percentage = jsonTokens > 0 ? ((saved / jsonTokens) * 100).toFixed(1) : '0.0'
  return {
    saved,
    percentage,
    isPositive: saved > 0,
  }
}
