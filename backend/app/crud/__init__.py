"""Database CRUD operations for Little Bakes."""

from datetime import datetime
from typing import Optional, Sequence

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.base import (
    User, Category, Product, ProductImage,
    Customer, Order, OrderItem, Coupon,
    Expense, AuditLog,
)
from app.schemas import (
    CategoryCreate, ProductCreate, ProductUpdate,
    OrderCreate, CouponCreate, ExpenseCreate, OrderItemCreate,
)

# ============================================================================
# User CRUD
# ============================================================================
async def get_user_by_email(db: AsyncSession, email: str) -> Optional[User]:
    result = await db.execute(
        select(User).where(User.email == email)
    )
    return result.scalar_one_or_none()


async def get_customer_by_user_id(db: AsyncSession, user_id: int) -> Optional[Customer]:
    result = await db.execute(
        select(Customer).where(Customer.user_id == user_id)
    )
    return result.scalar_one_or_none()


async def create_customer(
    db: AsyncSession, user_id: int, full_name: str, mobile: str, email: Optional[str] = None
) -> Customer:
    customer = Customer(
        user_id=user_id, full_name=full_name, mobile=mobile, email=email
    )
    db.add(customer)
    await db.commit()
    await db.refresh(customer)
    return customer


async def create_user(
    db: AsyncSession, email: str, password_hash: str, role: str = "customer"
) -> User:
    user = User(email=email, password_hash=password_hash, role=role)
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user


# ============================================================================
# Category CRUD
# ============================================================================
async def create_category(db: AsyncSession, category_in: CategoryCreate) -> Category:
    category = Category(**category_in.model_dump())
    db.add(category)
    await db.commit()
    await db.refresh(category)
    return category


async def get_category(db: AsyncSession, category_id: int) -> Optional[Category]:
    result = await db.execute(select(Category).where(Category.id == category_id))
    return result.scalar_one_or_none()


async def list_categories(db: AsyncSession, skip: int = 0, limit: int = 100) -> Sequence[Category]:
    result = await db.execute(select(Category).offset(skip).limit(limit))
    return result.scalars().all()


async def update_category(
    db: AsyncSession, category: Category, category_in: CategoryCreate
) -> Category:
    for field, value in category_in.model_dump(exclude_unset=True).items():
        setattr(category, field, value)
    category.updated_at = datetime.utcnow()
    await db.commit()
    await db.refresh(category)
    return category


async def delete_category(db: AsyncSession, category: Category) -> None:
    await db.delete(category)
    await db.commit()


# ============================================================================
# Product CRUD
# ============================================================================
async def create_product(db: AsyncSession, product_in: ProductCreate) -> Product:
    product = Product(**product_in.model_dump(exclude={"images"}))
    db.add(product)
    await db.commit()
    await db.refresh(product)
    return product


async def get_product(db: AsyncSession, product_id: int) -> Optional[Product]:
    result = await db.execute(select(Product).where(Product.id == product_id))
    return result.scalar_one_or_none()


async def list_products(
    db: AsyncSession,
    skip: int = 0,
    limit: int = 100,
    category_id: Optional[int] = None,
    is_available: Optional[bool] = None,
) -> Sequence[Product]:
    query = select(Product)
    if category_id is not None:
        query = query.where(Product.category_id == category_id)
    if is_available is not None:
        query = query.where(Product.is_available == is_available)
    result = await db.execute(query.offset(skip).limit(limit))
    return result.scalars().all()


async def update_product(
    db: AsyncSession, product: Product, product_in: ProductUpdate
) -> Product:
    for field, value in product_in.model_dump(exclude_unset=True).items():
        setattr(product, field, value)
    product.updated_at = datetime.utcnow()
    await db.commit()
    await db.refresh(product)
    return product


async def delete_product(db: AsyncSession, product: Product) -> None:
    await db.delete(product)
    await db.commit()


# ============================================================================
# Order CRUD
# ============================================================================
async def create_order(
    db: AsyncSession, order_in: OrderCreate, items: list[OrderItemCreate], total_amount: float
) -> Order:
    order_number = f"LB{int(datetime.utcnow().timestamp())}"
    order = Order(
        order_number=order_number,
        customer_id=order_in.customer_id,
        total_amount=total_amount,
        delivery_address=order_in.delivery_address,
        delivery_date=order_in.delivery_date,
        delivery_time_slot=order_in.delivery_time_slot,
        notes=order_in.notes,
        payment_method=order_in.payment_method,
    )
    db.add(order)
    await db.flush()
    for item_in in items:
        item = OrderItem(
            order_id=order.id,
            product_id=item_in.product_id,
            product_name_snapshot=item_in.product_name_snapshot,
            unit_price_snapshot=item_in.unit_price_snapshot,
            quantity=item_in.quantity,
            total_price=item_in.total_price,
            custom_notes=item_in.custom_notes,
        )
        db.add(item)
    await db.commit()
    await db.refresh(order)
    return order


async def get_order(db: AsyncSession, order_id: int) -> Optional[Order]:
    result = await db.execute(select(Order).where(Order.id == order_id))
    return result.scalar_one_or_none()


async def list_orders(
    db: AsyncSession,
    skip: int = 0,
    limit: int = 100,
    customer_id: Optional[int] = None,
    status: Optional[str] = None,
) -> Sequence[Order]:
    query = select(Order)
    if customer_id is not None:
        query = query.where(Order.customer_id == customer_id)
    if status is not None:
        query = query.where(Order.status == status)
    result = await db.execute(query.offset(skip).limit(limit))
    return result.scalars().all()


async def update_order_status(
    db: AsyncSession, order: Order, new_status: str, changed_by: Optional[str] = None
) -> Order:
    order.status = new_status
    order.updated_at = datetime.utcnow()
    db.add(order)
    await db.commit()
    await db.refresh(order)
    return order


# ============================================================================
# Coupon CRUD
# ============================================================================
async def create_coupon(db: AsyncSession, coupon_in) -> Coupon:
    coupon = Coupon(**coupon_in.model_dump())
    db.add(coupon)
    await db.commit()
    await db.refresh(coupon)
    return coupon


async def get_coupon_by_code(db: AsyncSession, code: str) -> Optional[Coupon]:
    result = await db.execute(select(Coupon).where(Coupon.code == code))
    return result.scalar_one_or_none()


# ============================================================================
# Expense CRUD
# ============================================================================
async def create_expense(db: AsyncSession, expense_in) -> Expense:
    expense = Expense(**expense_in.model_dump())
    db.add(expense)
    await db.commit()
    await db.refresh(expense)
    return expense


async def list_expenses(
    db: AsyncSession, skip: int = 0, limit: int = 100
) -> Sequence[Expense]:
    result = await db.execute(select(Expense).offset(skip).limit(limit))
    return result.scalars().all()


# ============================================================================
# Audit Logs
# ============================================================================
async def create_audit_log(
    db: AsyncSession,
    actor: Optional[str],
    action: str,
    entity_type: Optional[str] = None,
    entity_id: Optional[int] = None,
    details: Optional[str] = None,
) -> AuditLog:
    log = AuditLog(
        actor=actor,
        action=action,
        entity_type=entity_type,
        entity_id=entity_id,
        details=details,
    )
    db.add(log)
    await db.commit()
    return log
