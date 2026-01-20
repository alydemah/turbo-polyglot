# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare yarn@4.9.4 --activate

# Copy workspace config
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY apps/web-astro/package.json ./apps/web-astro/

# Install dependencies
RUN yarn install --immutable

# Copy source
COPY apps/web-astro ./apps/web-astro

# Build
WORKDIR /app/apps/web-astro
RUN yarn build

# Production stage
FROM nginx:alpine AS runner

COPY --from=builder /app/apps/web-astro/dist /usr/share/nginx/html
COPY apps/web-astro/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 4321

CMD ["nginx", "-g", "daemon off;"]
