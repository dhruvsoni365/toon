'use client'

import { useState, useEffect, useCallback } from 'react'
import { encode, decode } from '@toon-format/toon'
import type { EncodeOptions } from '@toon-format/toon'
import Editor from '@/components/Editor'
import OptionsPanel from '@/components/OptionsPanel'
import TokenCounter from '@/components/TokenCounter'
import ExampleSelector from '@/components/ExampleSelector'
import { getTokenCount, calculateSavings } from '@/lib/tokenCounter'

const defaultJSON = JSON.stringify({
  users: [
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' },
  ],
}, null, 2)

export default function Home() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [jsonInput, setJsonInput] = useState(defaultJSON)
  const [toonInput, setToonInput] = useState('')
  const [jsonOutput, setJsonOutput] = useState('')
  const [toonOutput, setToonOutput] = useState('')
  const [error, setError] = useState('')
  const [options, setOptions] = useState<EncodeOptions>({
    indent: 2,
    delimiter: ',',
    lengthMarker: false,
    keyFolding: 'off',
  })

  const [jsonTokens, setJsonTokens] = useState(0)
  const [toonTokens, setToonTokens] = useState(0)

  const performConversion = useCallback(() => {
    setError('')
    
    try {
      if (mode === 'encode') {
        // JSON to TOON
        const parsed = JSON.parse(jsonInput)
        const encoded = encode(parsed, options)
        setToonOutput(encoded)
        
        // Calculate tokens
        const jTokens = getTokenCount(jsonInput)
        const tTokens = getTokenCount(encoded)
        setJsonTokens(jTokens)
        setToonTokens(tTokens)
      }
      else {
        // TOON to JSON
        const decoded = decode(toonInput, { indent: options.indent })
        const formatted = JSON.stringify(decoded, null, 2)
        setJsonOutput(formatted)
        
        // Calculate tokens
        const jTokens = getTokenCount(formatted)
        const tTokens = getTokenCount(toonInput)
        setJsonTokens(jTokens)
        setToonTokens(tTokens)
      }
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed')
      if (mode === 'encode') {
        setToonOutput('')
      }
      else {
        setJsonOutput('')
      }
    }
  }, [mode, jsonInput, toonInput, options])

  useEffect(() => {
    performConversion()
  }, [performConversion])

  const handleModeChange = (newMode: 'encode' | 'decode') => {
    setMode(newMode)
    setError('')
    if (newMode === 'decode' && toonOutput) {
      setToonInput(toonOutput)
    }
    else if (newMode === 'encode' && jsonOutput) {
      setJsonInput(jsonOutput)
    }
  }

  const handleExampleSelect = (json: string) => {
    setJsonInput(json)
    setMode('encode')
  }

  const savings = calculateSavings(jsonTokens, toonTokens)

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              TOON Playground
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Interactive playground for Token-Oriented Object Notation
            </p>
          </div>
          <ExampleSelector onSelect={handleExampleSelect} />
        </div>
      </header>

      {/* Options Panel */}
      <OptionsPanel
        options={options}
        onOptionsChange={setOptions}
        mode={mode}
        onModeChange={handleModeChange}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div className="flex-1 flex flex-col border-r border-gray-200 dark:border-gray-700">
          <Editor
            value={mode === 'encode' ? jsonInput : toonInput}
            onChange={mode === 'encode' ? setJsonInput : setToonInput}
            label={mode === 'encode' ? 'JSON Input' : 'TOON Input'}
            placeholder={mode === 'encode' ? 'Enter JSON here...' : 'Enter TOON format here...'}
            error={error}
          />
        </div>

        {/* Right Panel */}
        <div className="flex-1 flex flex-col">
          <Editor
            value={mode === 'encode' ? toonOutput : jsonOutput}
            onChange={() => {}}
            label={mode === 'encode' ? 'TOON Output' : 'JSON Output'}
            readOnly
          />
        </div>
      </div>

      {/* Token Counter */}
      <TokenCounter
        jsonTokens={jsonTokens}
        toonTokens={toonTokens}
        saved={savings.saved}
        percentage={savings.percentage}
        isPositive={savings.isPositive}
      />

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-3">
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <div>
            <a
              href="https://github.com/toon-format/toon"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <span className="mx-2">•</span>
            <a
              href="https://github.com/toon-format/spec"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Specification
            </a>
            <span className="mx-2">•</span>
            <a
              href="https://www.npmjs.com/package/@toon-format/toon"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              npm
            </a>
          </div>
          <div>
            Token counting uses GPT-5 tokenizer (o200k_base)
          </div>
        </div>
      </footer>
    </div>
  )
}
