"""Business analytics API routes (admin only)."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from datetime import datetime, timedelta

from app.db.session import get_db
from app.api.deps import get_current_admin_user
from app.models.base import User, Order, Expense, Product, OrderItem


router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/summary")
async def analytics_summary(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    now = datetime.utcnow()
    today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)

    # Total orders
    total_orders = await db.scalar(select(func.count(Order.id))) or 0

    # Today's orders
    today_orders = await db.scalar(
        select(func.count(Order.id)).where(Order.created_at >= today_start)
    ) or 0

    # Orders by status
    pending_orders = await db.scalar(
        select(func.count(Order.id)).where(Order.status == "pending")
    ) or 0
    completed_orders = await db.scalar(
        select(func.count(Order.id)).where(Order.status == "completed")
    ) or 0

    # Revenue
    today_revenue = await db.scalar(
        select(func.coalesce(func.sum(Order.total_amount), 0)).where(
            Order.created_at >= today_start
        )
    ) or 0
    monthly_revenue = await db.scalar(
        select(func.coalesce(func.sum(Order.total_amount), 0)).where(
            Order.created_at >= month_start
        )
    ) or 0
    total_revenue = await db.scalar(
        select(func.coalesce(func.sum(Order.total_amount), 0))
    ) or 0

    # Total customers
    total_customers = await db.scalar(
        select(func.count(Order.customer_id.distinct()))
    ) or 0

    # Best selling products
    best_selling = await db.execute(
        select(
            OrderItem.product_id,
            OrderItem.product_name_snapshot,
            func.sum(OrderItem.quantity).label("total_qty"),
        ).group_by(OrderItem.product_id, OrderItem.product_name_snapshot)
        .order_by(func.sum(OrderItem.quantity).desc())
        .limit(5)
    )
    best_selling_products = [
        {
            "product_id": row.product_id,
            "name": row.product_name_snapshot,
            "total_quantity_sold": int(row.total_qty),
        }
        for row in best_selling
    ]

    return {
        "total_orders": total_orders,
        "today_orders": today_orders,
        "pending_orders": pending_orders,
        "completed_orders": completed_orders,
        "today_revenue": today_revenue,
        "monthly_revenue": monthly_revenue,
        "total_revenue": total_revenue,
        "total_customers": total_customers,
        "best_selling_products": best_selling_products,
    }


@router.get("/expenses-summary")
async def expenses_summary(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    now = datetime.utcnow()
    month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)

    total_expenses = await db.scalar(
        select(func.coalesce(func.sum(Expense.amount), 0))
    ) or 0
    monthly_expenses = await db.scalar(
        select(func.coalesce(func.sum(Expense.amount), 0)).where(
            Expense.date >= month_start
        )
    ) or 0

    return {
        "total_expenses": total_expenses,
        "monthly_expenses": monthly_expenses,
    }
