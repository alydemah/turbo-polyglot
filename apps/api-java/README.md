# Java Spring Boot API

Example Java API using Spring Boot framework.

## Prerequisites

- Java 21+
- Maven 3.9+ (or use included wrapper)

## Getting Started

```bash
# Run in development
./mvnw spring-boot:run

# Build
./mvnw package

# Run production
java -jar target/api-java-0.0.1.jar
```

## Endpoints

- `GET /api` - Hello message
- `GET /api/health` - Health check

## Environment Variables

- `PORT` - Server port (default: 3004)
