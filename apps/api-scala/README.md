# Scala Play Framework API

Example Scala API using Play Framework.

## Prerequisites

- Java 21+
- sbt 1.9+

## Getting Started

```bash
# Run in development
sbt run

# Compile
sbt compile

# Run tests
sbt test
```

## Endpoints

- `GET /api` - Hello message
- `GET /api/health` - Health check

## Environment Variables

- `PORT` - Server port (default: 3005)
- `APPLICATION_SECRET` - Play secret key
