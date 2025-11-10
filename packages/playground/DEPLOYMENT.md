# Deploying TOON Playground

## Vercel Deployment (Recommended)

The playground is a Next.js application and can be easily deployed to Vercel.

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to playground directory
cd packages/playground

# Deploy
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Set the root directory to `packages/playground`
6. Click "Deploy"

### Environment Variables

No environment variables are required for the playground.

## Other Platforms

### Netlify

```bash
# Build command
cd packages/playground && pnpm build

# Publish directory
packages/playground/.next
```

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

# Production stage
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY --from=base /app/packages/playground/.next/standalone ./
COPY --from=base /app/packages/playground/.next/static ./packages/playground/.next/static
COPY --from=base /app/packages/playground/public ./packages/playground/public

EXPOSE 3000

CMD ["node", "packages/playground/server.js"]
```

## Custom Domain

After deployment, you can add a custom domain in your hosting platform's settings.

For Vercel:
1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions
