import { estimateTokenCount } from 'tokenx'

export function getTokenCount(text: string): number {
  try {
    return estimateTokenCount(text)
  }
  catch {
    // Fallback to rough estimation if tokenx fails
    return Math.ceil(text.length / 4)
  }
}

export function calculateSavings(jsonTokens: number, toonTokens: number): {
  absolute: number
  percentage: number
} {
  const absolute = jsonTokens - toonTokens
  const percentage = jsonTokens > 0 ? (absolute / jsonTokens) * 100 : 0

  return {
    absolute,
    percentage,
  }
}
