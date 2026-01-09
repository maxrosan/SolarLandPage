from sqlmodel import SQLModel, Field
from typing import Optional


class Inverter(SQLModel, table=True):
    __tablename__ = "inverters"

    id: Optional[int] = Field(default=None, primary_key=True)
    brand: str
    model: str
    ac_power_kw: float
    active: bool = Field(default=True)
