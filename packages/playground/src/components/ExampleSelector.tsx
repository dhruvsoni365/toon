'use client'

import type { JSX } from 'react'
import { examples } from '@/lib/examples'

interface ExampleSelectorProps {
  onSelect: (json: string) => void
}

export function ExampleSelector({ onSelect }: ExampleSelectorProps): JSX.Element {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
        Examples:
      </label>
      <select
        onChange={(e) => {
          const example = examples.find(ex => ex.name === e.target.value)
          if (example) {
            onSelect(example.json)
          }
        }}
        className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        defaultValue=""
      >
        <option value="" disabled>
          Select an example...
        </option>
        {examples.map(example => (
          <option key={example.name} value={example.name}>
            {example.name}
          </option>
        ))}
      </select>
    </div>
  )
}
