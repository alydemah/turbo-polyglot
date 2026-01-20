from datetime import datetime, timezone
from typing import Any, Generic, TypeVar

from fastapi import FastAPI
from pydantic import BaseModel

T = TypeVar("T")


class ApiResponse(BaseModel, Generic[T]):
    success: bool
    data: T | None = None
    error: str | None = None


class HelloData(BaseModel):
    message: str


class HealthData(BaseModel):
    status: str
    timestamp: str


app = FastAPI(
    title="Python FastAPI",
    description="Example Python API using FastAPI",
    version="0.0.1",
)


@app.get("/api", response_model=ApiResponse[HelloData])
async def root() -> dict[str, Any]:
    return {
        "success": True,
        "data": {"message": "Hello from Python FastAPI!"},
    }


@app.get("/api/health", response_model=ApiResponse[HealthData])
async def health() -> dict[str, Any]:
    return {
        "success": True,
        "data": {
            "status": "ok",
            "timestamp": datetime.now(timezone.utc).isoformat(),
        },
    }
