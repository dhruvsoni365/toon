import { encode as encodeTokens } from 'gpt-tokenizer'

export function countTokens(text: string): number {
  try {
    return encodeTokens(text).length
  }
  catch {
    return 0
  }
}

export function calculateSavings(jsonTokens: number, toonTokens: number): number {
  if (jsonTokens === 0)
    return 0
  return Math.round(((jsonTokens - toonTokens) / jsonTokens) * 100)
}
