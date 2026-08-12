
# ============================================================
# RB SMARTORDER - ORDERS API
# Real Bombay Fastfood
# ============================================================

import json

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.order_db import OrderDB
from app.schemas.order import CreateOrderRequest, OrderResponse
from app.services.order_service import OrderService


# ============================================================
# ROUTER
# ============================================================

router = APIRouter(
    prefix="/api/orders",
    tags=["Orders"],
)


# ============================================================
# CREATE ORDER
# ============================================================

@router.post("/", response_model=OrderResponse)
def create_order(
    order_request: CreateOrderRequest,
    db: Session = Depends(get_db),
):
    try:

        # ----------------------------------------------------
        # CREATE ORDER USING ORDER SERVICE
        # ----------------------------------------------------

        order = OrderService.create_order(order_request)

        # ----------------------------------------------------
        # PREPARE ITEMS FOR DATABASE
        # ----------------------------------------------------

        items_data = [
            {
                "item_id": item.item_id,
                "name": item.name,
                "price": item.price,
                "quantity": item.quantity,
                "subtotal": item.subtotal,
            }
            for item in order.items
        ]

        # ----------------------------------------------------
        # CREATE DATABASE ORDER
        # ----------------------------------------------------

        db_order = OrderDB(
            order_id=order.order_id,
            items=json.dumps(items_data),
            total_amount=order.total_amount,
            status=order.status,
            created_at=order.created_at,
        )

        # ----------------------------------------------------
        # SAVE ORDER
        # ----------------------------------------------------

        db.add(db_order)
        db.commit()
        db.refresh(db_order)

        # ----------------------------------------------------
        # RESPONSE
        # ----------------------------------------------------

        return {
            "success": True,
            "order_id": db_order.order_id,
            "items": items_data,
            "total_amount": db_order.total_amount,
            "status": db_order.status,
            "created_at": db_order.created_at.isoformat(),
        }

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error),
        )

    except Exception as error:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Order creation failed: {str(error)}",
        )


# ============================================================
# GET ALL ORDERS
# ============================================================

@router.get("/")
def get_all_orders(
    db: Session = Depends(get_db),
):
    try:

        orders = (
            db.query(OrderDB)
            .order_by(OrderDB.created_at.desc())
            .all()
        )

        result = []

        for order in orders:

            result.append(
                {
                    "order_id": order.order_id,
                    "items": json.loads(order.items),
                    "total_amount": order.total_amount,
                    "status": order.status,
                    "created_at": order.created_at.isoformat(),
                }
            )

        return {
            "success": True,
            "count": len(result),
            "orders": result,
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch orders: {str(error)}",
        )


# ============================================================
# GET SINGLE ORDER
# ============================================================

@router.get("/{order_id}")
def get_order(
    order_id: str,
    db: Session = Depends(get_db),
):
    order = (
        db.query(OrderDB)
        .filter(OrderDB.order_id == order_id)
        .first()
    )

    if not order:

        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    return {
        "success": True,
        "order": {
            "order_id": order.order_id,
            "items": json.loads(order.items),
            "total_amount": order.total_amount,
            "status": order.status,
            "created_at": order.created_at.isoformat(),
        },
    }


# ============================================================
# UPDATE ORDER STATUS
# ============================================================

@router.patch("/{order_id}/status")
def update_order_status(
    order_id: str,
    status: str,
    db: Session = Depends(get_db),
):
    order = (
        db.query(OrderDB)
        .filter(OrderDB.order_id == order_id)
        .first()
    )

    if not order:

        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    # --------------------------------------------------------
    # ALLOWED STATUSES
    # --------------------------------------------------------

    allowed_statuses = {
        "pending",
        "confirmed",
        "preparing",
        "ready",
        "completed",
        "cancelled",
    }

    if status not in allowed_statuses:

        raise HTTPException(
            status_code=400,
            detail=(
                "Invalid status. Allowed: "
                + ", ".join(sorted(allowed_statuses))
            ),
        )

    # --------------------------------------------------------
    # UPDATE
    # --------------------------------------------------------

    order.status = status

    db.commit()
    db.refresh(order)

    return {
        "success": True,
        "message": "Order status updated successfully",
        "order_id": order.order_id,
        "status": order.status,
    }


# ============================================================
# TRACK ORDER
# ============================================================

@router.get("/{order_id}/track")
def track_order(
    order_id: str,
    db: Session = Depends(get_db),
):
    order = (
        db.query(OrderDB)
        .filter(OrderDB.order_id == order_id)
        .first()
    )

    if not order:

        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    # --------------------------------------------------------
    # STATUS MESSAGES
    # --------------------------------------------------------

    status_messages = {
        "pending": "Order received and waiting for confirmation.",
        "confirmed": "Order confirmed by restaurant.",
        "preparing": "Your food is being prepared.",
        "ready": "Your order is ready for pickup.",
        "completed": "Order completed. Thank you!",
        "cancelled": "Order has been cancelled.",
    }

    return {
        "success": True,
        "order_id": order.order_id,
        "status": order.status,
        "message": status_messages.get(
            order.status,
            "Unknown order status.",
        ),
        "total_amount": order.total_amount,
        "created_at": order.created_at.isoformat(),
    }

