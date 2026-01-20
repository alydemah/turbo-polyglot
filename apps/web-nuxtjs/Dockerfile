# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare yarn@4.9.4 --activate

# Copy workspace config
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY apps/web-nuxtjs/package.json ./apps/web-nuxtjs/

# Install dependencies
RUN yarn install --immutable

# Copy source
COPY apps/web-nuxtjs ./apps/web-nuxtjs

# Build
WORKDIR /app/apps/web-nuxtjs
RUN yarn build

# Production stage
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3200
ENV HOST=0.0.0.0

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nuxtjs

COPY --from=builder /app/apps/web-nuxtjs/.output ./

USER nuxtjs

EXPOSE 3200

CMD ["node", "server/index.mjs"]
