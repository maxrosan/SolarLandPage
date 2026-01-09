from sqlmodel import SQLModel, Field
from typing import Optional


class AppConfig(SQLModel, table=True):
    __tablename__ = "app_config"

    id: Optional[int] = Field(default=None, primary_key=True)
    tariff: float = Field(default=1.0)  # R$/kWh
    compensated_factor: float = Field(default=0.2)  # 20% da tarifa para energia compensada
    pr: float = Field(default=0.80)  # Performance Ratio
    estimated_cost_per_kwp: float = Field(default=4500.0)  # R$ por kWp
    simultaneity: float = Field(default=0.5)  # 50%
