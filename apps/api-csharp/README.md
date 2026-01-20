# C# ASP.NET Core API

Example C# API using ASP.NET Core minimal APIs.

## Prerequisites

- .NET 8.0 SDK

## Getting Started

```bash
# Restore dependencies
dotnet restore

# Run in development (with hot reload)
dotnet watch run

# Build
dotnet build

# Run production
dotnet run
```

## Endpoints

- `GET /api` - Hello message
- `GET /api/health` - Health check
- `GET /swagger` - Swagger UI (development only)

## Environment Variables

- `PORT` - Server port (default: 3003)
