
# ============================================================
# RB SMARTORDER
# Real Bombay Fastfood
# ============================================================

from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.api.menu import router as menu_router
from app.api.restaurant import router as restaurant_router
from app.api.orders import router as orders_router

from app.core.database import Base, engine
from app.models.order_db import OrderDB
from app.api.qr import router as qr_router


# ============================================================
# DATABASE
# ============================================================

Base.metadata.create_all(bind=engine)


# ============================================================
# FASTAPI APP
# ============================================================

app = FastAPI(
    title="RB SmartOrder",
    description="Real Bombay Fastfood QR Smart Ordering System",
    version="1.0.0",
)


# ============================================================
# PATHS
# ============================================================

BASE_DIR = Path(__file__).resolve().parent

FRONTEND_DIR = BASE_DIR / "frontend"

CSS_DIR = FRONTEND_DIR / "css"

JS_DIR = FRONTEND_DIR / "js"


# ============================================================
# STATIC FILES
# ============================================================

app.mount(
    "/frontend/css",
    StaticFiles(directory=CSS_DIR),
    name="css",
)

app.mount(
    "/frontend/js",
    StaticFiles(directory=JS_DIR),
    name="js",
)

 

# ============================================================
# API ROUTERS
# ============================================================

app.include_router(menu_router)

app.include_router(restaurant_router)

app.include_router(orders_router)

app.include_router(qr_router)
# ============================================================
# HOME PAGE
# ============================================================

@app.get("/")
def home():
    return FileResponse(
        FRONTEND_DIR / "index.html"
    )


# ============================================================
# MENU PAGE
# ============================================================

@app.get("/menu")
def menu_page():
    return FileResponse(
        FRONTEND_DIR / "menu.html"
    )


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "RB SmartOrder",
    }
