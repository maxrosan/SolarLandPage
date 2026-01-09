from pydantic import BaseModel
from typing import List, Dict, Any


class SimulationRequest(BaseModel):
    city_id: int
    consumption_kwh_monthly: float


class MonthlyDetail(BaseModel):
    month_index: int
    generation_kwh: float
    consumption_kwh: float
    instant_self_kwh: float
    exported_kwh: float
    credits_used_kwh: float
    grid_purchase_kwh: float
    credit_bank_end_kwh: float
    baseline_cost: float
    solar_cost: float
    savings: float


class InverterSelection(BaseModel):
    inverter_id: int
    brand: str
    model: str
    ac_power_kw: float
    qty: int


class SimulationResponse(BaseModel):
    kwp: float
    dc_power_kwp: float
    ac_total_kw: float
    modules_qty: int
    module_info: Dict[str, Any]
    inverters_selected: List[InverterSelection]
    annual_savings: float
    avg_monthly_savings: float
    estimated_cost: float
    payback_years: float
    payback_low: float
    payback_high: float
    monthly_details: List[MonthlyDetail]
    city_name: str
    city_state: str
    config: Dict[str, Any]
