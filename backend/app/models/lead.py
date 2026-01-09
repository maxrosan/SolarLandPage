from sqlmodel import SQLModel, Field, Column, JSON
from typing import Optional, Dict, Any
from datetime import datetime


class Lead(SQLModel, table=True):
    __tablename__ = "leads"

    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    whatsapp: str
    city_id: int = Field(foreign_key="cities.id")
    consumption_kwh_monthly: float
    simulation_result: Dict[str, Any] = Field(sa_column=Column(JSON))
    status_contacted: bool = Field(default=False)
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
