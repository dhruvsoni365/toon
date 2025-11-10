'use client'

import type { JSX } from 'react'

interface EditorProps {
  value: string
  onChange: (value: string) => void
  label: string
  placeholder?: string
  readOnly?: boolean
  error?: string
}

export function Editor({ value, onChange, label, placeholder, readOnly, error }: EditorProps): JSX.Element {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</h2>
      </div>
      <div className="flex-1 relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          spellCheck={false}
          className={`w-full h-full p-4 font-mono text-sm resize-none focus:outline-none bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 ${
            error ? 'border-2 border-red-500' : ''
          }`}
        />
        {error && (
          <div className="absolute bottom-0 left-0 right-0 p-2 bg-red-50 dark:bg-red-900/20 border-t border-red-200 dark:border-red-800">
            <p className="text-xs text-red-600 dark:text-red-400 font-mono">{error}</p>
          </div>
        )}
      </div>
    </div>
  )
}
