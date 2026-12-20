---
name: fastapi-backend
description: FastAPI backend development, API routing, Pydantic schemas, and SQLAlchemy integration for Little Bakes.
---

# FastAPI Backend Architecture Standards (Little Bakes)

## Purpose
Guide the development of high-performance, asynchronous REST APIs for the Little Bakes platform using Python 3.11+, FastAPI, Pydantic v2, and SQLAlchemy.

## Technical Standards
- **Framework**: FastAPI (asynchronous endpoints with `async def`).
- **Validation**: Pydantic v2 schemas for request validation, serialization, and OpenAPI documentation generation.
- **ORM & Database Client**: SQLAlchemy 2.0 (async engine with `asyncpg`) connected to Supabase PostgreSQL.
- **Dependency Injection**: Utilize FastAPI `Depends` for database session management, authentication context, and rate limiting.

## Implementation Guidelines
- **API Versioning**: Group routes under `/api/v1` namespace using `APIRouter`.
- **Layered Architecture**:
  - `routers/`: Endpoint definitions, request routing, and parameter mapping.
  - `services/`: Core business logic (order processing, inventory calculation, notification triggers).
  - `crud/` or `repositories/`: Database interaction queries and model persistence.
  - `schemas/`: Pydantic input/output contracts.
  - `models/`: SQLAlchemy declarative database models.

## Coding Best Practices
- Use async database sessions context managers (`AsyncSession`) ensuring proper commit, rollback, and closure.
- Return explicit HTTP status codes (e.g., 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 404 Not Found, 422 Unprocessable Entity).
- Use custom exception handlers to provide clean, consistent JSON error responses: `{"error": "string", "detail": "string", "code": "string"}`.

## Security Requirements
- Implement JWT-based authentication using `python-jose` / `pyjwt` and `passlib[bcrypt]` for secure password hashing.
- Role-Based Access Control (RBAC): Enforce `admin` vs `customer` permission guards on sensitive routes (e.g., updating menu prices, viewing orders).
- Configure CORS securely: allow only trusted origins (e.g., the Little Bakes production domain and local Vite dev port).
- Rate limit sensitive endpoints (login, checkout, OTP verification) using `slowapi`.

## Testing Requirements
- Unit and integration tests using `pytest` and `httpx.AsyncClient`.
- Test all happy paths, validation failures, and permission denials.

## When Claude Should Activate
Claude should activate this skill whenever creating or updating API routes, FastAPI controllers, services, Pydantic schemas, or backend business logic.
