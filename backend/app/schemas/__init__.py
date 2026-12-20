"""Pydantic schemas for request/response validation."""

from datetime import datetime
from typing import Optional
from decimal import Decimal
from pydantic import BaseModel, EmailStr, Field


# --- Users / Auth ---
class UserBase(BaseModel):
    email: EmailStr


class UserCreate(UserBase):
    password: str = Field(..., min_length=8)


class UserOut(UserBase):
    id: int
    role: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    email: Optional[str] = None


# --- Categories ---
class CategoryBase(BaseModel):
    name: str
    slug: str
    description: Optional[str] = None
    is_active: bool = True


class CategoryCreate(CategoryBase):
    pass


class CategoryOut(CategoryBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Products ---
class ProductImageBase(BaseModel):
    image_url: str
    alt_text: Optional[str] = None
    is_primary: bool = False


class ProductImageOut(ProductImageBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    category_id: int
    name: str
    slug: str
    description: Optional[str] = None
    base_price: Decimal
    discount_price: Optional[Decimal] = None
    stock_quantity: int = 0
    is_available: bool = True
    is_eggless: bool = False
    preparation_time_minutes: int = 30


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    category_id: Optional[int] = None
    name: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    base_price: Optional[Decimal] = None
    discount_price: Optional[Decimal] = None
    stock_quantity: Optional[int] = None
    is_available: Optional[bool] = None
    is_eggless: Optional[bool] = None
    preparation_time_minutes: Optional[int] = None


class ProductOut(ProductBase):
    id: int
    images: list[ProductImageOut] = []
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# --- Customers ---
class CustomerBase(BaseModel):
    full_name: str
    mobile: str
    email: Optional[EmailStr] = None


class CustomerCreate(CustomerBase):
    password: str = Field(..., min_length=8)


class CustomerOut(CustomerBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Orders ---
class OrderItemBase(BaseModel):
    product_id: int
    product_name_snapshot: str
    unit_price_snapshot: Decimal
    quantity: int
    total_price: Decimal
    custom_notes: Optional[str] = None


class OrderItemOut(OrderItemBase):
    id: int

    class Config:
        from_attributes = True


class OrderBase(BaseModel):
    customer_id: int
    delivery_address: str
    delivery_date: Optional[datetime] = None
    delivery_time_slot: Optional[str] = None
    notes: Optional[str] = None
    payment_method: str = "cash_on_delivery"


class OrderCreate(OrderBase):
    pass


class OrderOut(OrderBase):
    id: int
    order_number: str
    status: str
    total_amount: Decimal
    created_at: datetime
    items: list[OrderItemOut] = []

    class Config:
        from_attributes = True


# --- Orders History ---
class OrderStatusHistoryOut(BaseModel):
    id: int
    status: str
    changed_at: datetime
    changed_by: Optional[str] = None

    class Config:
        from_attributes = True


# --- Addresses ---
class CustomerAddressBase(BaseModel):
    address_line: str
    locality: str
    city: str = "Hyderabad"
    state: str = "Telangana"
    pincode: str
    is_default: bool = False


class CustomerAddressOut(CustomerAddressBase):
    id: int

    class Config:
        from_attributes = True


# --- Coupons ---
class CouponBase(BaseModel):
    code: str
    discount_type: str = "percentage"
    discount_value: Decimal
    min_order_amount: Optional[Decimal] = None
    max_discount: Optional[Decimal] = None
    is_active: bool = True
    expires_at: Optional[datetime] = None


class CouponCreate(CouponBase):
    pass


class CouponOut(CouponBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Expenses ---
class ExpenseBase(BaseModel):
    category: str
    description: Optional[str] = None
    amount: Decimal
    date: Optional[datetime] = None


class ExpenseCreate(ExpenseBase):
    pass


class ExpenseOut(ExpenseBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Order Items ---
class OrderItemCreate(BaseModel):
    product_id: int
    product_name_snapshot: str
    unit_price_snapshot: Decimal
    quantity: int
    total_price: Decimal
    custom_notes: Optional[str] = None


# --- Analytics ---
class AnalyticsSummary(BaseModel):
    total_orders: int
    today_orders: int
    pending_orders: int
    completed_orders: int
    today_revenue: Decimal
    monthly_revenue: Decimal
    total_revenue: Decimal
    total_customers: int
    best_selling_products: list[dict]
