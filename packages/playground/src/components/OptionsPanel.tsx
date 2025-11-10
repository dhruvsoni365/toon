'use client'

import type { JSX } from 'react'

export interface EncodingOptions {
  delimiter: ',' | '\t' | '|'
  indent: number
  lengthMarker: boolean
  keyFolding: 'off' | 'safe'
}

export interface DecodingOptions {
  strict: boolean
  expandPaths: 'off' | 'safe'
}

interface OptionsPanelProps {
  mode: 'encode' | 'decode'
  encodingOptions: EncodingOptions
  decodingOptions: DecodingOptions
  onEncodingChange: (options: EncodingOptions) => void
  onDecodingChange: (options: DecodingOptions) => void
}

export function OptionsPanel({
  mode,
  encodingOptions,
  decodingOptions,
  onEncodingChange,
  onDecodingChange,
}: OptionsPanelProps): JSX.Element {
  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700">
      <h3 className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">
        {mode === 'encode' ? 'Encoding Options' : 'Decoding Options'}
      </h3>

      {mode === 'encode' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              Delimiter
            </label>
            <select
              value={encodingOptions.delimiter}
              onChange={(e) =>
                onEncodingChange({
                  ...encodingOptions,
                  delimiter: e.target.value as ',' | '\t' | '|',
                })}
              className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value=",">Comma (,)</option>
              <option value="\t">Tab (\t)</option>
              <option value="|">Pipe (|)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              Indent Size
            </label>
            <input
              type="number"
              min="1"
              max="8"
              value={encodingOptions.indent}
              onChange={(e) =>
                onEncodingChange({
                  ...encodingOptions,
                  indent: Number.parseInt(e.target.value) || 2,
                })}
              className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              Key Folding
            </label>
            <select
              value={encodingOptions.keyFolding}
              onChange={(e) =>
                onEncodingChange({
                  ...encodingOptions,
                  keyFolding: e.target.value as 'off' | 'safe',
                })}
              className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="off">Off</option>
              <option value="safe">Safe</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={encodingOptions.lengthMarker}
                onChange={(e) =>
                  onEncodingChange({
                    ...encodingOptions,
                    lengthMarker: e.target.checked,
                  })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Length Marker (#)
              </span>
            </label>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              Path Expansion
            </label>
            <select
              value={decodingOptions.expandPaths}
              onChange={(e) =>
                onDecodingChange({
                  ...decodingOptions,
                  expandPaths: e.target.value as 'off' | 'safe',
                })}
              className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="off">Off</option>
              <option value="safe">Safe</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={decodingOptions.strict}
                onChange={(e) =>
                  onDecodingChange({
                    ...decodingOptions,
                    strict: e.target.checked,
                  })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Strict Mode
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  )
}
