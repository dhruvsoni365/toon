'use client'

interface TokenCounterProps {
  jsonTokens: number
  toonTokens: number
  saved: number
  percentage: string
  isPositive: boolean
}

export default function TokenCounter({ jsonTokens, toonTokens, saved, percentage, isPositive }: TokenCounterProps) {
  return (
    <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="text-center">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">JSON Tokens</div>
        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{jsonTokens.toLocaleString()}</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">TOON Tokens</div>
        <div className="text-2xl font-bold text-primary">{toonTokens.toLocaleString()}</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Savings</div>
        <div className={`text-2xl font-bold ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {isPositive ? '-' : '+'}{Math.abs(saved).toLocaleString()}
        </div>
        <div className={`text-xs ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          ({isPositive ? '-' : '+'}{percentage}%)
        </div>
      </div>
    </div>
  )
}
