"""Product API routes."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.crud import (
    create_product, get_product, list_products, update_product, delete_product,
    create_category, get_category, list_categories, update_category, delete_category,
)
from app.db.session import get_db
from app.api.deps import get_current_admin_user
from app.models.base import User
from app.schemas import (
    ProductCreate, ProductUpdate, ProductOut,
    CategoryCreate, CategoryOut,
)


router = APIRouter(prefix="/products", tags=["products"])


# ---------------- Products (public read, admin write) ----------------

@router.get("/", response_model=list[ProductOut])
async def list_products_route(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    category_id: Optional[int] = Query(None),
    is_available: Optional[bool] = Query(None),
    db: AsyncSession = Depends(get_db),
):
    products = await list_products(db, skip=skip, limit=limit,
                                   category_id=category_id, is_available=is_available)
    return products


@router.get("/{product_id}", response_model=ProductOut)
async def get_product_route(
    product_id: int,
    db: AsyncSession = Depends(get_db),
):
    product = await get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.post("/", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
async def create_product_route(
    product_in: ProductCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    product = await create_product(db, product_in)
    return product


@router.put("/{product_id}", response_model=ProductOut)
async def update_product_route(
    product_id: int,
    product_in: ProductUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    product = await get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    product = await update_product(db, product, product_in)
    return product


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product_route(
    product_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    product = await get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    await delete_product(db, product)


# ---------------- Categories ----------------

@router.get("/categories", response_model=list[CategoryOut])
async def list_categories_route(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
):
    categories = await list_categories(db, skip=skip, limit=limit)
    return categories


@router.post("/categories", response_model=CategoryOut, status_code=status.HTTP_201_CREATED)
async def create_category_route(
    category_in: CategoryCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    category = await create_category(db, category_in)
    return category


@router.put("/categories/{category_id}", response_model=CategoryOut)
async def update_category_route(
    category_id: int,
    category_in: CategoryCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    category = await get_category(db, category_id)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    category = await update_category(db, category, category_in)
    return category


@router.delete("/categories/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_category_route(
    category_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user),
):
    category = await get_category(db, category_id)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    await delete_category(db, category)
