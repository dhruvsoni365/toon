# TOON Playground

The TOON Playground is an interactive web application for testing and exploring the TOON (Token-Oriented Object Notation) format.

## 🎯 Features

- **Bidirectional Conversion**: Convert between JSON and TOON formats in real-time
- **Live Token Counting**: See token counts for both formats with savings calculation
- **Configurable Options**:
  - Delimiter selection (comma, tab, pipe)
  - Indentation size (0-8 spaces)
  - Length marker toggle (`[N]` vs `[#N]`)
  - Key folding mode (off/safe)
- **Example Datasets**: Pre-loaded examples including:
  - Simple Users
  - E-commerce Order
  - Analytics Data
  - Employee Records
  - Mixed Types
  - Nested Configuration
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Mode**: Automatic dark mode support based on system preferences

## 🚀 Quick Start

### Development

```bash
# From the monorepo root
pnpm install

# Build the TOON package first
pnpm --filter @toon-format/toon build

# Start the playground dev server
pnpm --filter @toon-format/playground dev
```

The playground will be available at `http://localhost:3000`

### Production Build

```bash
# Build all packages including the playground
pnpm build

# Start the production server
pnpm --filter @toon-format/playground start
```

## 📦 Package Structure

```
packages/playground/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Main playground page
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── Editor.tsx           # Code editor component
│   │   ├── OptionsPanel.tsx     # Options configuration
│   │   ├── TokenCounter.tsx     # Token count display
│   │   └── ExampleSelector.tsx  # Example dataset selector
│   └── lib/              # Utility functions
│       ├── examples.ts          # Example datasets
│       └── tokenCounter.ts      # Token counting logic
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── postcss.config.js
```

## 🌐 Deployment

The playground is configured for deployment on Vercel:

1. Connect your repository to Vercel
2. Vercel will automatically detect the Next.js configuration
3. Set the root directory to `packages/playground` (if deploying only the playground)
4. Deploy!

Alternatively, you can deploy the entire monorepo and Vercel will handle the workspace setup.

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Token Counting**: tokenx library (heuristic-based estimation)
- **TOON Library**: @toon-format/toon (workspace package)

## 📝 Usage

1. **JSON → TOON Mode**:
   - Enter or paste JSON in the left editor
   - See the TOON output in the right editor
   - Adjust options to see how they affect the output
   - View token counts and savings at the bottom

2. **TOON → JSON Mode**:
   - Click "TOON → JSON" button
   - Enter or paste TOON format in the left editor
   - See the decoded JSON in the right editor

3. **Load Examples**:
   - Use the "Load Example" dropdown to try different data structures
   - Examples demonstrate various TOON features and use cases

## 🎨 Features Demonstrated

- **Tabular Arrays**: Uniform arrays of objects with identical fields
- **Nested Objects**: Hierarchical data structures
- **Mixed Types**: Non-uniform arrays with different types
- **Length Markers**: Array length validation with `[N]` syntax
- **Delimiter Options**: Comma, tab, and pipe delimiters
- **Key Folding**: Collapsing nested single-key chains (spec v1.5)

## 🔗 Links

- [TOON Specification](https://github.com/toon-format/spec)
- [TOON npm Package](https://www.npmjs.com/package/@toon-format/toon)
- [GitHub Repository](https://github.com/toon-format/toon)

## 📄 License

MIT
