<div align="center">

# Turbo Polyglot

### A production-ready Turborepo template with APIs in 8 languages + Web apps in 6 frameworks

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=fff)](https://www.docker.com/)
[![Turborepo](https://img.shields.io/badge/Turborepo-EF4444?logo=turborepo&logoColor=fff)](https://turbo.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Go](https://img.shields.io/badge/Go-00ADD8?logo=go&logoColor=fff)](https://go.dev/)
[![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=fff)](https://www.python.org/)
[![C#](https://img.shields.io/badge/C%23-512BD4?logo=csharp&logoColor=fff)](https://docs.microsoft.com/dotnet/csharp/)
[![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=fff)](https://www.java.com/)
[![Scala](https://img.shields.io/badge/Scala-DC322F?logo=scala&logoColor=fff)](https://www.scala-lang.org/)
[![PHP](https://img.shields.io/badge/PHP-777BB4?logo=php&logoColor=fff)](https://www.php.net/)
[![Ruby](https://img.shields.io/badge/Ruby-CC342D?logo=ruby&logoColor=fff)](https://www.ruby-lang.org/)

[![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular&logoColor=fff)](https://angular.io/)
[![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000)](https://react.dev/)
[![Vue](https://img.shields.io/badge/Vue-4FC08D?logo=vuedotjs&logoColor=fff)](https://vuejs.org/)
[![Astro](https://img.shields.io/badge/Astro-FF5D01?logo=astro&logoColor=fff)](https://astro.build/)
[![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=fff)](https://nextjs.org/)
[![Nuxt](https://img.shields.io/badge/Nuxt-00DC82?logo=nuxtdotjs&logoColor=fff)](https://nuxt.com/)

[Quick Start](#-quick-start) •
[Docker](#-docker) •
[Documentation](#-documentation) •
[Contributing](#-contributing)

</div>

---

## Why This Template?

Building modern software often means working with **multiple programming languages and frameworks**. Your team might have:

- A **TypeScript** backend for rapid development
- A **Go** microservice for high-performance workloads
- A **Python** service for ML/AI integration
- Legacy systems in **Java**, **PHP**, **Ruby**, or **C#**
- Frontend apps in **React**, **Angular**, **Vue**, or **Next.js**

Managing these across separate repositories creates friction: inconsistent tooling, duplicated CI/CD, scattered documentation.

**Turbo Polyglot** solves this by providing a **battle-tested template** that:

- Unifies **8 backend languages** and **6 frontend frameworks** under one roof with [Turborepo](https://turbo.build)
- Provides **consistent API contracts** across all backend services
- Enables **shared TypeScript utilities** for cross-service types
- Offers **parallel builds** and **remote caching** out of the box
- Includes **Docker support** for all 14 services out of the box
- Serves as a **learning resource** for polyglot architecture

---

## Features

| Feature | Description |
|---------|-------------|
| **8 Backend APIs** | TypeScript, Go, Python, C#, Java, Scala, PHP, Ruby |
| **6 Frontend Apps** | Angular, React, Vue, Astro, Next.js, Nuxt.js |
| **Docker Ready** | Dockerfile for each service + docker-compose |
| **Unified Build System** | Single `yarn build` compiles everything |
| **Shared Packages** | Common TypeScript utilities |
| **Consistent API Contract** | Same response format across all backends |
| **Remote Caching** | Share build artifacts across team and CI |
| **Production Ready** | Each app follows framework best practices |

---

## Tech Stack

### Backend APIs

| Language | Framework | Port |
|----------|-----------|------|
| TypeScript | NestJS | 3000 |
| Go | Gin | 3001 |
| Python | FastAPI | 3002 |
| C# | ASP.NET Core | 3003 |
| Java | Spring Boot | 3004 |
| Scala | Play Framework | 3005 |
| PHP | Slim | 3006 |
| Ruby | Sinatra | 3007 |

### Frontend Web Apps

| Framework | Build Tool | Port |
|-----------|------------|------|
| Angular | Angular CLI | 4200 |
| React | Vite | 5173 |
| Vue | Vite | 5174 |
| Astro | Astro | 4321 |
| Next.js | Next.js | 3100 |
| Nuxt.js | Nuxt | 3200 |

---

## Quick Start

### Option 1: Docker (Recommended)

The fastest way to run all services:

```bash
# Clone the repository
git clone https://github.com/yourusername/turbo-polyglot.git
cd turbo-polyglot

# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

All 14 apps will be available:

**Backend APIs:**
- http://localhost:3000/api (TypeScript/NestJS)
- http://localhost:3001/api (Go/Gin)
- http://localhost:3002/api (Python/FastAPI)
- http://localhost:3003/api (C#/ASP.NET)
- http://localhost:3004/api (Java/Spring)
- http://localhost:3005/api (Scala/Play)
- http://localhost:3006/api (PHP/Slim)
- http://localhost:3007/api (Ruby/Sinatra)

**Frontend Web Apps:**
- http://localhost:4200 (Angular)
- http://localhost:5173 (React)
- http://localhost:5174 (Vue)
- http://localhost:4321 (Astro)
- http://localhost:3100 (Next.js)
- http://localhost:3200 (Nuxt.js)

### Option 2: Local Development

```bash
# Enable Corepack for Yarn
corepack enable

# Install dependencies
yarn install

# Build all apps
yarn build

# Start development
yarn dev
```

---

## Docker

### Build All Services

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build api-go
docker-compose build web-react
```

### Run Services

```bash
# Start all services (detached)
docker-compose up -d

# Start specific services
docker-compose up -d api-nestjs api-go web-react web-vue

# View running containers
docker-compose ps

# View logs
docker-compose logs -f api-nestjs

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Health Checks

All services include health checks. Check status with:

```bash
# Check all API services health
for port in 3000 3001 3002 3003 3004 3005 3006 3007; do
  echo "Port $port: $(curl -s http://localhost:$port/api/health | jq -r '.data.status')"
done

# Check all web services
for port in 4200 5173 5174 4321 3100 3200; do
  echo "Port $port: $(curl -s -o /dev/null -w '%{http_code}' http://localhost:$port)"
done
```

---

## Documentation

### Project Structure

```
turbo-polyglot/
├── apps/
│   ├── api-nestjs/          # TypeScript - NestJS (port 3000)
│   ├── api-go/              # Go - Gin (port 3001)
│   ├── api-python/          # Python - FastAPI (port 3002)
│   ├── api-csharp/          # C# - ASP.NET Core (port 3003)
│   ├── api-java/            # Java - Spring Boot (port 3004)
│   ├── api-scala/           # Scala - Play Framework (port 3005)
│   ├── api-php/             # PHP - Slim (port 3006)
│   ├── api-ruby/            # Ruby - Sinatra (port 3007)
│   ├── web-angular/         # Angular (port 4200)
│   ├── web-react/           # React + Vite (port 5173)
│   ├── web-vue/             # Vue + Vite (port 5174)
│   ├── web-astro/           # Astro (port 4321)
│   ├── web-nextjs/          # Next.js (port 3100)
│   └── web-nuxtjs/          # Nuxt.js (port 3200)
│
├── packages/
│   ├── common-ts/           # Shared TypeScript utilities
│   ├── typescript-config/   # Shared tsconfig presets
│   └── eslint-config/       # Shared ESLint configurations
│
├── docker-compose.yml       # Docker Compose for all services
├── turbo.json               # Turborepo pipeline configuration
└── package.json             # Root workspace configuration
```

### API Contract

All backend APIs implement the same contract:

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api` | Returns hello message |
| `GET` | `/api/health` | Returns health status |

**Response Format:**

```json
{
  "success": true,
  "data": {
    "message": "Hello from {Language} {Framework}!"
  }
}
```

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

### Language-Specific Setup

<details>
<summary><strong>TypeScript/NestJS</strong></summary>

```bash
cd apps/api-nestjs
yarn install
yarn dev
# http://localhost:3000
```
</details>

<details>
<summary><strong>Go</strong></summary>

```bash
cd apps/api-go
go mod download
go run ./cmd/server
# http://localhost:3001
```
</details>

<details>
<summary><strong>Python</strong></summary>

```bash
cd apps/api-python
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 3002
# http://localhost:3002
```
</details>

<details>
<summary><strong>C#</strong></summary>

```bash
cd apps/api-csharp
dotnet restore
dotnet watch run
# http://localhost:3003
```
</details>

<details>
<summary><strong>Java</strong></summary>

```bash
cd apps/api-java
./mvnw spring-boot:run
# http://localhost:3004
```
</details>

<details>
<summary><strong>Scala</strong></summary>

```bash
cd apps/api-scala
sbt run
# http://localhost:3005
```
</details>

<details>
<summary><strong>PHP</strong></summary>

```bash
cd apps/api-php
composer install
php -S localhost:3006 -t public
# http://localhost:3006
```
</details>

<details>
<summary><strong>Ruby</strong></summary>

```bash
cd apps/api-ruby
bundle install
ruby app.rb
# http://localhost:3007
```
</details>

<details>
<summary><strong>Angular</strong></summary>

```bash
cd apps/web-angular
yarn install
yarn dev
# http://localhost:4200
```
</details>

<details>
<summary><strong>React</strong></summary>

```bash
cd apps/web-react
yarn install
yarn dev
# http://localhost:5173
```
</details>

<details>
<summary><strong>Vue</strong></summary>

```bash
cd apps/web-vue
yarn install
yarn dev
# http://localhost:5174
```
</details>

<details>
<summary><strong>Astro</strong></summary>

```bash
cd apps/web-astro
yarn install
yarn dev
# http://localhost:4321
```
</details>

<details>
<summary><strong>Next.js</strong></summary>

```bash
cd apps/web-nextjs
yarn install
yarn dev
# http://localhost:3100
```
</details>

<details>
<summary><strong>Nuxt.js</strong></summary>

```bash
cd apps/web-nuxtjs
yarn install
yarn dev
# http://localhost:3200
```
</details>

---

## Turborepo Commands

```bash
# Development
yarn dev                          # Start all apps
turbo dev --filter=api-nestjs     # Start specific app
turbo dev --filter=web-react      # Start React app

# Building
yarn build                        # Build all apps
turbo build --filter=api-go       # Build specific app
turbo build --filter=web-*        # Build all web apps

# Testing
yarn test                         # Run all tests

# Cleaning
yarn clean                        # Clean all artifacts
```

### Remote Caching

```bash
turbo login
turbo link
# Now builds are cached remotely!
```

---

## Use Cases

### Backend

| Scenario | Recommended Stack |
|----------|-------------------|
| High-throughput API | Go (Gin) |
| Rapid prototyping | Python (FastAPI) or TypeScript (NestJS) |
| Enterprise integration | Java (Spring Boot) or C# (ASP.NET) |
| Functional programming | Scala (Play Framework) |
| Quick scripting | Ruby (Sinatra) |
| Legacy modernization | PHP (Slim) |

### Frontend

| Scenario | Recommended Stack |
|----------|-------------------|
| Enterprise apps | Angular |
| Interactive SPAs | React or Vue |
| Content sites | Astro |
| Full-stack React | Next.js |
| Full-stack Vue | Nuxt.js |

---

## Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## Roadmap

- [x] Add Ruby API (Sinatra)
- [x] Add Docker Compose for all services
- [x] Add Angular, React, Vue web apps
- [x] Add Astro, Next.js, Nuxt.js web apps
- [ ] Add Rust API (Actix-web)
- [ ] Add Kotlin API (Ktor)
- [ ] Add SvelteKit web app
- [ ] Add Solid.js web app
- [ ] Add Kubernetes manifests
- [ ] Add GitHub Actions CI/CD
- [ ] Add OpenAPI/Swagger documentation
- [ ] Add gRPC examples

---

## Acknowledgments

Built with these amazing technologies:

**Backend:**
- [Turborepo](https://turbo.build) - High-performance build system
- [Docker](https://www.docker.com) - Containerization platform
- [NestJS](https://nestjs.com) - Node.js framework
- [Gin](https://gin-gonic.com) - Go web framework
- [FastAPI](https://fastapi.tiangolo.com) - Python web framework
- [ASP.NET Core](https://dotnet.microsoft.com/apps/aspnet) - .NET framework
- [Spring Boot](https://spring.io/projects/spring-boot) - Java framework
- [Play Framework](https://www.playframework.com) - Scala web framework
- [Slim](https://www.slimframework.com) - PHP micro framework
- [Sinatra](https://sinatrarb.com) - Ruby micro framework

**Frontend:**
- [Angular](https://angular.io) - TypeScript framework
- [React](https://react.dev) - JavaScript library
- [Vue](https://vuejs.org) - Progressive framework
- [Astro](https://astro.build) - Static site generator
- [Next.js](https://nextjs.org) - React framework
- [Nuxt](https://nuxt.com) - Vue framework

---

## License

MIT License - see [LICENSE](LICENSE) for details.

---

<div align="center">

**If this helped you, please give it a ⭐**

[Report Bug](https://github.com/yourusername/turbo-polyglot/issues) •
[Request Feature](https://github.com/yourusername/turbo-polyglot/issues)

</div>
