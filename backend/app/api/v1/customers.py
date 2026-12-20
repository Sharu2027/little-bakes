"""Customer API routes."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.crud import (
    get_customer_by_user_id, create_customer, create_audit_log,
)
from app.db.session import get_db
from app.api.deps import get_current_user, get_current_admin_user
from app.models.base import User, Customer


router = APIRouter(prefix="/customers", tags=["customers"])


@router.get("/me")
async def get_my_profile(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    customer = await get_customer_by_user_id(db, current_user.id)
    if not customer:
        raise HTTPException(status_code=404, detail="Customer profile not found")
    return {
        "id": customer.id,
        "full_name": customer.full_name,
        "mobile": customer.mobile,
        "email": customer.email,
        "user_email": current_user.email,
        "role": current_user.role,
        "created_at": customer.created_at,
    }


@router.post("/me", status_code=status.HTTP_201_CREATED)
async def create_my_profile(
    full_name: str,
    mobile: str,
    email: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    existing = await get_customer_by_user_id(db, current_user.id)
    if existing:
        raise HTTPException(status_code=409, detail="Customer profile already exists")
    customer = await create_customer(
        db, user_id=current_user.id, full_name=full_name,
        mobile=mobile, email=email,
    )
    return {
        "id": customer.id,
        "full_name": customer.full_name,
        "mobile": customer.mobile,
        "email": customer.email,
    }


@router.get("/", response_model=list[dict])
async def list_customers(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Admin: list all customers."""
    result = await db.execute(
        select(Customer).offset(skip).limit(limit)
    )
    customers = result.scalars().all()
    return [
        {
            "id": c.id,
            "full_name": c.full_name,
            "mobile": c.mobile,
            "email": c.email,
            "created_at": c.created_at,
        }
        for c in customers
    ]
