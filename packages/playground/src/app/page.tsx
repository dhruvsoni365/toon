'use client'

import { useState, useEffect, useCallback } from 'react'
import { encode, decode } from '@toon-format/toon'
import type { EncodeOptions } from '@toon-format/toon'
import { Editor } from '@/components/Editor'
import { ConfigPanel } from '@/components/ConfigPanel'
import { TokenStats } from '@/components/TokenStats'
import { SampleSelector } from '@/components/SampleSelector'
import { countTokens, calculateSavings } from '@/lib/tokenizer'

const defaultJSON = {
  users: [
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' },
  ],
}

export default function PlaygroundPage() {
  const [mode, setMode] = useState<'json-to-toon' | 'toon-to-json'>('json-to-toon')
  const [jsonInput, setJsonInput] = useState(JSON.stringify(defaultJSON, null, 2))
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

  const convertJsonToToon = useCallback((json: string, opts: EncodeOptions) => {
    try {
      const parsed = JSON.parse(json)
      const toon = encode(parsed, opts)
      setToonOutput(toon)
      setError('')
      
      // Count tokens
      const jTokens = countTokens(json)
      const tTokens = countTokens(toon)
      setJsonTokens(jTokens)
      setToonTokens(tTokens)
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON')
      setToonOutput('')
    }
  }, [])

  const convertToonToJson = useCallback((toon: string) => {
    try {
      const parsed = decode(toon)
      const json = JSON.stringify(parsed, null, 2)
      setJsonOutput(json)
      setError('')
      
      // Count tokens
      const jTokens = countTokens(json)
      const tTokens = countTokens(toon)
      setJsonTokens(jTokens)
      setToonTokens(tTokens)
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid TOON')
      setJsonOutput('')
    }
  }, [])

  useEffect(() => {
    if (mode === 'json-to-toon') {
      convertJsonToToon(jsonInput, options)
    }
  }, [jsonInput, options, mode, convertJsonToToon])

  useEffect(() => {
    if (mode === 'toon-to-json') {
      convertToonToJson(toonInput)
    }
  }, [toonInput, mode, convertToonToJson])

  const handleSampleSelect = (data: unknown) => {
    const json = JSON.stringify(data, null, 2)
    setJsonInput(json)
    setMode('json-to-toon')
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const savings = calculateSavings(jsonTokens, toonTokens)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">TOON Playground</h1>
              <p className="text-gray-400">Interactive converter for Token-Oriented Object Notation</p>
            </div>
            <a
              href="https://github.com/toon-format/toon"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Mode Toggle */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex rounded-lg bg-gray-800 p-1">
            <button
              onClick={() => setMode('json-to-toon')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === 'json-to-toon'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              JSON → TOON
            </button>
            <button
              onClick={() => setMode('toon-to-json')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === 'toon-to-json'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              TOON → JSON
            </button>
          </div>
        </div>

        {/* Token Stats */}
        <div className="mb-6">
          <TokenStats jsonTokens={jsonTokens} toonTokens={toonTokens} savings={savings} />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Editors */}
          <div className="lg:col-span-2 space-y-6">
            {mode === 'json-to-toon' ? (
              <>
                {/* JSON Input */}
                <div className="bg-gray-800 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-700">
                    <h2 className="text-sm font-semibold text-gray-200">JSON Input</h2>
                    <button
                      onClick={() => copyToClipboard(jsonInput)}
                      className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="h-[400px]">
                    <Editor
                      value={jsonInput}
                      onChange={setJsonInput}
                      language="json"
                    />
                  </div>
                </div>

                {/* TOON Output */}
                <div className="bg-gray-800 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-700">
                    <h2 className="text-sm font-semibold text-gray-200">TOON Output</h2>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copyToClipboard(toonOutput)}
                        className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
                      >
                        Copy
                      </button>
                      <button
                        onClick={() => downloadFile(toonOutput, 'output.toon')}
                        className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                  <div className="h-[400px]">
                    <Editor
                      value={toonOutput}
                      onChange={() => {}}
                      language="plaintext"
                      readOnly
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* TOON Input */}
                <div className="bg-gray-800 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-700">
                    <h2 className="text-sm font-semibold text-gray-200">TOON Input</h2>
                    <button
                      onClick={() => copyToClipboard(toonInput)}
                      className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="h-[400px]">
                    <Editor
                      value={toonInput}
                      onChange={setToonInput}
                      language="plaintext"
                    />
                  </div>
                </div>

                {/* JSON Output */}
                <div className="bg-gray-800 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-700">
                    <h2 className="text-sm font-semibold text-gray-200">JSON Output</h2>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copyToClipboard(jsonOutput)}
                        className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
                      >
                        Copy
                      </button>
                      <button
                        onClick={() => downloadFile(jsonOutput, 'output.json')}
                        className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                  <div className="h-[400px]">
                    <Editor
                      value={jsonOutput}
                      onChange={() => {}}
                      language="json"
                      readOnly
                    />
                  </div>
                </div>
              </>
            )}

            {/* Error Display */}
            {error && (
              <div className="p-4 bg-red-900/20 border border-red-700 rounded-lg">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}
          </div>

          {/* Right Column - Controls */}
          <div className="space-y-6">
            <SampleSelector onSelect={handleSampleSelect} />
            {mode === 'json-to-toon' && (
              <ConfigPanel options={options} onOptionsChange={setOptions} />
            )}
            
            {/* Info Panel */}
            <div className="p-4 bg-gray-800 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-200 mb-3">About TOON</h3>
              <div className="text-xs text-gray-400 space-y-2">
                <p>
                  TOON is a compact, human-readable format designed for LLM prompts with significantly reduced token usage.
                </p>
                <p>
                  It excels with uniform arrays of objects, achieving 30-60% token savings compared to formatted JSON.
                </p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Tabular format for uniform data</li>
                  <li>Indentation-based structure</li>
                  <li>Minimal syntax overhead</li>
                  <li>LLM-friendly validation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
