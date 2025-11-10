import { z } from 'zod'

/**
 * JSON schemas for structured output generation
 *
 * @remarks
 * These schemas define the expected structure for generation tasks.
 * They are used with LLM structured output endpoints (e.g., OpenAI's response_format)
 * to ensure valid JSON generation.
 */

/**
 * Employee record schema
 */
export const employeeSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  email: z.string().email(),
  department: z.string(),
  salary: z.number().positive(),
  yearsExperience: z.number().int().nonnegative(),
  active: z.boolean(),
})

export const employeesSchema = z.object({
  employees: z.array(employeeSchema),
})

/**
 * Product record schema
 */
export const productSchema = z.object({
  sku: z.string(),
  name: z.string(),
  price: z.number().positive(),
  quantity: z.number().int().nonnegative(),
  category: z.string(),
})

export const productsSchema = z.object({
  products: z.array(productSchema),
})

/**
 * Analytics metrics schema
 */
export const metricsSchema = z.object({
  date: z.string(),
  views: z.number().int().nonnegative(),
  clicks: z.number().int().nonnegative(),
  conversions: z.number().int().nonnegative(),
  revenue: z.number().nonnegative(),
  bounceRate: z.number().min(0).max(1),
})

export const analyticsSchema = z.object({
  metrics: z.array(metricsSchema),
})

/**
 * User profile schema
 */
export const userProfileSchema = z.object({
  id: z.number().int().positive(),
  username: z.string(),
  email: z.string().email(),
  age: z.number().int().positive(),
  country: z.string(),
  premium: z.boolean(),
})

export const userProfilesSchema = z.object({
  users: z.array(userProfileSchema),
})

/**
 * Task item schema
 */
export const taskSchema = z.object({
  id: z.number().int().positive(),
  title: z.string(),
  status: z.enum(['todo', 'in-progress', 'done']),
  priority: z.enum(['low', 'medium', 'high']),
  assignee: z.string(),
  dueDate: z.string(),
})

export const tasksSchema = z.object({
  tasks: z.array(taskSchema),
})

/**
 * Schema registry for generation tasks
 */
export const GENERATION_SCHEMAS = {
  employees: employeesSchema,
  products: productsSchema,
  analytics: analyticsSchema,
  users: userProfilesSchema,
  tasks: tasksSchema,
} as const

export type GenerationSchemaName = keyof typeof GENERATION_SCHEMAS
