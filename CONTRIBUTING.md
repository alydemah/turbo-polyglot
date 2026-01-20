# Contributing to Turbo Polyglot

First off, thank you for considering contributing to Turbo Polyglot! It's people like you that make this project such a great tool.

## Code of Conduct

By participating in this project, you are expected to uphold our Code of Conduct: be respectful, inclusive, and constructive.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** (code snippets, screenshots)
- **Describe the behavior you observed and what you expected**
- **Include your environment details** (OS, Node version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List any alternatives you've considered**

### Adding a New Language

Want to add support for a new programming language? Here's how:

1. **Create the app structure** in `apps/api-{language}/`
2. **Implement the standard endpoints**:
   - `GET /api` - Returns `{ success: true, data: { message: "Hello from {Language}!" } }`
   - `GET /api/health` - Returns `{ success: true, data: { status: "ok", timestamp: "..." } }`
3. **Add a `package.json`** with standard scripts (build, dev, start, test)
4. **Add a `README.md`** explaining setup and usage
5. **Update the root README** with the new language

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** following the coding standards
3. **Test your changes** thoroughly
4. **Update documentation** as needed
5. **Submit a pull request**

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/turbo-polyglot.git
cd turbo-polyglot

# Install dependencies
corepack enable
yarn install

# Build all apps
yarn build

# Run tests
yarn test
```

## Coding Standards

### General

- Write clear, readable code with meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

### Language-Specific

Each language should follow its community's best practices:

- **TypeScript**: ESLint + Prettier, strict mode
- **Go**: `gofmt`, idiomatic Go patterns
- **Python**: PEP 8, type hints, Black formatting
- **C#**: Microsoft conventions, nullable reference types
- **Java**: Google Java Style Guide
- **Scala**: Scalafmt, functional patterns
- **PHP**: PSR-12 coding standards

## Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add Rust API implementation
fix: correct health endpoint timestamp format
docs: update README with new badges
chore: update dependencies
```

## Questions?

Feel free to open a [GitHub Discussion](https://github.com/yourusername/turbo-polyglot/discussions) for any questions!

---

Thank you for contributing! 🎉
