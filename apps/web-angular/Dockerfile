# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare yarn@4.9.4 --activate

# Copy workspace config
COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn
COPY apps/web-angular/package.json ./apps/web-angular/

# Install dependencies
RUN yarn install --immutable

# Copy source
COPY apps/web-angular ./apps/web-angular

# Build
WORKDIR /app/apps/web-angular
RUN yarn build

# Production stage
FROM nginx:alpine AS runner

COPY --from=builder /app/apps/web-angular/dist/browser /usr/share/nginx/html
COPY apps/web-angular/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 4200

CMD ["nginx", "-g", "daemon off;"]
