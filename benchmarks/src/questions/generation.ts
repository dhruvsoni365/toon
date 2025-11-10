import type { GenerationTask } from '../types'

/**
 * Generation tasks for benchmarking structured output
 *
 * @remarks
 * These tasks test the model's ability to generate valid structured data
 * in different formats (structured JSON, TOON, CSV, etc.)
 */

export function generateTasks(): GenerationTask[] {
  return [
    // Employee records
    {
      id: 'gen-employees-10',
      description: 'Generate 10 employee records',
      schemaName: 'employees',
      prompt: 'Generate 10 fictional employee records for a tech company. Include realistic names, email addresses, departments (Engineering, Sales, Marketing, HR), salaries between 50000-150000, years of experience 0-20, and active status.',
      expectedCount: 10,
      requiredFields: ['id', 'name', 'email', 'department', 'salary', 'yearsExperience', 'active'],
    },
    {
      id: 'gen-employees-25',
      description: 'Generate 25 employee records',
      schemaName: 'employees',
      prompt: 'Generate 25 fictional employee records for a tech company. Include realistic names, email addresses, departments (Engineering, Sales, Marketing, HR, Finance), salaries between 50000-150000, years of experience 0-20, and active status.',
      expectedCount: 25,
      requiredFields: ['id', 'name', 'email', 'department', 'salary', 'yearsExperience', 'active'],
    },

    // Product records
    {
      id: 'gen-products-15',
      description: 'Generate 15 product records',
      schemaName: 'products',
      prompt: 'Generate 15 fictional product records for an e-commerce store. Include SKU codes, product names, prices between 10-500, quantities between 0-100, and categories (Electronics, Clothing, Home, Books, Sports).',
      expectedCount: 15,
      requiredFields: ['sku', 'name', 'price', 'quantity', 'category'],
    },
    {
      id: 'gen-products-30',
      description: 'Generate 30 product records',
      schemaName: 'products',
      prompt: 'Generate 30 fictional product records for an e-commerce store. Include SKU codes, product names, prices between 10-500, quantities between 0-100, and categories (Electronics, Clothing, Home, Books, Sports, Toys).',
      expectedCount: 30,
      requiredFields: ['sku', 'name', 'price', 'quantity', 'category'],
    },

    // Analytics metrics
    {
      id: 'gen-analytics-7',
      description: 'Generate 7 days of analytics',
      schemaName: 'metrics',
      prompt: 'Generate 7 days of website analytics metrics starting from 2025-01-01. Include dates in YYYY-MM-DD format, views (1000-10000), clicks (50-500), conversions (5-50), revenue (100-5000), and bounce rates (0.2-0.8).',
      expectedCount: 7,
      requiredFields: ['date', 'views', 'clicks', 'conversions', 'revenue', 'bounceRate'],
    },
    {
      id: 'gen-analytics-30',
      description: 'Generate 30 days of analytics',
      schemaName: 'metrics',
      prompt: 'Generate 30 days of website analytics metrics starting from 2025-01-01. Include dates in YYYY-MM-DD format, views (1000-10000), clicks (50-500), conversions (5-50), revenue (100-5000), and bounce rates (0.2-0.8).',
      expectedCount: 30,
      requiredFields: ['date', 'views', 'clicks', 'conversions', 'revenue', 'bounceRate'],
    },

    // User profiles
    {
      id: 'gen-users-20',
      description: 'Generate 20 user profiles',
      schemaName: 'users',
      prompt: 'Generate 20 fictional user profiles. Include unique IDs, usernames, email addresses, ages (18-65), countries (USA, UK, Canada, Germany, France, Japan), and premium status (boolean).',
      expectedCount: 20,
      requiredFields: ['id', 'username', 'email', 'age', 'country', 'premium'],
    },
    {
      id: 'gen-users-50',
      description: 'Generate 50 user profiles',
      schemaName: 'users',
      prompt: 'Generate 50 fictional user profiles. Include unique IDs, usernames, email addresses, ages (18-65), countries (USA, UK, Canada, Germany, France, Japan, Australia, Brazil), and premium status (boolean).',
      expectedCount: 50,
      requiredFields: ['id', 'username', 'email', 'age', 'country', 'premium'],
    },

    // Task items
    {
      id: 'gen-tasks-12',
      description: 'Generate 12 task items',
      schemaName: 'tasks',
      prompt: 'Generate 12 fictional task items for a project management system. Include unique IDs, task titles, status (todo, in-progress, done), priority (low, medium, high), assignee names, and due dates in YYYY-MM-DD format.',
      expectedCount: 12,
      requiredFields: ['id', 'title', 'status', 'priority', 'assignee', 'dueDate'],
    },
    {
      id: 'gen-tasks-25',
      description: 'Generate 25 task items',
      schemaName: 'tasks',
      prompt: 'Generate 25 fictional task items for a project management system. Include unique IDs, task titles, status (todo, in-progress, done), priority (low, medium, high), assignee names, and due dates in YYYY-MM-DD format.',
      expectedCount: 25,
      requiredFields: ['id', 'title', 'status', 'priority', 'assignee', 'dueDate'],
    },
  ]
}
