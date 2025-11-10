'use client'

interface TokenStatsProps {
  jsonTokens: number
  toonTokens: number
  savings: number
}

export function TokenStats({ jsonTokens, toonTokens, savings }: TokenStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-4 p-4 bg-gray-800 rounded-lg">
      <div className="text-center">
        <div className="text-xs text-gray-400 mb-1">JSON Tokens</div>
        <div className="text-2xl font-bold text-gray-200">{jsonTokens.toLocaleString()}</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-400 mb-1">TOON Tokens</div>
        <div className="text-2xl font-bold text-blue-400">{toonTokens.toLocaleString()}</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-400 mb-1">Savings</div>
        <div className={`text-2xl font-bold ${savings > 0 ? 'text-green-400' : savings < 0 ? 'text-red-400' : 'text-gray-400'}`}>
          {savings > 0 ? '-' : savings < 0 ? '+' : ''}{Math.abs(savings)}%
        </div>
      </div>
    </div>
  )
}
