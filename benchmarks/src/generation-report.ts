import type { GenerationFormatResult, GenerationResult } from './types'

/**
 * Calculate per-format statistics from generation results
 */
export function calculateGenerationFormatResults(
  results: GenerationResult[],
): GenerationFormatResult[] {
  const formatNames = [...new Set(results.map(r => r.format))]

  return formatNames.map((formatName) => {
    const formatResults = results.filter(r => r.format === formatName)
    const validCount = formatResults.filter(r => r.isValid).length
    const completeCount = formatResults.filter(r => r.isComplete).length
    const totalTasks = formatResults.length

    const validityRate = validCount / totalTasks
    const completenessRate = completeCount / totalTasks

    const totalTokens = formatResults.reduce((sum, r) => {
      return sum + (r.inputTokens ?? 0) + (r.outputTokens ?? 0)
    }, 0)
    const averageTokens = Math.round(totalTokens / totalTasks)

    const averageLatency = Math.round(
      formatResults.reduce((sum, r) => sum + r.latencyMs, 0) / totalTasks,
    )

    return {
      format: formatName,
      validityRate,
      completenessRate,
      averageTokens,
      averageLatency,
      totalTasks,
      validCount,
      completeCount,
    }
  }).sort((a, b) => b.completenessRate - a.completenessRate)
}

/**
 * Generate generation accuracy report
 */
export function generateGenerationReport(
  results: GenerationResult[],
  formatResults: GenerationFormatResult[],
): string {
  const totalTasks = [...new Set(results.map(r => r.taskId))].length
  const modelIds = [...new Set(results.map(r => r.model))]

  const sections: string[] = []

  // Header
  sections.push(`# Generation Accuracy Benchmark

This benchmark tests LLM's ability to **generate** valid structured output across different formats.

**Key Comparison:**
- **Structured JSON**: Native structured output endpoints (e.g., OpenAI's \`response_format\`, using JSON schema validation)
- **TOON**: Prompted generation of TOON format
- **Other Formats**: CSV, JSON, YAML, XML generation via prompts

## Overview

- **Tasks**: ${totalTasks} generation tasks
- **Models**: ${modelIds.length} (${modelIds.join(', ')})
- **Formats**: ${formatResults.length}

## Results Summary

### Overall Format Performance

| Format | Validity Rate | Completeness Rate | Avg Tokens | Valid | Complete | Total |
| ------ | ------------- | ----------------- | ---------- | ----- | -------- | ----- |`)

  for (const result of formatResults) {
    const validityPct = (result.validityRate * 100).toFixed(1)
    const completenessPct = (result.completenessRate * 100).toFixed(1)
    sections.push(
      `| ${result.format} | ${validityPct}% | ${completenessPct}% | ${result.averageTokens.toLocaleString()} | ${result.validCount}/${result.totalTasks} | ${result.completeCount}/${result.totalTasks} | ${result.totalTasks} |`,
    )
  }

  sections.push('')

  // Per-model breakdown
  sections.push('### Per-Model Performance\n')

  for (const modelId of modelIds) {
    const modelResults = results.filter(r => r.model === modelId)
    const modelFormatResults = calculateGenerationFormatResults(modelResults)

    sections.push(`#### ${modelId}\n`)
    sections.push('| Format | Validity | Completeness | Avg Tokens | Avg Latency |')
    sections.push('| ------ | -------- | ------------ | ---------- | ----------- |')

    for (const result of modelFormatResults) {
      const validityPct = (result.validityRate * 100).toFixed(1)
      const completenessPct = (result.completenessRate * 100).toFixed(1)
      sections.push(
        `| ${result.format} | ${validityPct}% | ${completenessPct}% | ${result.averageTokens.toLocaleString()} | ${result.averageLatency}ms |`,
      )
    }

    sections.push('')
  }

  // Key findings
  sections.push('## Key Findings\n')

  const structuredJson = formatResults.find(r => r.format === 'structured-json')
  const toon = formatResults.find(r => r.format === 'toon')
  const jsonCompact = formatResults.find(r => r.format === 'json-compact')

  if (structuredJson && toon) {
    const structuredComplete = (structuredJson.completenessRate * 100).toFixed(1)
    const toonComplete = (toon.completenessRate * 100).toFixed(1)

    sections.push(`**Structured JSON vs TOON:**`)
    sections.push(`- Structured JSON: ${structuredComplete}% completeness (native schema validation)`)
    sections.push(`- TOON: ${toonComplete}% completeness (prompted generation)`)

    if (toon.completenessRate >= structuredJson.completenessRate * 0.9) {
      sections.push(`- TOON achieves competitive results (≥90% of structured JSON performance) without requiring native structured output support`)
    }

    sections.push('')
  }

  if (toon && jsonCompact) {
    const tokenDiff = ((1 - toon.averageTokens / jsonCompact.averageTokens) * 100).toFixed(1)
    sections.push(`**Token Efficiency:**`)
    sections.push(`- TOON uses ${tokenDiff}% fewer tokens than JSON compact for generation`)
    sections.push('')
  }

  // Methodology
  sections.push(`## Methodology

### Task Types

Generation tasks require models to produce structured data with:
- Specific field requirements
- Exact record counts
- Type constraints (numbers, emails, dates, enums)

### Evaluation Metrics

1. **Validity Rate**: Percentage of outputs that can be successfully parsed
2. **Completeness Rate**: Percentage of outputs that are valid AND contain all required fields with correct counts
3. **Token Usage**: Average input + output tokens per task
4. **Latency**: Average generation time

### Format Comparison

- **structured-json**: Uses native \`generateObject()\` with JSON schema validation (OpenAI, Anthropic, Google)
- **toon**: Prompted to generate TOON format with explicit structure instructions
- **json-compact/json-pretty**: Prompted to generate JSON
- **csv/yaml/xml**: Prompted to generate respective formats

All non-structured formats use \`generateText()\` and are validated by parsing the output.
`)

  return sections.join('\n')
}
