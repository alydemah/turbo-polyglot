# Python FastAPI

Example Python API using FastAPI framework.

## Prerequisites

- Python 3.11+
- pip or uv

## Getting Started

```bash
# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\activate on Windows

# Install dependencies
pip install -r requirements.txt

# Run in development
uvicorn app.main:app --reload --port 3002

# Run production
uvicorn app.main:app --host 0.0.0.0 --port 3002
```

## Endpoints

- `GET /api` - Hello message
- `GET /api/health` - Health check
- `GET /docs` - Swagger UI
- `GET /redoc` - ReDoc documentation

## Environment Variables

- `PORT` - Server port (default: 3002)
