"""
============================================================
RB SmartOrder
Restaurant API
============================================================
"""

from fastapi import APIRouter

from app.core.restaurant import RESTAURANT

from app.schemas.restaurant import RestaurantResponse
router = APIRouter(
    prefix="/api/restaurant",
    tags=["Restaurant"],
)


@router.get("/", response_model=RestaurantResponse)
def get_restaurant():
    """
    Get restaurant information.
    """
    return {
        "success": True,
        "restaurant": RESTAURANT,
    }