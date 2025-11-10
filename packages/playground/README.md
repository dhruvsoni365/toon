# TOON Playground

Interactive web-based playground for the TOON (Token-Oriented Object Notation) format.

## Features

- **Bidirectional Conversion**: Convert between JSON and TOON formats
- **Live Token Counting**: Real-time token count comparison with savings calculation
- **Configurable Options**: 
  - Delimiter selection (comma, tab, pipe)
  - Indentation size
  - Length marker toggle
  - Key folding mode
- **Example Datasets**: Pre-loaded examples for quick testing
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Mode**: Automatic dark mode support

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm --filter @toon-format/playground dev

# Build for production
pnpm --filter @toon-format/playground build

# Start production server
pnpm --filter @toon-format/playground start
```

## Deployment

This playground is configured for deployment on Vercel. Simply connect your repository to Vercel and it will automatically detect the Next.js configuration.

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Token Counting**: tokenx library with o200k_base encoding
- **TOON Library**: @toon-format/toon (workspace package)

## License

MIT
