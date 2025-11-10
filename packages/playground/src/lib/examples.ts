export interface Example {
  name: string
  description: string
  json: string
}

export const examples: Example[] = [
  {
    name: 'Simple Users',
    description: 'Basic array of user objects',
    json: JSON.stringify({
      users: [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'user' },
        { id: 3, name: 'Charlie', role: 'user' },
      ],
    }, null, 2),
  },
  {
    name: 'E-commerce Order',
    description: 'Nested structure with order details',
    json: JSON.stringify({
      order: {
        id: 'ORD-001',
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
    }, null, 2),
  },
  {
    name: 'Analytics Data',
    description: 'Time-series metrics',
    json: JSON.stringify({
      metrics: [
        { date: '2025-01-01', views: 5715, clicks: 211, conversions: 28, revenue: 7976.46 },
        { date: '2025-01-02', views: 7103, clicks: 393, conversions: 28, revenue: 8360.53 },
        { date: '2025-01-03', views: 7248, clicks: 378, conversions: 24, revenue: 3212.57 },
        { date: '2025-01-04', views: 2927, clicks: 77, conversions: 11, revenue: 1211.69 },
        { date: '2025-01-05', views: 3530, clicks: 82, conversions: 8, revenue: 462.77 },
      ],
    }, null, 2),
  },
  {
    name: 'Employee Records',
    description: 'Uniform tabular data',
    json: JSON.stringify({
      employees: [
        { id: 1, name: 'Alice Johnson', department: 'Engineering', salary: 95000, active: true },
        { id: 2, name: 'Bob Smith', department: 'Sales', salary: 75000, active: true },
        { id: 3, name: 'Carol White', department: 'Marketing', salary: 68000, active: false },
        { id: 4, name: 'David Brown', department: 'Engineering', salary: 102000, active: true },
      ],
    }, null, 2),
  },
  {
    name: 'Mixed Types',
    description: 'Non-uniform array with mixed types',
    json: JSON.stringify({
      items: [
        'simple string',
        42,
        { id: 1, name: 'Object item' },
        true,
        null,
        ['nested', 'array'],
      ],
    }, null, 2),
  },
  {
    name: 'Nested Configuration',
    description: 'Deeply nested object structure',
    json: JSON.stringify({
      app: {
        name: 'MyApp',
        version: '1.0.0',
        config: {
          database: {
            host: 'localhost',
            port: 5432,
            credentials: {
              username: 'admin',
              password: 'secret',
            },
          },
          features: {
            auth: true,
            logging: true,
            cache: false,
          },
        },
      },
    }, null, 2),
  },
]
