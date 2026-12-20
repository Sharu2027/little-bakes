"""Coupon API routes (admin write, public read/validate)."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.crud import (
    create_coupon, get_coupon_by_code, create_audit_log,
)
from app.db.session import get_db
from app.api.deps import get_current_user, get_current_admin_user
from app.models.base import User
from app.schemas import CouponCreate, CouponOut


router = APIRouter(prefix="/coupons", tags=["coupons"])


@router.post("/", response_model=CouponOut, status_code=status.HTTP_201_CREATED)
async def create_coupon_route(
    coupon_in: CouponCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    existing = await get_coupon_by_code(db, coupon_in.code)
    if existing:
        raise HTTPException(status_code=409, detail="Coupon code already exists")
    coupon = await create_coupon(db, coupon_in)
    await create_audit_log(
        db, actor=current_user.email, action="coupon_created",
        entity_type="coupon", entity_id=coupon.id,
        details=f"code={coupon_in.code}",
    )
    return coupon


@router.get("/validate/{code}")
async def validate_coupon(
    code: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Public: validate a coupon code (authenticated customers)."""
    coupon = await get_coupon_by_code(db, code)
    if not coupon or not coupon.is_active:
        raise HTTPException(status_code=404, detail="Coupon not found or inactive")
    from datetime import datetime
    if coupon.expires_at and coupon.expires_at < datetime.utcnow():
        raise HTTPException(status_code=400, detail="Coupon expired")
    return {
        "code": coupon.code,
        "discount_type": coupon.discount_type,
        "discount_value": coupon.discount_value,
        "min_order_amount": coupon.min_order_amount,
        "max_discount": coupon.max_discount,
    }
