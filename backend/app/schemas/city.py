from pydantic import BaseModel
from typing import List


class CityResponse(BaseModel):
    id: int
    name: str
    state: str
    hsp_annual_avg: float
    monthly_hsp: List[float]

    class Config:
        from_attributes = True


class CityCreate(BaseModel):
    name: str
    state: str
    hsp_annual_avg: float
    monthly_hsp: List[float]


class CityUpdate(BaseModel):
    name: str | None = None
    state: str | None = None
    hsp_annual_avg: float | None = None
    monthly_hsp: List[float] | None = None
