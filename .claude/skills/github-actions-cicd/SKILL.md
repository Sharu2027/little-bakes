---
name: github-actions-cicd
description: GitHub Actions CI/CD pipeline for Little Bakes with automated tests, image builds, registry pushes, and deployment to K3s.
---

# GitHub Actions CI/CD Pipeline (Little Bakes)

## Purpose
Automate building, testing, image publishing, and rolling deployments for the Little Bakes frontend and backend across staging and production environments.

## Technical Standards
- **Runner**: self‑hosted runners (Linux) or GitHub-hosted for build and tests; registry: `ghcr.io/<org>/little-bakes-<service>`.
- **Cache**: actions/cache for node_modules and pip packages.
- **Artifact**: Use `actions/upload-artifact` for build outputs when needed.
- **Secrets**: Stored in GitHub repository secrets (`DOCKERHUB_TOKEN`, `BASE64_TOKEN`, `AWS_ACCESS_KEY_ID` etc. - however avoid using Cloudflare secret; use `CLOUDFLARE_TUNNEL_TOKEN`).

## Implementation Guidelines
- **Workflow Structure**:
  - `backend/ci.yml`: Lint (ruff), unit/integration tests, image build, push to GHCR, then trigger a `kubectl apply` on secure K3s cluster via SSH or Cloudflare Zero Trust.
  - `frontend/ci.yml`: Lint, test, Vite build, produce Nginx image, push.
  - `deploy.yml`: Deploy both services using Helm/manifest apply upon `main` push.
- **Parallel Jobs**: Run backend and frontend pipelines concurrently to speed CI.
- **Policy**: Require all checks to pass before merge (`branch protection`).

## Coding Best Practices
- Keep workflow YAML small; reuse small job templates via composite actions.
- Use `--pull --new` tags pointing to commit SHA to avoid unintended promotion of `latest`.
- Store Kubernetes `kubeconfig` as a secret and decrypt it at runtime with `openssl` or `kube-secret`.

## Security Requirements
- Never expose Docker tokens or environment variables in logs; mask them.
- Use GitHub's secret scanning and Dependabot for vulnerability alerts.
- Use role-based access for runner deployments; minimize permissions (only `read:packages` + `write:packages`).

## Testing Requirements
- All unit & integration tests executed in CI.
- Smoke test endpoint `/health` after deployment via a Helm hook or a dedicated test job.

## When Claude Should Activate
Claude should activate this skill when writing or updating GitHub Actions workflows, configuring CI/CD jobs, or reviewing pipeline changes for Little Bakes.
