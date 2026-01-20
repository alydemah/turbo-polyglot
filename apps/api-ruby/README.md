# Ruby Sinatra API

Example Ruby API using Sinatra framework.

## Prerequisites

- Ruby 3.2+
- Bundler

## Getting Started

```bash
# Install dependencies
bundle install

# Run in development
ruby app.rb

# Run with auto-reload
rerun ruby app.rb

# Run production (with Puma)
bundle exec puma -p 3007
```

## Endpoints

- `GET /api` - Hello message
- `GET /api/health` - Health check

## Environment Variables

- `PORT` - Server port (default: 3007)
