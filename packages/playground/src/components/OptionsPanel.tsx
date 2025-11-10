'use client'

import type { EncodeOptions } from '@toon-format/toon'

interface OptionsPanelProps {
  options: EncodeOptions
  onOptionsChange: (options: EncodeOptions) => void
  mode: 'encode' | 'decode'
  onModeChange: (mode: 'encode' | 'decode') => void
}

export default function OptionsPanel({ options, onOptionsChange, mode, onModeChange }: OptionsPanelProps) {
  return (
    <div className="p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="flex flex-wrap gap-4 items-center">
        {/* Mode Toggle */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Mode:</label>
          <div className="flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
            <button
              onClick={() => onModeChange('encode')}
              className={`px-3 py-1 text-sm font-medium transition-colors ${
                mode === 'encode'
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              JSON → TOON
            </button>
            <button
              onClick={() => onModeChange('decode')}
              className={`px-3 py-1 text-sm font-medium transition-colors border-l border-gray-300 dark:border-gray-600 ${
                mode === 'decode'
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              TOON → JSON
            </button>
          </div>
        </div>

        {mode === 'encode' && (
          <>
            {/* Delimiter */}
            <div className="flex items-center gap-2">
              <label htmlFor="delimiter" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Delimiter:
              </label>
              <select
                id="delimiter"
                value={options.delimiter || ','}
                onChange={(e) => onOptionsChange({ ...options, delimiter: e.target.value as ',' | '\t' | '|' })}
                className="px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              >
                <option value=",">Comma (,)</option>
                <option value="\t">Tab (\t)</option>
                <option value="|">Pipe (|)</option>
              </select>
            </div>

            {/* Indent */}
            <div className="flex items-center gap-2">
              <label htmlFor="indent" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Indent:
              </label>
              <input
                id="indent"
                type="number"
                min="0"
                max="8"
                value={options.indent || 2}
                onChange={(e) => onOptionsChange({ ...options, indent: Number.parseInt(e.target.value) })}
                className="w-16 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Length Marker */}
            <div className="flex items-center gap-2">
              <label htmlFor="lengthMarker" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Length Marker:
              </label>
              <input
                id="lengthMarker"
                type="checkbox"
                checked={options.lengthMarker === '#'}
                onChange={(e) => onOptionsChange({ ...options, lengthMarker: e.target.checked ? '#' : false })}
                className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
            </div>

            {/* Key Folding */}
            <div className="flex items-center gap-2">
              <label htmlFor="keyFolding" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Key Folding:
              </label>
              <select
                id="keyFolding"
                value={options.keyFolding || 'off'}
                onChange={(e) => onOptionsChange({ ...options, keyFolding: e.target.value as 'off' | 'safe' })}
                className="px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              >
                <option value="off">Off</option>
                <option value="safe">Safe</option>
              </select>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
