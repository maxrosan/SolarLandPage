from pydantic import BaseModel


class InverterResponse(BaseModel):
    id: int
    brand: str
    model: str
    ac_power_kw: float
    active: bool

    class Config:
        from_attributes = True


class InverterCreate(BaseModel):
    brand: str
    model: str
    ac_power_kw: float
    active: bool = True


class InverterUpdate(BaseModel):
    brand: str | None = None
    model: str | None = None
    ac_power_kw: float | None = None
    active: bool | None = None
