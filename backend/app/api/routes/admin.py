from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select
from ...db.session import get_session
from ...models.user import User
from ...models.lead import Lead
from ...models.app_config import AppConfig
from ...models.module import Module
from ...models.inverter import Inverter
from ...models.city import City
from ...schemas.lead import LeadResponse, LeadUpdate
from ...schemas.app_config import AppConfigResponse, AppConfigUpdate
from ...schemas.module import ModuleResponse, ModuleUpdate
from ...schemas.inverter import InverterResponse, InverterCreate, InverterUpdate
from ...schemas.city import CityResponse, CityCreate, CityUpdate
from ...api.deps import get_current_admin

router = APIRouter()


# ============================================================
# LEADS
# ============================================================

@router.get("/leads", response_model=List[LeadResponse])
def get_leads(
    status: str = Query("all", description="Filter: all, contacted, not_contacted"),
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Lista leads com filtro de status."""
    stmt = select(Lead)

    if status == "contacted":
        stmt = stmt.where(Lead.status_contacted == True)
    elif status == "not_contacted":
        stmt = stmt.where(Lead.status_contacted == False)

    leads = session.exec(stmt).all()
    return leads


@router.patch("/leads/{lead_id}", response_model=LeadResponse)
def update_lead(
    lead_id: int,
    update: LeadUpdate,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Atualiza status e notas de um lead."""
    lead = session.get(Lead, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")

    if update.status_contacted is not None:
        lead.status_contacted = update.status_contacted

    if update.notes is not None:
        lead.notes = update.notes

    session.add(lead)
    session.commit()
    session.refresh(lead)

    return lead


# ============================================================
# CONFIG
# ============================================================

@router.get("/config", response_model=AppConfigResponse)
def get_config(
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Retorna configuração atual."""
    stmt = select(AppConfig)
    config = session.exec(stmt).first()

    if not config:
        raise HTTPException(status_code=404, detail="Config not found")

    return config


@router.put("/config", response_model=AppConfigResponse)
def update_config(
    update: AppConfigUpdate,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Atualiza configuração."""
    stmt = select(AppConfig)
    config = session.exec(stmt).first()

    if not config:
        raise HTTPException(status_code=404, detail="Config not found")

    if update.tariff is not None:
        config.tariff = update.tariff

    if update.compensated_factor is not None:
        config.compensated_factor = update.compensated_factor

    if update.pr is not None:
        config.pr = update.pr

    if update.estimated_cost_per_kwp is not None:
        config.estimated_cost_per_kwp = update.estimated_cost_per_kwp

    if update.simultaneity is not None:
        config.simultaneity = update.simultaneity

    session.add(config)
    session.commit()
    session.refresh(config)

    return config


# ============================================================
# MODULE
# ============================================================

@router.get("/module", response_model=ModuleResponse)
def get_module(
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Retorna módulo ativo."""
    stmt = select(Module).where(Module.active == True)
    module = session.exec(stmt).first()

    if not module:
        raise HTTPException(status_code=404, detail="No active module found")

    return module


@router.put("/module", response_model=ModuleResponse)
def update_module(
    update: ModuleUpdate,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Atualiza módulo ativo (desativa outros e cria/ativa novo)."""
    # Desativar todos os módulos
    stmt = select(Module)
    modules = session.exec(stmt).all()
    for mod in modules:
        mod.active = False
        session.add(mod)

    # Criar novo módulo ativo
    new_module = Module(
        brand=update.brand,
        model=update.model,
        power_w=update.power_w,
        active=True
    )

    session.add(new_module)
    session.commit()
    session.refresh(new_module)

    return new_module


# ============================================================
# INVERTERS
# ============================================================

@router.get("/inverters", response_model=List[InverterResponse])
def get_inverters(
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Lista todos os inversores."""
    stmt = select(Inverter)
    inverters = session.exec(stmt).all()
    return inverters


@router.post("/inverters", response_model=InverterResponse)
def create_inverter(
    inverter: InverterCreate,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Cria novo inversor."""
    db_inverter = Inverter(
        brand=inverter.brand,
        model=inverter.model,
        ac_power_kw=inverter.ac_power_kw,
        active=inverter.active
    )

    session.add(db_inverter)
    session.commit()
    session.refresh(db_inverter)

    return db_inverter


@router.patch("/inverters/{inverter_id}", response_model=InverterResponse)
def update_inverter(
    inverter_id: int,
    update: InverterUpdate,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Atualiza inversor."""
    inverter = session.get(Inverter, inverter_id)
    if not inverter:
        raise HTTPException(status_code=404, detail="Inverter not found")

    if update.brand is not None:
        inverter.brand = update.brand

    if update.model is not None:
        inverter.model = update.model

    if update.ac_power_kw is not None:
        inverter.ac_power_kw = update.ac_power_kw

    if update.active is not None:
        inverter.active = update.active

    session.add(inverter)
    session.commit()
    session.refresh(inverter)

    return inverter


@router.delete("/inverters/{inverter_id}")
def delete_inverter(
    inverter_id: int,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Remove inversor."""
    inverter = session.get(Inverter, inverter_id)
    if not inverter:
        raise HTTPException(status_code=404, detail="Inverter not found")

    session.delete(inverter)
    session.commit()

    return {"ok": True}


# ============================================================
# CITIES
# ============================================================

@router.get("/cities", response_model=List[CityResponse])
def get_cities_admin(
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Lista todas as cidades (admin)."""
    stmt = select(City)
    cities = session.exec(stmt).all()
    return cities


@router.post("/cities", response_model=CityResponse)
def create_city(
    city: CityCreate,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Cria nova cidade."""
    db_city = City(
        name=city.name,
        state=city.state,
        hsp_annual_avg=city.hsp_annual_avg,
        monthly_hsp=city.monthly_hsp
    )

    session.add(db_city)
    session.commit()
    session.refresh(db_city)

    return db_city


@router.patch("/cities/{city_id}", response_model=CityResponse)
def update_city(
    city_id: int,
    update: CityUpdate,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Atualiza cidade."""
    city = session.get(City, city_id)
    if not city:
        raise HTTPException(status_code=404, detail="City not found")

    if update.name is not None:
        city.name = update.name

    if update.state is not None:
        city.state = update.state

    if update.hsp_annual_avg is not None:
        city.hsp_annual_avg = update.hsp_annual_avg

    if update.monthly_hsp is not None:
        city.monthly_hsp = update.monthly_hsp

    session.add(city)
    session.commit()
    session.refresh(city)

    return city


@router.delete("/cities/{city_id}")
def delete_city(
    city_id: int,
    current_admin: User = Depends(get_current_admin),
    session: Session = Depends(get_session)
):
    """Remove cidade."""
    city = session.get(City, city_id)
    if not city:
        raise HTTPException(status_code=404, detail="City not found")

    session.delete(city)
    session.commit()

    return {"ok": True}
