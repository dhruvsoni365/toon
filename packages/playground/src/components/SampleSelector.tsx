'use client'

import { samples } from '@/lib/samples'

interface SampleSelectorProps {
  onSelect: (data: unknown) => void
}

export function SampleSelector({ onSelect }: SampleSelectorProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="sample" className="block text-xs font-medium text-gray-300">
        Load Sample Data
      </label>
      <select
        id="sample"
        onChange={(e) => {
          const sample = samples[Number.parseInt(e.target.value)]
          if (sample) {
            onSelect(sample.data)
          }
        }}
        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        defaultValue=""
      >
        <option value="" disabled>
          Select a sample...
        </option>
        {samples.map((sample, index) => (
          <option key={index} value={index}>
            {sample.name} - {sample.description}
          </option>
        ))}
      </select>
    </div>
  )
}
