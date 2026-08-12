"""
============================================================
RB SmartOrder
Menu API
============================================================
"""

from fastapi import APIRouter, HTTPException

from app.core.menu import MENU_ITEMS
from app.schemas.menu import (
    MenuResponse,
    SingleMenuResponse,
)

router = APIRouter(
    prefix="/api/menu",
    tags=["Menu"],
)


@router.get("/")
def get_menu():
    """
    Get all available menu items.
    """
    available_items = [
        item
        for item in MENU_ITEMS
        if item["available"] is True
    ]

    return {
        "success": True,
        "count": len(available_items),
        "items": available_items,
    }


@router.get("/{item_id}")
def get_menu_item(item_id: int):
    """
    Get a single menu item by ID.
    """

    for item in MENU_ITEMS:
        if item["id"] == item_id:

            if not item["available"]:
                raise HTTPException(
                    status_code=404,
                    detail="Menu item is currently unavailable.",
                )

            return {
                "success": True,
                "item": item,
            }

    raise HTTPException(
        status_code=404,
        detail="Menu item not found.",
    )


@router.get("/category/{category_name}")
def get_menu_by_category(category_name: str):
    """
    Get available menu items by category.
    """

    items = [
        item
        for item in MENU_ITEMS
        if item["category"].lower() == category_name.lower()
        and item["available"] is True
    ]

    return {
        "success": True,
        "category": category_name,
        "count": len(items),
        "items": items,
    }