# PHP Slim Framework API

Example PHP API using Slim Framework.

## Prerequisites

- PHP 8.2+
- Composer

## Getting Started

```bash
# Install dependencies
composer install

# Run in development
php -S localhost:3006 -t public

# Run production (use nginx/apache in real deployment)
php -S 0.0.0.0:3006 -t public
```

## Endpoints

- `GET /api` - Hello message
- `GET /api/health` - Health check

## Environment Variables

- `PORT` - Server port (default: 3006)
