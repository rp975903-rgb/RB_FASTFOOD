
"""
============================================================
RB SmartOrder
Order Database Models
============================================================
"""

from datetime import datetime

from sqlalchemy import Column, DateTime, Float, Integer, String

from app.core.database import Base


class OrderDB(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)

    order_id = Column(
        String,
        unique=True,
        index=True,
        nullable=False,
    )

    items = Column(
        String,
        nullable=False,
    )

    total_amount = Column(
        Float,
        nullable=False,
    )

    status = Column(
        String,
        default="pending",
        nullable=False,
    )

    created_at = Column(
        DateTime,
        default=datetime.now,
        nullable=False,
    )

