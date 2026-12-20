"""Little Bakes - Backend Application Entrypoint."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from app.api.v1 import auth, products, orders, cart, customers, expenses, coupons, analytics
from app.core.config import settings
from app.db.session import Base, engine

# Import all models so Base.metadata is populated
from app import models  # noqa: F401

# Create tables on startup (production will use Alembic migrations)
@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

app = FastAPI(
    title="Little Bakes API",
    description="Self-hosted bakery e-commerce and business management platform.",
    version="1.0.0",
)

# CORS - restrict origins in production via environment variable
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Trusted hosts - restrict to known hosts in production
app.add_middleware(TrustedHostMiddleware, allowed_hosts=settings.allowed_hosts)

# Include API routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Auth"])
app.include_router(products.router, prefix="/api/v1/products", tags=["Products"])
app.include_router(orders.router, prefix="/api/v1/orders", tags=["Orders"])
app.include_router(cart.router, prefix="/api/v1/cart", tags=["Cart"])
app.include_router(customers.router, prefix="/api/v1/customers", tags=["Customers"])
app.include_router(expenses.router, prefix="/api/v1/expenses", tags=["Expenses"])
app.include_router(coupons.router, prefix="/api/v1/coupons", tags=["Coupons"])
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["Analytics"])


@app.get("/health")
async def health_check():
    return {"status": "ok"}
