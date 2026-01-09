from sqlmodel import SQLModel, Field
from typing import Optional


class Module(SQLModel, table=True):
    __tablename__ = "modules"

    id: Optional[int] = Field(default=None, primary_key=True)
    brand: str
    model: str
    power_w: float
    active: bool = Field(default=True)
