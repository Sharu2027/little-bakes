---
name: postgresql-database
description: Supabase PostgreSQL database design, SQLAlchemy models, and Alembic migrations for Little Bakes.
---

# PostgreSQL & Database Engineering Standards (Little Bakes)

## Purpose
Ensure robust, persistent, relational data modeling, query optimization, and schema version control for Little Bakes using Supabase PostgreSQL, SQLAlchemy ORM, and Alembic migrations.

## Technical Standards
- Engine: Supabase PostgreSQL (v15+).
- Driver & Dialect: postgresql+asyncpg for async execution in FastAPI.
- ORM: SQLAlchemy 2.0 declarative models with type annotations (Mapped, mapped_column).
- Migrations: Alembic for version-controlled, reproducible schema migrations.

## Implementation Guidelines
- Core Entities & Relationships:
  - users: ID, email, password_hash, role (customer, admin), full_name, phone, created_at.
  - categories: ID, name, slug, description, is_active.
  - products: ID, category_id, name, slug, description, base_price, unit (per piece, per kg), stock_quantity, is_available, image_url.
  - orders: ID, user_id, order_status (pending, confirmed, baking, out_for_delivery, completed, cancelled), total_amount, payment_status, delivery_address, delivery_date, notes, created_at.
  - order_items: ID, order_id, product_id, quantity, unit_price, custom_notes (e.g., cake writing).
- Keys & Constraints: Foreign keys with indexed columns, cascading behaviors where appropriate, unique constraints on emails, slugs, and order numbers.

## Coding Best Practices
- Never execute raw unparameterized SQL queries; always use SQLAlchemy ORM or parameterized text queries to eliminate SQL injection.
- Keep migrations deterministic: each Alembic revision must have valid upgrade() and downgrade() functions.
- Add database indices on high-cardinality search columns: user_id, order_status, slug, category_id.
- Use soft deletes (is_active or deleted_at) for products and categories to maintain referential integrity with historical orders.

## Security Requirements
- Enforce Row Level Security (RLS) policies where direct client access to Supabase occurs, or route all operations through the secure backend service role.
- Never commit database credentials, connection strings, or service tokens into Git; retrieve from environment variables (DATABASE_URL).
- Store encrypted customer PII and hashes; do not store plain passwords.

## Testing Requirements
- Test schema migrations against a local/test PostgreSQL instance.
- Validate rollback (downgrade) scripts to ensure non-destructive reversibility.

## When Claude Should Activate
Claude should activate this skill whenever writing database schemas, SQLAlchemy models, Alembic migration scripts, SQL queries, or indexing strategies for Little Bakes.
