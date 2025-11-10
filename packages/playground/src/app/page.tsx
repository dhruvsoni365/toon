'use client'

import { useState, useEffect, useCallback } from 'react'
import type { JSX } from 'react'
import { encode, decode } from '@toon-format/toon'
import { Editor } from '@/components/Editor'
import { OptionsPanel, type EncodingOptions, type DecodingOptions } from '@/components/OptionsPanel'
import { TokenCounter } from '@/components/TokenCounter'
import { ExampleSelector } from '@/components/ExampleSelector'
import { getTokenCount } from '@/lib/tokenCounter'

const DEFAULT_JSON = JSON.stringify({
  users: [
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' },
  ],
}, null, 2)

export default function Home(): JSX.Element {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [jsonInput, setJsonInput] = useState(DEFAULT_JSON)
  const [toonInput, setToonInput] = useState('')
  const [jsonOutput, setJsonOutput] = useState('')
  const [toonOutput, setToonOutput] = useState('')
  const [jsonError, setJsonError] = useState('')
  const [toonError, setToonError] = useState('')
  const [jsonTokens, setJsonTokens] = useState(0)
  const [toonTokens, setToonTokens] = useState(0)

  const [encodingOptions, setEncodingOptions] = useState<EncodingOptions>({
    delimiter: ',',
    indent: 2,
    lengthMarker: false,
    keyFolding: 'off',
  })

  const [decodingOptions, setDecodingOptions] = useState<DecodingOptions>({
    strict: true,
    expandPaths: 'off',
  })

  const convertJsonToToon = useCallback(() => {
    try {
      setJsonError('')
      const parsed = JSON.parse(jsonInput)
      const toon = encode(parsed, {
        delimiter: encodingOptions.delimiter,
        indent: encodingOptions.indent,
        lengthMarker: encodingOptions.lengthMarker ? '#' : false,
        keyFolding: encodingOptions.keyFolding,
      })
      setToonOutput(toon)
      setJsonTokens(getTokenCount(jsonInput))
      setToonTokens(getTokenCount(toon))
    }
    catch (error) {
      setJsonError(error instanceof Error ? error.message : 'Invalid JSON')
      setToonOutput('')
    }
  }, [jsonInput, encodingOptions])

  const convertToonToJson = useCallback(() => {
    try {
      setToonError('')
      const parsed = decode(toonInput, {
        indent: encodingOptions.indent,
        strict: decodingOptions.strict,
        expandPaths: decodingOptions.expandPaths,
      })
      const json = JSON.stringify(parsed, null, 2)
      setJsonOutput(json)
      setJsonTokens(getTokenCount(json))
      setToonTokens(getTokenCount(toonInput))
    }
    catch (error) {
      setToonError(error instanceof Error ? error.message : 'Invalid TOON')
      setJsonOutput('')
    }
  }, [toonInput, encodingOptions.indent, decodingOptions])

  useEffect(() => {
    if (mode === 'encode') {
      convertJsonToToon()
    }
  }, [mode, convertJsonToToon])

  useEffect(() => {
    if (mode === 'decode') {
      convertToonToJson()
    }
  }, [mode, convertToonToJson])

  const handleModeToggle = () => {
    const newMode = mode === 'encode' ? 'decode' : 'encode'
    setMode(newMode)

    if (newMode === 'decode' && toonOutput) {
      setToonInput(toonOutput)
      setJsonInput('')
    }
    else if (newMode === 'encode' && jsonOutput) {
      setJsonInput(jsonOutput)
      setToonInput('')
    }
  }

  const handleExampleSelect = (json: string) => {
    setJsonInput(json)
    setMode('encode')
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 shadow-lg">
        <div className="max-w-screen-2xl mx-auto">
          <h1 className="text-2xl font-bold mb-1">TOON Playground</h1>
          <p className="text-sm text-blue-100">
            Interactive playground for Token-Oriented Object Notation
          </p>
        </div>
      </header>

      {/* Controls */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-300 dark:border-gray-700 px-6 py-3">
        <div className="max-w-screen-2xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={handleModeToggle}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              {mode === 'encode' ? '← Switch to Decode' : 'Switch to Encode →'}
            </button>
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Mode: <span className="text-gray-900 dark:text-gray-100">{mode === 'encode' ? 'JSON → TOON' : 'TOON → JSON'}</span>
            </div>
          </div>
          {mode === 'encode' && <ExampleSelector onSelect={handleExampleSelect} />}
        </div>
      </div>

      {/* Token Counter */}
      <TokenCounter jsonTokens={jsonTokens} toonTokens={toonTokens} mode={mode} />

      {/* Options */}
      <OptionsPanel
        mode={mode}
        encodingOptions={encodingOptions}
        decodingOptions={decodingOptions}
        onEncodingChange={setEncodingOptions}
        onDecodingChange={setDecodingOptions}
      />

      {/* Editors */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        {mode === 'encode' ? (
          <>
            <Editor
              value={jsonInput}
              onChange={setJsonInput}
              label="JSON Input"
              placeholder="Enter JSON here..."
              error={jsonError}
            />
            <Editor
              value={toonOutput}
              onChange={() => {}}
              label="TOON Output"
              readOnly
              placeholder="TOON output will appear here..."
            />
          </>
        ) : (
          <>
            <Editor
              value={toonInput}
              onChange={setToonInput}
              label="TOON Input"
              placeholder="Enter TOON here..."
              error={toonError}
            />
            <Editor
              value={jsonOutput}
              onChange={() => {}}
              label="JSON Output"
              readOnly
              placeholder="JSON output will appear here..."
            />
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-700 px-6 py-3">
        <div className="max-w-screen-2xl mx-auto text-center text-sm text-gray-600 dark:text-gray-400">
          <a
            href="https://github.com/toon-format/toon"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            View on GitHub
          </a>
          {' · '}
          <a
            href="https://github.com/toon-format/spec"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Specification
          </a>
        </div>
      </footer>
    </div>
  )
}
