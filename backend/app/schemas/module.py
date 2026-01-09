from pydantic import BaseModel


class ModuleResponse(BaseModel):
    id: int
    brand: str
    model: str
    power_w: float
    active: bool

    class Config:
        from_attributes = True


class ModuleUpdate(BaseModel):
    brand: str
    model: str
    power_w: float
    active: bool = True
