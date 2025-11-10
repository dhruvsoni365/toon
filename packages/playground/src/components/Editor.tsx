'use client'

import { Editor as MonacoEditor } from '@monaco-editor/react'

interface EditorProps {
  value: string
  onChange?: (value: string) => void
  language: 'json' | 'plaintext'
  readOnly?: boolean
  height?: string
}

export function Editor({ value, onChange, language, readOnly = false, height = '100%' }: EditorProps) {
  return (
    <MonacoEditor
      height={height}
      language={language}
      value={value}
      onChange={(value) => onChange?.(value || '')}
      theme="vs-dark"
      options={{
        readOnly,
        minimap: { enabled: false },
        fontSize: 14,
        lineNumbers: 'on',
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
        wordWrap: 'on',
      }}
    />
  )
}
