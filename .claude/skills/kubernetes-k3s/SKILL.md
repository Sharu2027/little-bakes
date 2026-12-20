---
name: kubernetes-k3s
description: Lightweight Kubernetes orchestration using K3s, Helm, and Traefik ingress for Little Bakes.
---

# Kubernetes & K3s Orchestration Standards (Little Bakes)

## Purpose
Guide the deployment, resource management, and orchestration of Little Bakes services on lightweight K3s clusters, optimized for low-resource edge or local server environments using Traefik as the Ingress controller.

## Technical Standards
- **Orchestration**: K3s (Lightweight Kubernetes distribution by Rancher).
- **Ingress Controller**: Traefik (built-in with K3s) for HTTP/HTTPS routing, TLS termination, and path-based routing (`/api` -> backend, `/` -> frontend).
- **Package Management**: Helm charts or raw declarative Kubernetes manifests (`deployments`, `services`, `ingress`, `configmaps`, `secrets`).

## Implementation Guidelines
- **Resource Constraints**: Set strict resource requests and limits (`resources.requests.cpu/memory`, `resources.limits.cpu/memory`) on all pods to ensure stable operation on low-resource hardware.
- **Namespaces**: Isolate workloads into dedicated namespaces (e.g., `little-bakes-prod`).
- **Configuration & Secrets**:
  - Use Kubernetes `ConfigMap` for non-sensitive application config.
  - Use Kubernetes `Secret` (or external secret operators) for sensitive DB URLs and JWT keys. Never commit raw YAML secrets to Git.
- **Health Probes**: Configure liveness, readiness, and startup probes on all deployments (`/health` endpoint).

## Coding Best Practices
- Keep manifests modular and structured under `deploy/k8s/`.
- Use immutable tags or git commit SHAs for container image deployment versions (never rely solely on `latest`).
- Implement rolling updates with `maxSurge` and `maxUnavailable` strategies to ensure zero-downtime deployments.

## Security Requirements
- Enforce NetworkPolicies to restrict pod-to-pod communication (e.g., frontend can talk to backend; backend can talk to database).
- Run containers with `securityContext` restricting privilege escalation (`allowPrivilegeEscalation: false`, `runAsNonRoot: true`).

## Testing Requirements
- Local cluster dry-runs using `kubectl apply --dry-run=client`.
- Integration smoke tests post-deployment.

## When Claude Should Activate
Claude should activate this skill whenever writing Kubernetes manifests, Helm charts, Traefik ingress routes, resource limit configurations, or deployment scripts for Little Bakes.
