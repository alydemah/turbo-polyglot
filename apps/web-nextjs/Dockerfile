# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare yarn@4.9.4 --activate

# Copy workspace config
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY apps/web-nextjs/package.json ./apps/web-nextjs/

# Install dependencies
RUN yarn install --immutable

# Copy source
COPY apps/web-nextjs ./apps/web-nextjs

# Build
WORKDIR /app/apps/web-nextjs
RUN yarn build

# Production stage
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3100

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/apps/web-nextjs/.next/standalone ./
COPY --from=builder /app/apps/web-nextjs/.next/static ./.next/static
COPY --from=builder /app/apps/web-nextjs/public ./public

USER nextjs

EXPOSE 3100

CMD ["node", "server.js"]
