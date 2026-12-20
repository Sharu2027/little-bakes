---
name: technical-documentation
description: Documentation standards for the Little Bakes architecture, onboarding, and operations.
---

# Technical Documentation Standards (Little Bakes)

## Purpose
Maintain living, high-quality documentation that facilitates developer onboarding, operational troubleshooting, and architectural understanding for the Little Bakes project.

## Technical Standards
- **Format**: Markdown (GitHub-flavored).
- **Structure**:
  - `README.md`: High-level project summary, quick-start guide.
  - `docs/architecture.md`: System design, data flow diagrams.
  - `docs/operations.md`: K3s cluster maintenance, deployment, troubleshooting.
  - `docs/database.md`: ERD diagrams, migration procedures.
  - `docs/security.md`: Authentication flows, security policies.
- **Tools**: Keep code examples synced with source. Use ADRs (Architecture Decision Records) for significant changes.

## Implementation Guidelines
- **Project Structure**:
  - `README.md`: Links to key guides.
  - `CONTRIBUTING.md`: Setup steps (local environment).
  - `ADR/`: Markdown files numbered 0001-XXXX.md.
- **Style**: Clear, concise language; imperative mood; explain the *why*, not just the *how*.

## Coding Best Practices
- Every new API route/major component should ideally have docstring documentation.
- Maintain a list of known dependencies and their purpose in a `DEPENDENCIES.md` file.

## Security Requirements
- Ensure no sensitive information or credentials are documented in any markdown file (use placeholders like `<YOUR_SECRET_HERE>`).

## Testing Requirements
- Review documentation alongside code changes; keep documentation updated with PRs.

## When Claude Should Activate
Claude should activate this skill whenever writing new documentation, documenting APIs, explaining architectural changes, or onboarding new contributors to Little Bakes.
