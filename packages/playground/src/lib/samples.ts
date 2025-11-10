export interface Sample {
  name: string
  description: string
  data: unknown
}

export const samples: Sample[] = [
  {
    name: 'Simple Users',
    description: 'Basic array of user objects',
    data: {
      users: [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'user' },
        { id: 3, name: 'Charlie', role: 'user' },
      ],
    },
  },
  {
    name: 'Employee Records',
    description: 'Uniform employee data with multiple fields',
    data: {
      employees: [
        {
          id: 1,
          name: 'Alice Johnson',
          email: 'alice@example.com',
          department: 'Engineering',
          salary: 95000,
          yearsExperience: 5,
          active: true,
        },
        {
          id: 2,
          name: 'Bob Smith',
          email: 'bob@example.com',
          department: 'Sales',
          salary: 75000,
          yearsExperience: 3,
          active: true,
        },
        {
          id: 3,
          name: 'Charlie Brown',
          email: 'charlie@example.com',
          department: 'Engineering',
          salary: 110000,
          yearsExperience: 8,
          active: false,
        },
      ],
    },
  },
  {
    name: 'Time Series Data',
    description: 'Analytics metrics over time',
    data: {
      metrics: [
        {
          date: '2025-01-01',
          views: 5715,
          clicks: 211,
          conversions: 28,
          revenue: 7976.46,
          bounceRate: 0.47,
        },
        {
          date: '2025-01-02',
          views: 7103,
          clicks: 393,
          conversions: 28,
          revenue: 8360.53,
          bounceRate: 0.32,
        },
        {
          date: '2025-01-03',
          views: 7248,
          clicks: 378,
          conversions: 24,
          revenue: 3212.57,
          bounceRate: 0.5,
        },
      ],
    },
  },
  {
    name: 'GitHub Repositories',
    description: 'Repository metadata',
    data: {
      repositories: [
        {
          id: 28457823,
          name: 'freeCodeCamp',
          repo: 'freeCodeCamp/freeCodeCamp',
          description: 'freeCodeCamp.org\'s open-source codebase and curriculum',
          stars: 430886,
          forks: 42146,
          language: 'TypeScript',
        },
        {
          id: 132750724,
          name: 'build-your-own-x',
          repo: 'codecrafters-io/build-your-own-x',
          description: 'Master programming by recreating your favorite technologies',
          stars: 430877,
          forks: 40453,
          language: 'Markdown',
        },
      ],
    },
  },
  {
    name: 'Nested Structure',
    description: 'E-commerce order with nested objects',
    data: {
      orders: [
        {
          orderId: 'ORD-001',
          customer: {
            name: 'John Doe',
            email: 'john@example.com',
          },
          items: [
            { sku: 'A1', name: 'Widget', qty: 2, price: 9.99 },
            { sku: 'B2', name: 'Gadget', qty: 1, price: 14.5 },
          ],
          total: 34.48,
          status: 'shipped',
        },
      ],
    },
  },
  {
    name: 'Mixed Array',
    description: 'Non-uniform array with different types',
    data: {
      items: [
        'simple string',
        42,
        { id: 1, name: 'Object item' },
        true,
        ['nested', 'array'],
      ],
    },
  },
]
