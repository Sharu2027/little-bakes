"""Expense API routes (admin only)."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.crud import (
    create_expense, list_expenses, create_audit_log,
)
from app.db.session import get_db
from app.api.deps import get_current_admin_user
from app.models.base import User
from app.schemas import ExpenseCreate, ExpenseOut


router = APIRouter(prefix="/expenses", tags=["expenses"])


@router.post("/", response_model=ExpenseOut, status_code=status.HTTP_201_CREATED)
async def create_expense_route(
    expense_in: ExpenseCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    expense = await create_expense(db, expense_in)
    await create_audit_log(
        db, actor=current_user.email, action="expense_created",
        entity_type="expense", entity_id=expense.id,
        details=f"category={expense_in.category} amount={expense_in.amount}",
    )
    return expense


@router.get("/", response_model=list[ExpenseOut])
async def list_expenses_route(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    expenses = await list_expenses(db, skip=skip, limit=limit)
    return expenses
