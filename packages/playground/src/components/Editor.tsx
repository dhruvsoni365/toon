'use client'

interface EditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  readOnly?: boolean
  label: string
  error?: string
}

export default function Editor({ value, onChange, placeholder, readOnly, label, error }: EditorProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</h2>
        {error && (
          <span className="text-xs text-red-600 dark:text-red-400">Error</span>
        )}
      </div>
      <div className="flex-1 relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          className={`w-full h-full p-4 font-mono text-sm resize-none focus:outline-none bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 ${
            readOnly ? 'cursor-default' : ''
          } ${error ? 'border-l-4 border-red-500' : ''}`}
          spellCheck={false}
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
