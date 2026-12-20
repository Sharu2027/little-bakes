---
name: docker-engineering
description: Multi-stage Docker containerization and image optimization for FastAPI and React applications at Little Bakes.
---

# Docker Engineering & Containerization Standards (Little Bakes)

## Purpose
Guide the creation of secure, lightweight, production-grade Docker containers for the Little Bakes FastAPI backend and Vite React frontend, optimized for low-resource Kubernetes deployment.

## Technical Standards
- **Base Images**: Alpine Linux or Python Slim (`python:3.11-slim`) for backend; Node.js LTS for frontend build followed by Nginx Alpine (`nginx:alpine`) for static asset serving.
- **Multi-Stage Builds**: Separate compilation/build dependencies from runtime artifacts to minimize image size and attack surface.
- **Security**: Run containers as non-root users (`USER nonroot` or dedicated UID/GID).

## Implementation Guidelines
- **Backend Dockerfile (`backend/Dockerfile`)**:
  - Stage 1 (Builder): Install build dependencies, build wheels.
  - Stage 2 (Runtime): Copy wheels, install cleanly, run via Uvicorn with worker configurations suited for low-resource nodes.
- **Frontend Dockerfile (`frontend/Dockerfile`)**:
  - Stage 1 (Builder): Install npm dependencies (`npm ci`), run Vite build (`npm run build`).
  - Stage 2 (Runtime): Serve compiled `dist/` directory via optimized Nginx container with security headers.
- **Docker Compose (`docker-compose.yml`)**: Local development orchestration mirroring production services (PostgreSQL, FastAPI backend, Vite frontend).

## Coding Best Practices
- Use `.dockerignore` files aggressively to exclude `node_modules`, `.git`, `__pycache__`, `.env`, and test artifacts from build context.
- Pin base image versions with explicit sha256 digests or specific minor versions (e.g., `python:3.11.8-slim-bullseye`).
- Keep layer count minimal by chaining RUN commands.

## Security Requirements
- Scan images regularly for vulnerabilities using Trivy or Docker Scout.
- Never include API secrets, database passwords, or private keys inside Docker images or Dockerfiles.
- Read-only root filesystem where possible, using tmpdir for required write spaces.

## Testing Requirements
- Local container build verification and smoke tests (`docker compose up --build`).
- Container health check endpoints (`/health`).

## When Claude Should Activate
Claude should activate this skill whenever writing Dockerfiles, docker-compose configurations, container entrypoints, or optimizing container image layers for Little Bakes.
