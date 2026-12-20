"""Order API routes."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.crud import (
    create_order, get_order, list_orders, update_order_status, create_audit_log,
)
from app.db.session import get_db
from app.api.deps import get_current_user, get_current_admin_user
from app.models.base import User, Order
from app.schemas import (
    OrderCreate, OrderOut, OrderItemCreate, OrderStatusHistoryOut,
)


router = APIRouter(prefix="/orders", tags=["orders"])


@router.post("/", response_model=OrderOut, status_code=status.HTTP_201_CREATED)
async def create_order_route(
    order_in: OrderCreate,
    items: list[OrderItemCreate],
    total_amount: float,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Place a new order (authenticated customers only)."""
    order = await create_order(db, order_in, items, total_amount)
    return order


@router.get("/me", response_model=list[OrderOut])
async def list_my_orders(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """List orders for the current customer."""
    from app.crud import get_customer_by_user_id
    customer = await get_customer_by_user_id(db, current_user.id)
    if not customer:
        return []
    orders = await list_orders(db, skip=skip, limit=limit, customer_id=customer.id)
    return orders


@router.get("/{order_id}", response_model=OrderOut)
async def get_order_route(
    order_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    order = await get_order(db, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    # Customers can only view their own orders
    if current_user.role != "admin":
        from app.crud import get_customer_by_user_id
        customer = await get_customer_by_user_id(db, current_user.id)
        if not customer or order.customer_id != customer.id:
            raise HTTPException(status_code=403, detail="Not your order")
    return order


@router.get("/", response_model=list[OrderOut])
async def list_orders_route(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    status: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Admin: list all orders."""
    orders = await list_orders(db, skip=skip, limit=limit, status=status)
    return orders


@router.patch("/{order_id}/status", response_model=OrderOut)
async def update_order_status_route(
    order_id: int,
    new_status: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    """Admin: update order status."""
    order = await get_order(db, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order = await update_order_status(db, order, new_status, changed_by=current_user.email)
    await create_audit_log(
        db, actor=current_user.email, action="order_status_changed",
        entity_type="order", entity_id=order.id,
        details=f"status changed to {new_status}",
    )
    return order
