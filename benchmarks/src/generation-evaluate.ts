import type { LanguageModelV2 } from '@ai-sdk/provider'
import type { GenerationResult, GenerationTask } from './types'
import { generateObject, generateText } from 'ai'
import { decode as decodeToon } from '../../packages/toon/src'
import { GENERATION_SCHEMAS } from './schemas'

/**
 * Format-specific generation prompts
 */
export const GENERATION_PROMPTS: Record<string, (task: GenerationTask) => string> = {
  'structured-json': (task) => {
    return `${task.prompt}\n\nGenerate exactly ${task.expectedCount} records with the following fields: ${task.requiredFields.join(', ')}.`
  },
  'toon': (task) => {
    const arrayName = task.schemaName
    const fields = task.requiredFields.join(',')
    return `${task.prompt}

Generate exactly ${task.expectedCount} records in TOON format.

Use this exact structure:
${arrayName}[${task.expectedCount}]{${fields}}:
  (data rows here, one per line, comma-separated values)

Rules:
- Use 2-space indentation
- Declare array length [${task.expectedCount}] and fields {${fields}} in header
- Each row must have exactly ${task.requiredFields.length} values
- Values are comma-separated
- Quote strings only if they contain commas, colons, or special characters
- No trailing spaces

Output only the TOON format, no explanation.`
  },
  'json-compact': (task) => {
    return `${task.prompt}

Generate exactly ${task.expectedCount} records as compact JSON (no extra whitespace).

Required fields: ${task.requiredFields.join(', ')}

Output format:
{"${task.schemaName}":[{...},{...}]}

Output only the JSON, no explanation.`
  },
  'json-pretty': (task) => {
    return `${task.prompt}

Generate exactly ${task.expectedCount} records as formatted JSON (2-space indentation).

Required fields: ${task.requiredFields.join(', ')}

Output format:
{
  "${task.schemaName}": [
    {...},
    {...}
  ]
}

Output only the JSON, no explanation.`
  },
  'csv': (task) => {
    return `${task.prompt}

Generate exactly ${task.expectedCount} records as CSV format.

Required fields (header row): ${task.requiredFields.join(', ')}

Output format:
${task.requiredFields.join(',')}
(data rows here)

Output only the CSV, no explanation.`
  },
  'yaml': (task) => {
    return `${task.prompt}

Generate exactly ${task.expectedCount} records as YAML format.

Required fields: ${task.requiredFields.join(', ')}

Output format:
${task.schemaName}:
  - field1: value1
    field2: value2
  - field1: value1
    field2: value2

Output only the YAML, no explanation.`
  },
  'xml': (task) => {
    const singularName = task.schemaName.replace(/s$/, '')
    return `${task.prompt}

Generate exactly ${task.expectedCount} records as XML format.

Required fields: ${task.requiredFields.join(', ')}

Output format:
<${task.schemaName}>
  <${singularName}>
    <field1>value1</field1>
    <field2>value2</field2>
  </${singularName}>
</${task.schemaName}>

Output only the XML, no explanation.`
  },
}

/**
 * Validate generated data structure
 */
function validateGeneration(
  data: any,
  task: GenerationTask,
): {
  isValid: boolean
  isComplete: boolean
  actualCount: number
  missingFields: string[]
} {
  // Check if data has the expected root key
  const arrayData = data[task.schemaName]
  if (!Array.isArray(arrayData)) {
    return {
      isValid: false,
      isComplete: false,
      actualCount: 0,
      missingFields: task.requiredFields,
    }
  }

  const actualCount = arrayData.length
  const isValid = actualCount > 0

  // Check if count matches expected
  const isComplete = actualCount === task.expectedCount

  // Check for missing fields across all records
  const allFields = new Set<string>()
  for (const record of arrayData) {
    if (typeof record === 'object' && record !== null) {
      Object.keys(record).forEach(key => allFields.add(key))
    }
  }

  const missingFields = task.requiredFields.filter(
    field => !allFields.has(field),
  )

  return {
    isValid,
    isComplete: isComplete && missingFields.length === 0,
    actualCount,
    missingFields,
  }
}

/**
 * Parse generated output based on format
 */
async function parseGeneratedOutput(
  output: string,
  format: string,
  task: GenerationTask,
): Promise<{ data: any, parseError?: string }> {
  try {
    switch (format) {
      case 'toon': {
        const parsed = decodeToon(output)
        return { data: parsed }
      }
      case 'json-compact':
      case 'json-pretty': {
        const parsed = JSON.parse(output)
        return { data: parsed }
      }
      case 'yaml': {
        // For YAML, we'll use a simple parser
        const { parse } = await import('yaml')
        const parsed = parse(output)
        return { data: parsed }
      }
      case 'csv': {
        // Parse CSV into array of objects
        const lines = output.trim().split('\n')
        if (lines.length < 2) {
          return { data: null, parseError: 'CSV must have header and data rows' }
        }
        const headers = lines[0].split(',').map(h => h.trim())
        const records = lines.slice(1).map((line) => {
          const values = line.split(',').map(v => v.trim())
          const record: any = {}
          headers.forEach((header, i) => {
            record[header] = values[i]
          })
          return record
        })
        return { data: { [task.schemaName]: records } }
      }
      case 'xml': {
        // For XML, we'll use fast-xml-parser
        const { XMLParser } = await import('fast-xml-parser')
        const parser = new XMLParser()
        const parsed = parser.parse(output)
        return { data: parsed }
      }
      default:
        return { data: null, parseError: `Unknown format: ${format}` }
    }
  }
  catch (error) {
    return {
      data: null,
      parseError: error instanceof Error ? error.message : String(error),
    }
  }
}

/**
 * Evaluate structured JSON generation using native structured output
 */
export async function evaluateStructuredGeneration(
  task: GenerationTask,
  model: LanguageModelV2,
): Promise<GenerationResult> {
  const schema = GENERATION_SCHEMAS[task.schemaName as keyof typeof GENERATION_SCHEMAS]
  const prompt = GENERATION_PROMPTS['structured-json'](task)

  const startTime = performance.now()

  try {
    const { object, usage } = await generateObject({
      model,
      schema,
      prompt,
    })

    const latencyMs = performance.now() - startTime
    const validation = validateGeneration(object, task)

    return {
      taskId: task.id,
      format: 'structured-json',
      model: model.modelId,
      isValid: validation.isValid,
      isComplete: validation.isComplete,
      actualCount: validation.actualCount,
      expectedCount: task.expectedCount,
      missingFields: validation.missingFields,
      inputTokens: usage.inputTokens,
      outputTokens: usage.outputTokens,
      latencyMs,
    }
  }
  catch (error) {
    const latencyMs = performance.now() - startTime
    return {
      taskId: task.id,
      format: 'structured-json',
      model: model.modelId,
      isValid: false,
      isComplete: false,
      actualCount: 0,
      expectedCount: task.expectedCount,
      missingFields: task.requiredFields,
      parseError: error instanceof Error ? error.message : String(error),
      latencyMs,
    }
  }
}

/**
 * Evaluate format-specific generation (TOON, JSON, CSV, etc.)
 */
export async function evaluateFormatGeneration(
  task: GenerationTask,
  format: string,
  model: LanguageModelV2,
): Promise<GenerationResult> {
  const promptGenerator = GENERATION_PROMPTS[format]
  if (!promptGenerator) {
    throw new Error(`No prompt generator for format: ${format}`)
  }

  const prompt = promptGenerator(task)
  const startTime = performance.now()

  try {
    const { text, usage } = await generateText({
      model,
      prompt,
    })

    const latencyMs = performance.now() - startTime

    // Parse the generated output
    const { data, parseError } = await parseGeneratedOutput(text, format, task)

    if (parseError || !data) {
      return {
        taskId: task.id,
        format,
        model: model.modelId,
        isValid: false,
        isComplete: false,
        actualCount: 0,
        expectedCount: task.expectedCount,
        missingFields: task.requiredFields,
        parseError,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        latencyMs,
      }
    }

    // Validate the parsed data
    const validation = validateGeneration(data, task)

    return {
      taskId: task.id,
      format,
      model: model.modelId,
      isValid: validation.isValid,
      isComplete: validation.isComplete,
      actualCount: validation.actualCount,
      expectedCount: task.expectedCount,
      missingFields: validation.missingFields,
      inputTokens: usage.inputTokens,
      outputTokens: usage.outputTokens,
      latencyMs,
    }
  }
  catch (error) {
    const latencyMs = performance.now() - startTime
    return {
      taskId: task.id,
      format,
      model: model.modelId,
      isValid: false,
      isComplete: false,
      actualCount: 0,
      expectedCount: task.expectedCount,
      missingFields: task.requiredFields,
      parseError: error instanceof Error ? error.message : String(error),
      latencyMs,
    }
  }
}
