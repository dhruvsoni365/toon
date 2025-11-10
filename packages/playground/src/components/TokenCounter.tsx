'use client'

import type { JSX } from 'react'

interface TokenCounterProps {
  jsonTokens: number
  toonTokens: number
  mode: 'encode' | 'decode'
}

export function TokenCounter({ jsonTokens, toonTokens, mode }: TokenCounterProps): JSX.Element {
  const savings = jsonTokens - toonTokens
  const savingsPercentage = jsonTokens > 0 ? (savings / jsonTokens) * 100 : 0

  return (
    <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-b border-gray-300 dark:border-gray-700">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div>
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">JSON Tokens</div>
            <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
              {jsonTokens.toLocaleString()}
            </div>
          </div>

          <div className="text-2xl text-gray-400">→</div>

          <div>
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">TOON Tokens</div>
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
              {toonTokens.toLocaleString()}
            </div>
          </div>
        </div>

        {mode === 'encode' && savings !== 0 && (
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full ${
              savings > 0
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
            }`}>
              <span className="text-sm font-semibold">
                {savings > 0 ? '−' : '+'}{Math.abs(savings).toLocaleString()} tokens
              </span>
              <span className="text-xs ml-1">
                ({savings > 0 ? '−' : '+'}{Math.abs(savingsPercentage).toFixed(1)}%)
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
