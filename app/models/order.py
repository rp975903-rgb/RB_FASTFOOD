
"""
============================================================
RB SmartOrder
Order Model
============================================================
"""

from dataclasses import dataclass, field
from datetime import datetime


@dataclass
class OrderItem:
    item_id: int
    name: str
    price: float
    quantity: int

    @property
    def subtotal(self) -> float:
        return self.price * self.quantity


@dataclass
class Order:
    order_id: str
    items: list[OrderItem] = field(default_factory=list)
    total_amount: float = 0.0
    status: str = "pending"
    created_at: datetime = field(default_factory=datetime.now)

    def calculate_total(self) -> float:
        self.total_amount = sum(
            item.subtotal for item in self.items
        )
        return self.total_amount

