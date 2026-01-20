# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY apps/api-nestjs/package.json ./apps/api-nestjs/
COPY packages/common-ts/package.json ./packages/common-ts/
COPY packages/typescript-config/package.json ./packages/typescript-config/
COPY packages/eslint-config/package.json ./packages/eslint-config/

RUN corepack enable && yarn install --immutable

# Copy source and build
COPY packages/common-ts ./packages/common-ts
COPY packages/typescript-config ./packages/typescript-config
COPY apps/api-nestjs ./apps/api-nestjs

RUN yarn turbo build --filter=api-nestjs

# Production stage
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy built files
COPY --from=builder /app/apps/api-nestjs/dist ./dist
COPY --from=builder /app/apps/api-nestjs/package.json ./
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["node", "dist/main.js"]
