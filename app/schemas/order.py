
"""
============================================================
RB SmartOrder
Order Schemas
============================================================
"""

from pydantic import BaseModel, Field


class OrderItemRequest(BaseModel):
    item_id: int
    quantity: int = Field(gt=0)


class CreateOrderRequest(BaseModel):
    items: list[OrderItemRequest]


class OrderItemResponse(BaseModel):
    item_id: int
    name: str
    price: float
    quantity: int
    subtotal: float


class OrderResponse(BaseModel):
    success: bool
    order_id: str
    items: list[OrderItemResponse]
    total_amount: float
    status: str
    created_at: str

