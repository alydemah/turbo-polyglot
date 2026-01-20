# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare yarn@4.9.4 --activate

# Copy workspace config
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY apps/web-vue/package.json ./apps/web-vue/

# Install dependencies
RUN yarn install --immutable

# Copy source
COPY apps/web-vue ./apps/web-vue

# Build
WORKDIR /app/apps/web-vue
RUN yarn build

# Production stage
FROM nginx:alpine AS runner

COPY --from=builder /app/apps/web-vue/dist /usr/share/nginx/html
COPY apps/web-vue/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5174

CMD ["nginx", "-g", "daemon off;"]
