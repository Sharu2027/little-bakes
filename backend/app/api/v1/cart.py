"""Shopping cart API routes (session/in-memory cart stub).

In production this cart is backed by Redis or the customer's session.
For Phase 2 it validates product availability and returns cart totals.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db.session import get_db
from app.api.deps import get_current_user
from app.models.base import User, Product


router = APIRouter(prefix="/cart", tags=["cart"])


@router.get("/")
async def get_cart():
    """Get current cart (client-side cart in Phase 2)."""
    return {"items": [], "total": 0}


@router.post("/validate")
async def validate_cart(
    product_ids: list[int],
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Validate that cart products exist and are available."""
    if not product_ids:
        return {"items": [], "total": 0, "valid": True}

    result = await db.execute(select(Product).where(Product.id.in_(product_ids)))
    products = result.scalars().all()

    valid_ids = {p.id for p in products if p.is_available and p.stock_quantity > 0}
    invalid = [pid for pid in product_ids if pid not in valid_ids]

    if invalid:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Products unavailable: {invalid}",
        )

    total = sum(float(p.base_price) for p in products if p.id in valid_ids)
    return {
        "items": [{"product_id": p.id, "name": p.name, "price": float(p.base_price)} for p in products if p.id in valid_ids],
        "total": total,
        "valid": True,
    }
