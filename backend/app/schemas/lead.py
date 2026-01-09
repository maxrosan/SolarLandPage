from pydantic import BaseModel
from typing import Dict, Any
from datetime import datetime


class LeadCreate(BaseModel):
    name: str
    whatsapp: str
    city_id: int
    consumption_kwh_monthly: float
    simulation_result: Dict[str, Any]


class LeadResponse(BaseModel):
    id: int
    name: str
    whatsapp: str
    city_id: int
    consumption_kwh_monthly: float
    simulation_result: Dict[str, Any]
    status_contacted: bool
    notes: str | None
    created_at: datetime

    class Config:
        from_attributes = True


class LeadUpdate(BaseModel):
    status_contacted: bool | None = None
    notes: str | None = None
