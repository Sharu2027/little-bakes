---
name: react-typescript
description: React and TypeScript development standards and state management patterns for Little Bakes.
---

# React & TypeScript Development Standards (Little Bakes)

## Purpose
Ensure robust type safety, efficient component state management, and maintainable client-side architecture for the Little Bakes application using React and TypeScript.

## Technical Standards
- **Language**: TypeScript (strict mode enabled: `noImplicitAny`, `strictNullChecks`).
- **State Management**: React Context API and Zustand for global application state (shopping cart, user authentication, filter preferences); React local `useState`/`useReducer` for component-level state.
- **Data Fetching**: TanStack React Query (v5) for server state caching, background refetching, and mutation handling.

## Implementation Guidelines
- **Strict Typing**: Avoid `any` at all costs. Define explicit interfaces or types for all component props, API responses, database models, and store states.
- **Custom Hooks**: Encapsulate reusable logic (e.g., `useCart`, `useAuth`, `useProducts`) into custom hooks.
- **Error Boundaries**: Wrap critical UI sections in React Error Boundaries to prevent full-page crashes during unexpected runtime errors.

## Coding Best Practices
- Organize code by feature folders (e.g., `features/cart`, `features/checkout`, `features/admin`) or modular domain layers (`components`, `hooks`, `services`, `types`).
- Use discriminated unions for complex component states or API response handling (e.g., loading, success, error states).
- Prefer `readonly` arrays and properties for immutable data structures.

## Security Requirements
- Validate all incoming data from API responses using runtime validation libraries (e.g., Zod) before passing it to components or state stores.
- Sanitize rendered HTML inputs to prevent injection vulnerabilities.

## Testing Requirements
- Unit test hooks and utility functions with Vitest.
- Component integration tests verifying user interactions (adding items to cart, completing checkout steps).

## When Claude Should Activate
Claude should activate this skill whenever writing TypeScript interfaces, React components, custom hooks, state stores, or client-side API integration code for Little Bakes.
