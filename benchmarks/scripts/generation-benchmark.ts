import type { GenerationResult } from '../src/types'
import * as fsp from 'node:fs/promises'
import * as path from 'node:path'
import process from 'node:process'
import * as prompts from '@clack/prompts'
import PQueue from 'p-queue'
import { BENCHMARKS_DIR, DEFAULT_CONCURRENCY, DRY_RUN, DRY_RUN_LIMITS, MODEL_RPM_LIMITS, ROOT_DIR } from '../src/constants'
import { models } from '../src/evaluate'
import { evaluateFormatGeneration, evaluateStructuredGeneration } from '../src/generation-evaluate'
import { calculateGenerationFormatResults, generateGenerationReport } from '../src/generation-report'
import { generateTasks } from '../src/questions/generation'
import { ensureDir } from '../src/utils'

// Constants
const PROGRESS_UPDATE_INTERVAL = 5
const RATE_LIMIT_INTERVAL_MS = 60_000

// Formats to test
const GENERATION_FORMATS = [
  'structured-json', // Native structured output
  'toon',
  'json-compact',
  'json-pretty',
  'csv',
  'yaml',
  'xml',
]

prompts.intro('Generation Accuracy Benchmark')

/**
 * Generate evaluation tasks for a model
 */
function generateEvaluationTasks() {
  const tasks = generateTasks()
  const evaluationTasks: Array<{ task: any, format: string }> = []

  for (const task of tasks) {
    for (const format of GENERATION_FORMATS) {
      evaluationTasks.push({ task, format })
    }
  }

  return evaluationTasks
}

/**
 * Check which models already have saved results
 */
async function checkExistingResults(activeModels: typeof models) {
  const existingModelResults: Record<string, boolean> = {}
  const resultsDir = path.join(BENCHMARKS_DIR, 'results', 'generation', 'models')

  try {
    await ensureDir(resultsDir)
    const files = await fsp.readdir(resultsDir)

    for (const model of activeModels) {
      const filename = `${model.modelId}.json`
      if (files.includes(filename)) {
        existingModelResults[model.modelId] = true
      }
    }
  }
  catch {
    // Directory doesn't exist yet
  }

  return existingModelResults
}

/**
 * Save model results to disk
 */
async function saveModelResults(modelId: string, results: GenerationResult[]) {
  const resultsDir = path.join(BENCHMARKS_DIR, 'results', 'generation', 'models')
  await ensureDir(resultsDir)

  const filename = `${modelId}.json`
  const filepath = path.join(resultsDir, filename)

  await fsp.writeFile(filepath, JSON.stringify(results, null, 2))
}

/**
 * Load all model results from disk
 */
async function getAllModelResults(): Promise<Record<string, GenerationResult[]>> {
  const resultsDir = path.join(BENCHMARKS_DIR, 'results', 'generation', 'models')
  const allResults: Record<string, GenerationResult[]> = {}

  try {
    const files = await fsp.readdir(resultsDir)

    for (const file of files) {
      if (file.endsWith('.json')) {
        const filepath = path.join(resultsDir, file)
        const content = await fsp.readFile(filepath, 'utf-8')
        const modelId = file.replace('.json', '')
        allResults[modelId] = JSON.parse(content)
      }
    }
  }
  catch {
    // No results yet
  }

  return allResults
}

/**
 * Create a progress updater function
 */
function createProgressUpdater(spinner: ReturnType<typeof prompts.spinner>, total: number) {
  let completed = 0

  return () => {
    completed++
    if (completed % PROGRESS_UPDATE_INTERVAL === 0 || completed === total) {
      const percent = ((completed / total) * 100).toFixed(1)
      spinner.message(`Progress: ${completed}/${total} (${percent}%)`)
    }
  }
}

/**
 * Create a rate-limited queue for model evaluation
 */
function createEvaluationQueue(modelId: string) {
  const rpmLimit = MODEL_RPM_LIMITS[modelId]

  return new PQueue({
    concurrency: DEFAULT_CONCURRENCY,
    intervalCap: rpmLimit ?? Infinity,
    interval: rpmLimit ? RATE_LIMIT_INTERVAL_MS : 0,
  })
}

// Prompt user to select which models to benchmark
const modelChoices = models.map(({ modelId }) => ({
  value: modelId,
  label: modelId,
}))

const selectedModels = await prompts.multiselect({
  message: 'Select models to benchmark (Space to select, Enter to confirm)',
  options: modelChoices,
  required: true,
})

if (prompts.isCancel(selectedModels)) {
  prompts.cancel('Benchmark cancelled')
  process.exit(0)
}

const activeModels = models.filter(m => selectedModels.includes(m.modelId))

prompts.log.info(`Selected ${activeModels.length} model(s): ${activeModels.map(m => m.modelId).join(', ')}`)

// Check which models already have results
const existingModelResults = await checkExistingResults(activeModels)

if (Object.keys(existingModelResults).length > 0) {
  prompts.log.info(`Found existing results for ${Object.keys(existingModelResults).length} model(s)`)
}

if (DRY_RUN) {
  prompts.log.info('Limiting tasks for dry run')
}

let tasks = generateTasks()

// Apply dry run limits if enabled
if (DRY_RUN && DRY_RUN_LIMITS.maxQuestions) {
  tasks = tasks.slice(0, Math.min(2, DRY_RUN_LIMITS.maxQuestions))
}

prompts.log.info(`Evaluating ${tasks.length} generation tasks`)
prompts.log.info(`Testing ${GENERATION_FORMATS.length} formats`)

// Evaluate each model separately and save results incrementally
for (const model of activeModels) {
  const modelId = model.modelId

  // Skip if results already exist
  if (existingModelResults[modelId]) {
    prompts.log.info(`Skipping ${modelId} (results already exist)`)
    continue
  }

  prompts.log.step(`Running benchmark for ${modelId}`)

  // Generate evaluation tasks for this model
  const evaluationTasks = generateEvaluationTasks()

  const total = evaluationTasks.length
  const rpmLimit = MODEL_RPM_LIMITS[modelId]
  const queue = createEvaluationQueue(modelId)

  const evalSpinner = prompts.spinner()
  evalSpinner.start(`Running ${total} evaluations (concurrency: ${DEFAULT_CONCURRENCY}, RPM limit: ${rpmLimit ?? 'unlimited'})`)

  const updateProgress = createProgressUpdater(evalSpinner, total)

  // Queue all tasks
  const modelResultPromises = evaluationTasks.map(({ task, format }) =>
    queue.add(async () => {
      let result: GenerationResult

      if (format === 'structured-json') {
        result = await evaluateStructuredGeneration(task, model)
      }
      else {
        result = await evaluateFormatGeneration(task, format, model)
      }

      // Progress update after task completes
      updateProgress()

      return result
    }),
  )

  // Wait for all tasks to complete
  const modelResults = await Promise.all(modelResultPromises)

  evalSpinner.stop(`Evaluation complete for ${modelId}`)

  // Save results immediately for this model
  await saveModelResults(modelId, modelResults)
  prompts.log.success(`Saved results for ${modelId}`)
}

// Generate/regenerate markdown report from all available model results
const reportSpinner = prompts.spinner()
reportSpinner.start('Generating report from all model results')

// Load all available model results (including any that were skipped)
const allModelResults = await getAllModelResults()
const allResults = Object.values(allModelResults).flat()

if (allResults.length === 0) {
  prompts.log.warn('No results available to generate report')
  process.exit(0)
}

const formatResults = calculateGenerationFormatResults(allResults)
const generationReport = generateGenerationReport(allResults, formatResults)

const resultsDir = path.join(BENCHMARKS_DIR, 'results')
await ensureDir(resultsDir)

const outputFilePath = path.join(resultsDir, 'generation-accuracy.md')
await fsp.writeFile(outputFilePath, generationReport)

reportSpinner.stop('Report generation complete!')
prompts.log.info(`Report saved to: \`${path.relative(ROOT_DIR, outputFilePath)}\``)
