
from pydantic import BaseModel


class RestaurantInfo(BaseModel):
    name: str
    phone: list[str]
    address: str
    opening_time: str
    closing_time: str


class RestaurantResponse(BaseModel):
    success: bool
    restaurant: RestaurantInfo

