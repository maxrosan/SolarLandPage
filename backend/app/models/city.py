from sqlmodel import SQLModel, Field, Column, JSON
from typing import Optional, List


class City(SQLModel, table=True):
    __tablename__ = "cities"

    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    state: str = Field(index=True)
    hsp_annual_avg: float  # HSP médio anual (kWh/m²/dia)
    monthly_hsp: List[float] = Field(sa_column=Column(JSON))  # 12 valores mensais
