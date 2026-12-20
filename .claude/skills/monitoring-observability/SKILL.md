---
name: monitoring-observability
description: Infrastructure and application monitoring with Prometheus and Grafana for Little Bakes.
---

# Monitoring & Observability Standards (Little Bakes)

## Purpose
Ensure operational visibility, proactive error detection, and performance tracking for Little Bakes backend and frontend services using Prometheus and Grafana.

## Technical Standards
- **Metrics Collection**: Prometheus for time-series metrics.
- **Visualization**: Grafana for dashboards.
- **Instrumentation**: FastAPI `prometheus-fastapi-instrumentator` for request latency, success rates, and active requests.
- **Frontend**: Frontend performance tracking (Lighthouse, custom user engagement metrics).

## Implementation Guidelines
- **Key Metrics**:
  - Request Rate (RPS).
  - Error Rates (5xx, 4xx).
  - P95/P99 Response Latency.
  - Resource usage (K3s CPU/Memory per pod).
  - Database pool utilization and query performance.
- **Alerting**: Configure Grafana alerts for:
  - High error rates (>1% of requests).
  - Service down (Liveness/Readiness failure).
  - Database pool exhaustion.
- **Dashboarding**:
  - "Overview": Order throughput, system health.
  - "Bakery Ops": Orders pending, baking performance.
  - "System": Resource usage metrics.

## Coding Best Practices
- Add labels to metrics (e.g., `service`, `endpoint`, `status_code`) to allow granular filtering in PromQL.
- Ensure all services expose a `/metrics` endpoint compliant with Prometheus.
- Keep dashboard configurations under version control (exported JSON).

## Security Requirements
- Prometheus/Grafana interfaces must be restricted to internal network (access via VPN or Cloudflare Access only).
- Do not expose metric labels containing sensitive customer data.

## Testing Requirements
- Manual verification that metrics are appearing in Prometheus console post-deploy.

## When Claude Should Activate
Claude should activate this skill whenever writing FastAPI instrumentation, configuring Prometheus scraping, defining Grafana dashboards, or setting up operational alerts for Little Bakes.
