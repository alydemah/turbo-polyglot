# Go API

Example Go API using Gin framework.

## Prerequisites

- Go 1.21+
- golangci-lint (optional, for linting)

## Getting Started

```bash
# Install dependencies
go mod download

# Run in development
go run ./cmd/server

# Build
go build -o bin/server ./cmd/server

# Run production
./bin/server
```

## Endpoints

- `GET /api` - Hello message
- `GET /api/health` - Health check

## Environment Variables

- `PORT` - Server port (default: 3001)
