'use client'

import { examples } from '@/lib/examples'

interface ExampleSelectorProps {
  onSelect: (json: string) => void
}

export default function ExampleSelector({ onSelect }: ExampleSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="example" className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Load Example:
      </label>
      <select
        id="example"
        onChange={(e) => {
          const example = examples.find(ex => ex.name === e.target.value)
          if (example) {
            onSelect(example.json)
          }
          e.target.value = ''
        }}
        className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        defaultValue=""
      >
        <option value="" disabled>Select an example...</option>
        {examples.map((example) => (
          <option key={example.name} value={example.name}>
            {example.name} - {example.description}
          </option>
        ))}
      </select>
    </div>
  )
}
