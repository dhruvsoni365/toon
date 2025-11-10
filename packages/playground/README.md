# TOON Playground

Interactive web playground for testing and exploring the TOON (Token-Oriented Object Notation) format.

## Features

- **Bidirectional Conversion**: Convert between JSON and TOON formats in real-time
- **Live Token Counting**: See token usage comparison using GPT tokenizer
- **Monaco Editor**: Syntax highlighting and code editing
- **Encoding Options**: Configure delimiter, indentation, key folding, and length markers
- **Sample Datasets**: Pre-loaded examples to quickly test different data structures
- **Copy & Download**: Export converted data easily
- **Responsive Design**: Works on desktop and mobile devices

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

The playground will be available at `http://localhost:3000`

## Usage

### JSON → TOON Mode

1. Enter or paste JSON data in the left editor
2. Adjust encoding options in the right panel:
   - **Delimiter**: Choose between comma, tab, or pipe
   - **Indentation**: Set spaces per indent level (1-8)
   - **Key Folding**: Enable to collapse nested single-key chains
   - **Length Marker**: Add `#` prefix to array lengths
3. View the TOON output in the right editor
4. See token savings in the stats panel
5. Copy or download the result

### TOON → JSON Mode

1. Click the "TOON → JSON" toggle button
2. Enter TOON format data in the left editor
3. View the converted JSON in the right editor
4. Copy or download the result

### Sample Data

Click the "Load Sample Data" dropdown to load pre-configured examples:
- Simple Users
- Employee Records
- Time Series Data
- GitHub Repositories
- Nested Structure
- Mixed Array

## Technology Stack

- **Framework**: Next.js 15 (React 19)
- **Styling**: Tailwind CSS
- **Editor**: Monaco Editor (VS Code editor)
- **Tokenizer**: gpt-tokenizer (GPT-5 o200k_base)
- **TOON Library**: @toon-format/toon

## License

MIT
