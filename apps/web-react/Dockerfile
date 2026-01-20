# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare yarn@4.9.4 --activate

# Copy workspace config
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY apps/web-react/package.json ./apps/web-react/

# Install dependencies
RUN yarn install --immutable

# Copy source
COPY apps/web-react ./apps/web-react

# Build
WORKDIR /app/apps/web-react
RUN yarn build

# Production stage
FROM nginx:alpine AS runner

COPY --from=builder /app/apps/web-react/dist /usr/share/nginx/html
COPY apps/web-react/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5173

CMD ["nginx", "-g", "daemon off;"]
