# Build stage
FROM composer:2 AS builder

WORKDIR /app

COPY composer.json ./
RUN composer install --no-dev --optimize-autoloader --no-scripts

# Production stage
FROM php:8.2-alpine AS runner

WORKDIR /app

ENV PORT=3006

# Copy dependencies and source
COPY --from=builder /app/vendor ./vendor
COPY public ./public
COPY src ./src

EXPOSE 3006

CMD ["php", "-S", "0.0.0.0:3006", "-t", "public"]
