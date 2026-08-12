from fastapi import APIRouter
from fastapi.responses import FileResponse

from app.utils.qr import generate_qr_code


router = APIRouter(
    prefix="/api/qr",
    tags=["QR Code"],
)


@router.get("/generate")
def generate_restaurant_qr():
    url =  url = "https://rb-fastfood.onrender.com/menu"

    file_path = generate_qr_code(
        url=url,
        filename="rb_smartorder_menu.png",
    )

    return FileResponse(
        path=file_path,
        media_type="image/png",
        filename="rb_smartorder_menu.png",
    )