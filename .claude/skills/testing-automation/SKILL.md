---
name: testing-automation
description: Unit, integration, and end-to-end testing strategies for Little Bakes frontend and backend.
---

# Testing Automation Standards (Little Bakes)

## Purpose
Establish a reliable, layered testing strategy that catches defects early and ensures stability across the Little Bakes frontend, backend, and full order workflows.

## Technical Standards
- **Frontend**: Vitest (unit testing), React Testing Library (component testing), and Playwright (end-to-end browser testing).
- **Backend**: `pytest` with `pytest-asyncio` for async testing; `httpx.AsyncClient` for API testing against a test database.
- **Database**: Test migrations and seed data against an isolated PostgreSQL instance.

## Implementation Guidelines
- **Test Pyramid**: Heavy unit tests, moderate integration tests, focused end-to-end tests covering critical user journeys.
- **Frontend Test Coverage**:
  - Cart addition, removal, and quantity adjustment.
  - Form validation (checkout fields, phone/email).
  - Order submission flow.
- **Backend Test Coverage**:
  - Authentication endpoints (login/register).
  - Product catalog retrieval.
  - Order creation, validation, and status transitions.
  - Admin authorization guards.

## Coding Best Practices
- Follow Arrange-Act-Assert (AAA) pattern for test clarity.
- Mock external dependencies (email services, WhatsApp API calls).
- Use database fixtures and clean up test data after each test run.

## Security Requirements
- Never assert or print sensitive data (passwords, PII) in test logs.
- Use seeded anonymized data for testing scenarios.

## Testing Requirements
- Require a passing test suite (`npm test`, `pytest`) before any merge or deployment.
- Include performance baseline checks for API response times under load.

## When Claude Should Activate
Claude should activate this skill whenever writing new features, fixing bugs, refactoring code, or reviewing pull requests for Little Bakes to ensure adequate test coverage.
