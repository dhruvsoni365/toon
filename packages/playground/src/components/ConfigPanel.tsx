'use client'

import type { EncodeOptions } from '@toon-format/toon'

interface ConfigPanelProps {
  options: EncodeOptions
  onOptionsChange: (options: EncodeOptions) => void
}

export function ConfigPanel({ options, onOptionsChange }: ConfigPanelProps) {
  return (
    <div className="space-y-4 p-4 bg-gray-800 rounded-lg">
      <h3 className="text-sm font-semibold text-gray-200">Encoding Options</h3>

      <div className="space-y-3">
        <div>
          <label htmlFor="delimiter" className="block text-xs font-medium text-gray-300 mb-1">
            Delimiter
          </label>
          <select
            id="delimiter"
            value={options.delimiter || ','}
            onChange={e => onOptionsChange({ ...options, delimiter: e.target.value as ',' | '\t' | '|' })}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value=",">Comma (,)</option>
            <option value="\t">Tab (\t)</option>
            <option value="|">Pipe (|)</option>
          </select>
        </div>

        <div>
          <label htmlFor="indent" className="block text-xs font-medium text-gray-300 mb-1">
            Indentation
          </label>
          <input
            id="indent"
            type="number"
            min="1"
            max="8"
            value={options.indent || 2}
            onChange={e => onOptionsChange({ ...options, indent: Number.parseInt(e.target.value) })}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="keyFolding" className="block text-xs font-medium text-gray-300 mb-1">
            Key Folding
          </label>
          <select
            id="keyFolding"
            value={options.keyFolding || 'off'}
            onChange={e => onOptionsChange({ ...options, keyFolding: e.target.value as 'off' | 'safe' })}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="off">Off</option>
            <option value="safe">Safe</option>
          </select>
        </div>

        <div className="flex items-center">
          <input
            id="lengthMarker"
            type="checkbox"
            checked={options.lengthMarker === '#'}
            onChange={e => onOptionsChange({ ...options, lengthMarker: e.target.checked ? '#' : false })}
            className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
          />
          <label htmlFor="lengthMarker" className="ml-2 text-xs font-medium text-gray-300">
            Length Marker (#)
          </label>
        </div>
      </div>
    </div>
  )
}
