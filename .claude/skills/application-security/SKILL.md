---
name: application-security
description: Secure coding practices, vulnerability mitigation, and data protection for Little Bakes.
---

# Application Security Standards (Little Bakes)

## Purpose
Enforce secure software development lifecycle (SDLC) practices to protect Little Bakes' customer data, business operations, and system integrity.

## Technical Standards
- **Defense in Depth**: Secure infrastructure, authenticated APIs, encrypted data at rest and in transit, and robust audit logging.
- **Tools**: OWASP Top 10 mitigation practices, dependency scanning, and secret management.

## Implementation Guidelines
- **Data Protection**:
  - Encrypt PII in the database.
  - Salt and hash all passwords using `bcrypt`.
  - Use HTTPS/TLS everywhere (via Cloudflare/Traefik).
- **Authentication**: JWT-based stateless authentication with short-lived tokens and secure refresh token handling.
- **API Security**: Strict input validation with Zod/Pydantic, CORS control, and rate limiting (prevent brute-force and DoS).
- **Dependency Management**: Regularly audit `npm` and `pip` dependencies for vulnerabilities using `npm audit` and `safety`.

## Coding Best Practices
- "Never trust user input" - always validate at the edge (frontend) and enforce at the origin (backend).
- Adopt a "Principle of Least Privilege" for all system services and database users.
- Implement comprehensive audit logging for sensitive actions (admin edits, order cancellations, user deletions).

## Security Requirements
- Absolutely zero hardcoded secrets. Use environment variables exclusively.
- Sanitize all rendered HTML to prevent XSS.
- Disable debug modes and verbose error stack traces in production.

## Testing Requirements
- Automated vulnerability scanning in CI/CD pipeline.
- Manual security code reviews for new sensitive features.

## When Claude Should Activate
Claude should activate this skill whenever performing code reviews for security-sensitive logic, configuring auth, evaluating third-party library risks, or implementing new data-handling features for Little Bakes.
