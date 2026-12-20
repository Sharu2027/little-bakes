# Little Bakes - Self-Hosted Bakery E-commerce Platform

A complete, production-grade self-hosted bakery e-commerce and business management application built with modern open-source technologies.

## 📋 Overview

**Little Bakes** is a full-stack application for managing a local bakery business, including:
- Customer-facing website with product catalog and checkout
- Admin dashboard for product, order, customer, and expense management
- Inventory tracking and coupon management
- Business analytics and expense reporting
- Self-hosted deployment on Ubuntu Server 24.04 with K3s, Docker, and Traefik

## 🎯 Business Context

- **Location**: Hyderabad, India
- **Currency**: Indian Rupee (INR)
- **Target**: Small to medium bakery operations
- **Deployment**: Self-hosted on personal Ubuntu Server 24.04 hardware

## ⚠️ Security & Compliance

This application enforces strict security requirements:

- **No cloud providers** except Cloudflare Tunnel for public connectivity
- **No managed services**: All databases, Kubernetes, etc. self-hosted
- **No hardcoded credentials**: All secrets via Kubernetes Secrets + environment variables
- **PostgreSQL never exposed publicly**: Internal to K3s cluster only
- **Argon2id password hashing**: For all user authentication
- **JWT-based authentication**: Access and refresh tokens
- **Role-Based Access Control**: Admin and Customer roles
- **CORS restrictions**: Configurable origins only
- **Rate limiting**: Via slowapi middleware
- **Server-side price validation**: Prevent price tampering
- **Audit logging**: All admin actions logged

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Cloudflare Tunnel                        │
│  HTTPS → Cloudflare Global Network → cloudflared → Traefik │
└─────────────────────────────────────────────────────────────┘
                             ▲
                             │
┌─────────────────────────────────────────────────────────────┐
│                    K3s Kubernetes Cluster                     │
│  ┌─────────────┐  ┌─────────────────────┐  ┌────────────┐ │
│  │  Traefik     │  │  cloudflared        │  │  Monitoring│ │
│  │  Ingress     │  │  (Tunnel)           │  │  (Prom+Graf)│ │
│  └──────┬───────┘  └───────┬─────────────┘  └──────┬───────┘ │
         │                      │                    │             │
         │                      │                    │             │
   ┌─────┼─────────────────────┼─────────────────────┼───────────┼──┐
   │     │                       │                     │             │  │
   │   ┌─────────┐           ┌─────────┐           ┌─────────┐   │  │
   │   │  Frontend│           │  Backend  │           │  PostgreSQL│ │
   │   │  (nginx) │           │  (FastAPI)│           │  (PVC)     │ │
   │   └─────────┘           └─────────┘           └─────────┘   │  │
   │        │                 │         │                   │       │  │
   │        │                 │         │                   │       │  │
   │        ▼                 ▼         ▼                   ▼       │  │
   │    Static files      CRUD API   Auth, Orders   Persistent││
   │    (React+TS)        (REST)    (JWT+Argon2id) DB         ││
   └───────────────────────────────────────────────────────────────┘
```

## 📦 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18+, TypeScript, Vite, Tailwind CSS, React Router |
| **Backend** | FastAPI, Python 3.11, SQLAlchemy 2.0 (async), Alembic migrations |
| **Database** | PostgreSQL 16, inside K3s with PersistentVolumeClaims |
| **Containerization** | Docker multi-stage builds, Docker Compose for local dev |
| **Orchestration** | K3s (lightweight K8s), containerd |
| **Ingress** | Traefik IngressRoute with TLS via cert-resolver |
| **Tunnel** | Cloudflare Tunnel (`cloudflared`) — sole public networking |
| **Monitoring** | Prometheus + Grafana |
| **CI/CD** | GitHub Actions, GitHub Container Registry |
| **Auth** | Argon2id password hashing, JWT access/refresh tokens |
| **Validation** | Pydantic v2, server-side price validation, rate limiting |

## 📁 Project Structure

```
little-bakes-1/
├── .github/                    # CI/CD pipelines
│   └── workflows/
│       └── ci-cd.yml
├── backend/                    # FastAPI backend
│   ├── app/                    # Application source code
│   │   ├── api/                # API routes (/api/v1/*)
│   │   ├── core/               # Config, security, dependencies
│   │   ├── db/                 # Database session & models
│   │   ├── models/             # SQLAlchemy models (13 tables)
│   │   ├── schemas/            # Pydantic schemas
│   │   ├── crud/               # CRUD operations
│   │   └── main.py             # App entrypoint
│   ├── alembic/                # Database migrations
│   ├── Dockerfile              # Multi-stage Docker build
│   ├── requirements.txt        # Python dependencies
│   └── .env                    # Environment variables
├── frontend/                   # React frontend
│   ├── src/                    # Source files
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable components
│   │   ├── App.tsx             # Routing + PrivateRoute
│   │   ├── main.tsx            # Entry point
│   │   └── index.css           # Tailwind + CSS variables
│   ├── Dockerfile              # Multi-stage nginx build
│   ├── nginx.conf            # SPA proxy + /api/ proxy
│   └── tailwind.config.js      # Bakery brand colors
├── k3s-manifests.yaml          # K3s deployment manifests
├── k3s-cloudflared.yaml        # Cloudflare Tunnel config
├── k3s-monitoring.yaml         # Prometheus + Grafana
├── docker-compose.yml          # Local dev composition
├── requirements.txt            # Root dependencies (if any)
└── README.md                   # This file
```

## 🚀 Quick Start - Local Development

### Prerequisites

- Docker and Docker Compose
- Python 3.11+
- Node.js 20+ with npm

### Steps

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd little-bakes-1
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

3. **Start with Docker Compose**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

5. **Run migrations (if needed)**
   ```bash
   cd backend
   alembic upgrade head
   ```

### Development Workflows

- **Frontend**: `cd frontend && npm run dev` — Vite dev server at http://localhost:5173
- **Backend**: `cd backend && uvicorn app.main:app --reload` — FastAPI at http://localhost:8000
- **Tests**: `cd backend && python -m pytest` and `cd frontend && npm test`

## 🐳 Docker & K3s Deployment

### Docker Compose (Local Dev)

See `docker-compose.yml` for full configuration. Services:
- **db**: PostgreSQL 16 Alpine with healthcheck
- **backend**: FastAPI app with alembic upgrade head on startup
- **frontend**: React app served by nginx

### K3s Production Deployment

1. **Install K3s** on Ubuntu Server 24.04:
   ```bash
   curl -sfL https://get.k3s.io | sh -
   ```

2. **Apply manifests**:
   ```bash
   kubectl apply -f k3s-manifests.yaml
   ```

3. **Configure Cloudflare Tunnel**:
   ```bash
   # Apply cloudflared manifest
   kubectl apply -f k3s-cloudflared.yaml
   # Follow cloudflared tunnel login flow
   ```

4. **Apply monitoring**:
   ```bash
   kubectl apply -f k3s-monitoring.yaml
   ```

5. **Access via Cloudflare Tunnel**:
   - Frontend: https://<your-subdomain>.cloudflareares.net
   - Backend API: https://<your-subdomain>.cloudflareares.net/api/v1/...

### K3s Resource Requirements (Limited RAM/CPU Optimized)

| Component | Memory Limit | CPU Request/Cost |
|-----------|-------------|------------------|
| PostgreSQL | 256Mi | 100m/250m |
| Backend | 256Mi | 100m/500m |
| Frontend | 128Mi | 100m/250m |
| Traefik | 64Mi | 50m/100m |
| Prometheus | 512Mi | 100m/500m |
| Grafana | 256Mi | 100m/250m |
| Cloudflared | 128Mi | 100m/250m |

## 🔐 Authentication & Authorization

### User Roles

- **Customer**: Can browse products, view own orders, manage profile
- **Admin**: Full CRUD access to all resources, analytics, expenses, coupons, user management

### Authentication Flow

1. **Register**: POST /api/v1/auth/register — Argon2id hash creation
2. **Login**: POST /api/v1/auth/login — JWT token issuance
3. **Access**: Include `Authorization: Bearer <token>` header
4. **Refresh**: Use refresh token to get new access token

### JWT Details

- **Algorithm**: HS256
- **Access Token**: 30 minutes expiry
- **Refresh Token**: Longer expiry, stored securely
- **Claims**: `sub`, `role`, `iat`, `exp`

### Protected Routes

- `get_current_user`: Resolves JWT to User model
- `get_current_admin_user`: Additional role check for admin routes

## 📡 API Reference

All endpoints under `/api/v1/*`:

### Auth
- `POST /api/v1/auth/register` — Register new user
- `POST /api/v1/auth/login` — Login, receive JWT

### Products
- `GET /api/v1/products/` — List products (with filters)
- `GET /api/v1/products/{id}` — Get product detail
- `POST /api/v1/products/` — Create product (admin)
- `PUT /api/v1/products/{id}` — Update product (admin)
- `DELETE /api/v1/products/{id}` — Delete product (admin)
- `GET /api/v1/categories/` — List categories

### Orders
- `POST /api/v1/orders/` — Create order
- `GET /api/v1/orders/me` — Customer's orders
- `GET /api/v1/orders/{id}` — Get order (ownership check)
- `GET /api/v1/orders/` — Admin: list all orders
- `PATCH /api/v1/orders/{id}/status` — Admin: update status + audit log

### Customers
- `GET /api/v1/customers/me` — Customer profile
- `POST /api/v1/customers/me` — Create customer profile
- `GET /api/v1/customers/` — Admin: list all customers

### Expenses
- `POST /api/v1/expenses/` — Log expense (admin + audit)
- `GET /api/v1/expenses/` — Admin: list all expenses

### Coupons
- `POST /api/v1/coupons/` — Create coupon (admin + unique code check + audit)
- `GET /api/v1/coupons/validate/{code}` — Validate coupon (authenticated)

### Cart
- `GET /api/v1/cart/` — Get cart (empty stub)
- `POST /api/v1/cart/validate` — Validate cart items

### Analytics
- `GET /api/v1/analytics/summary` — Order summary, revenue, stats
- `GET /api/v1/analytics/expenses-summary` — Expense totals

## 📊 Monitoring & Observability

### Prometheus Metrics

Key metrics exposed by FastAPI via `prometheus-fastapi-instrumentator`:

- `little_bakes_requests_total` — Total request count (method, endpoint, status)
- `little_bakes_request_duration_seconds` — Request latency (p50, p95, p99)
- `little_bakes_requests_in_progress` — Requests currently being processed
- `little_bakes_errors_total` — Error count (5xx, 4xx)
- Database pool utilization metrics
- Custom application metrics (orders, revenue, expenses)

### Grafana Dashboards

Pre-configured dashboard: "Little Bakes - Order Overview" showing:
- Total orders (stat)
- Revenue by status (stat)
- Orders by status distribution (graph)

Access Grafana at: http://localhost:3000 (or via Cloudflare Tunnel)
- **Default login**: `admin` / `admin` (change default password)
- Anonymous access enabled for Viewer role

### Alert Rules

Configured alerts in Grafana:
- High error rate (>1% of requests)
- Service down (liveness/readiness probe failure)
- Database pool exhaustion

## 🔄 CI/CD Pipeline

GitHub Actions workflow (`.github/workflows/ci-cd.yml`):

1. **Build & Push**: Build Docker images for backend and frontend, push to GHCR
2. **Deploy**: 
   - Update K3s deployments with new image tags
   - Apply K3s manifests (including cloudflared, monitoring)
   - Rolling restart of pods

### Required Secrets in GitHub Repository

- `GHCR_TOKEN`: GitHub Container Registry authentication
- `K3S_KUBECONFIG`: K3s cluster kubeconfig
- `CLOUDFLARED_TUNNEL_TOKEN`: Cloudflare Tunnel authentication token

## 📖 Comprehensive Documentation

- [README.md](README.md) — This overview
- [ARCHITECTURE.md] — System architecture details
- [LOCAL_SETUP.md] — Local development guide
- [DATABASE.md] — Database schema and migration guide
- [API.md] — Full API reference
- [DOCKER.md] — Docker and K3s deployment guide
- [KUBERNETES.md] — K8s/K3s resources reference
- [CI_CD.md] — CI/CD pipeline details
- [CLOUD_DEPLOYMENT.md] — Cloudflare Tunnel setup
- [TROUBLESHOOTING.md] — Common issues and fixes
- [BACKUP_AND_RECOVERY.md] — Backup procedures

## 🧪 Testing

### Backend Tests (pytest)

```bash
cd backend
python -m pytest
```

Tests cover:
- Auth routes (register, login)
- Product CRUD operations
- Order creation and validation
- Customer management
- Expense tracking
- Coupon validation
- Analytics endpoints

### Frontend Tests (vitest + playwright)

```bash
cd frontend
npm test
```

### Test Coverage Goals

- **Backend**: 80%+ line coverage
- **Frontend**: Critical paths (auth, product browse, cart, checkout)
- **E2E**: Full user flows with playwright

## 🆘 Troubleshooting

Common issues and solutions:

1. **Pods crashing**: Check `kubectl logs <pod> -n little-bakes`
2. **Tunnel not connecting**: `cloudflared tunnel --url http://localhost:8000`
3. **Database connection failures**: Verify PVC is bound, PostgreSQL is running
4. **CORS errors**: Check `CORS_ORIGINS` in `.env` and K3s ConfigMap
5. **Authentication failures**: Verify JWT secret, Argon2id hash format
6. **Prometheus not scraping**: Check pod annotations and service endpoints

## 💾 Backup & Recovery

### Database Backup

```bash
# Using kubectl pg_dump (if pg_available) or pgbackrest
kubectl exec -n little-bakes deployment/postgres -- pg_dump -U littlebakes_user littlebakes_db > backup_$(date +%Y%m%d).sql
```

### Configuration Backup

```bash
# Export all manifests
kubectl get all -n little-bakes -o yaml > k3s-backup-$(date +%Y%m%d).yaml
# Export all namespaces
kubectl get namespace -o yaml > namespaces-backup-$(date +%Y%m%d).yaml
```

### Restoration

1. Restore PostgreSQL dump: `psql -U littlebakes_user littlebakes_db < backup.sql`
2. Reapply K3s manifests: `kubectl apply -f k3s-backup-*.yaml`
3. Restart deployments: `kubectl rollout restart deployment/<name> -n little-bakes`

## 📦 Versioning

- **Application**: 1.0.0
- **API Version**: v1 (all endpoints under /api/v1/)
- **Database Schema**: Managed via Alembic migrations
- **K3s**: Latest stable on Ubuntu 24.04 LTS
- **Cloudflare Tunnel**: Latest `cloudflared` version

## 🙏 Acknowledgments

- Cloudflare for Tunnel technology (sole permitted external connectivity)
- FastAPI team for the excellent API framework
- React and TypeScript communities
- K3s (SUSE Labs) for lightweight K8s
- Prometheus and Grafana for monitoring
- All open-source contributors

---

**Little Bakes** — Self-hosted bakery management, built with ❤️ for local businesses.