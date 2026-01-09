from pydantic import BaseModel


class AppConfigResponse(BaseModel):
    id: int
    tariff: float
    compensated_factor: float
    pr: float
    estimated_cost_per_kwp: float
    simultaneity: float

    class Config:
        from_attributes = True


class AppConfigUpdate(BaseModel):
    tariff: float | None = None
    compensated_factor: float | None = None
    pr: float | None = None
    estimated_cost_per_kwp: float | None = None
    simultaneity: float | None = None
