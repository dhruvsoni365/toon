# Deployment Guide

## Vercel Deployment (Recommended)

The playground is optimized for deployment on Vercel.

### Quick Deploy

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy from the playground directory**:
   ```bash
   cd packages/playground
   vercel
   ```

3. **Follow the prompts**:
   - Set up and deploy: Yes
   - Which scope: Select your account
   - Link to existing project: No
   - Project name: toon-playground (or your choice)
   - Directory: `./` (current directory)
   - Override settings: No

### Environment Variables

No environment variables are required for basic functionality.

### Build Configuration

The playground uses Next.js 15 with the following configuration:
- **Framework**: Next.js
- **Build Command**: `pnpm build`
- **Output Directory**: `.next`
- **Install Command**: `pnpm install`

## Alternative Deployment Options

### Netlify

1. Build command: `pnpm build`
2. Publish directory: `.next`
3. Add environment variable: `NODE_VERSION=22`

### Docker

```dockerfile
FROM node:22-alpine AS base

# Install pnpm
RUN corepack enable && corepack prepare pnpm@10.20.0 --activate

WORKDIR /app

# Copy workspace files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/toon ./packages/toon
COPY packages/playground ./packages/playground

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build toon package
RUN pnpm --filter @toon-format/toon build

# Build playground
RUN pnpm --filter @toon-format/playground build

EXPOSE 3000

CMD ["pnpm", "--filter", "@toon-format/playground", "start"]
```

### Self-Hosted

1. Build the application:
   ```bash
   pnpm --filter @toon-format/playground build
   ```

2. Start the production server:
   ```bash
   pnpm --filter @toon-format/playground start
   ```

3. The playground will be available at `http://localhost:3000`

## Custom Domain

After deploying to Vercel, you can add a custom domain:

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain (e.g., `playground.toonformat.dev`)
4. Follow the DNS configuration instructions

## Performance Optimization

The playground is already optimized with:
- Static page generation
- Automatic code splitting
- Optimized bundle size
- Client-side only rendering for interactive features

## Monitoring

Consider adding analytics and error tracking:
- Vercel Analytics (built-in)
- Google Analytics
- Sentry for error tracking
