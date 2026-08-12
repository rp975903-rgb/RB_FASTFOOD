
"""
============================================================
RB SmartOrder
Order Service
============================================================
"""

from uuid import uuid4

from app.models.order import Order, OrderItem
from app.schemas.order import CreateOrderRequest
from app.core.menu import MENU_ITEMS


class OrderService:

    @staticmethod
    def create_order(order_request: CreateOrderRequest) -> Order:
        """
        Create a new order from menu items.
        """

        order_items = []

        for requested_item in order_request.items:

            # Find item in menu
            menu_item = next(
                (
                    item
                    for item in MENU_ITEMS
                    if item["id"] == requested_item.item_id
                ),
                None,
            )

            # Item does not exist
            if menu_item is None:
                raise ValueError(
                    f"Menu item with ID {requested_item.item_id} not found."
                )

            # Item unavailable
            if not menu_item["available"]:
                raise ValueError(
                    f"{menu_item['name']} is currently unavailable."
                )

            # Create order item
            order_item = OrderItem(
                item_id=menu_item["id"],
                name=menu_item["name"],
                price=menu_item["price"],
                quantity=requested_item.quantity,
            )

            order_items.append(order_item)

        # Generate order ID
        order_id = f"RB-{uuid4().hex[:8].upper()}"

        # Create order
        order = Order(
            order_id=order_id,
            items=order_items,
        )

        # Calculate total
        order.calculate_total()

        return order

