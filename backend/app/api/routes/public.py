from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select
from ...db.session import get_session
from ...models.city import City
from ...models.inverter import Inverter
from ...models.module import Module
from ...models.app_config import AppConfig
from ...models.lead import Lead
from ...schemas.city import CityResponse
from ...schemas.simulation import SimulationRequest, SimulationResponse
from ...schemas.lead import LeadCreate, LeadResponse
from ...services.simulation_service import SimulationService
from ...services.inverter_selection import InverterSelectionService

router = APIRouter()


@router.get("/cities", response_model=List[CityResponse])
def get_cities(
    search: str = Query(None, description="Search by city name"),
    session: Session = Depends(get_session)
):
    """Lista cidades com busca opcional."""
    stmt = select(City)

    if search:
        stmt = stmt.where(City.name.contains(search))

    cities = session.exec(stmt).all()
    return cities


@router.post("/simulate", response_model=SimulationResponse)
def simulate(
    request: SimulationRequest,
    session: Session = Depends(get_session)
):
    """
    Executa simulação de sistema fotovoltaico.
    Retorna dados completos incluindo dimensionamento, equipamentos e economia.
    """
    # 1. Buscar cidade
    city = session.get(City, request.city_id)
    if not city:
        raise HTTPException(status_code=404, detail="City not found")

    # 2. Buscar configurações
    config_stmt = select(AppConfig)
    config = session.exec(config_stmt).first()
    if not config:
        raise HTTPException(status_code=500, detail="App config not found")

    # 3. Buscar módulo ativo
    module_stmt = select(Module).where(Module.active == True)
    module = session.exec(module_stmt).first()
    if not module:
        raise HTTPException(status_code=500, detail="No active module found")

    # 4. Buscar inversores ativos
    inverters_stmt = select(Inverter).where(Inverter.active == True)
    inverters = session.exec(inverters_stmt).all()
    if not inverters:
        raise HTTPException(status_code=500, detail="No active inverters found")

    # 5. Calcular dimensionamento inicial
    kwp = SimulationService.calculate_system_size(
        request.consumption_kwh_monthly,
        city.hsp_annual_avg,
        config.pr
    )

    # 6. Selecionar inversores
    inverters_data = [
        {
            "id": inv.id,
            "brand": inv.brand,
            "model": inv.model,
            "ac_power_kw": inv.ac_power_kw
        }
        for inv in inverters
    ]

    inverters_selected = InverterSelectionService.select_inverters(kwp, inverters_data)

    # 7. Executar simulação completa
    city_data = {
        "name": city.name,
        "state": city.state,
        "hsp_annual_avg": city.hsp_annual_avg,
        "monthly_hsp": city.monthly_hsp
    }

    config_data = {
        "tariff": config.tariff,
        "compensated_factor": config.compensated_factor,
        "pr": config.pr,
        "estimated_cost_per_kwp": config.estimated_cost_per_kwp,
        "simultaneity": config.simultaneity
    }

    module_data = {
        "id": module.id,
        "brand": module.brand,
        "model": module.model,
        "power_w": module.power_w
    }

    result = SimulationService.run_simulation(
        request.consumption_kwh_monthly,
        city_data,
        config_data,
        module_data,
        inverters_selected
    )

    return result


@router.post("/leads", response_model=LeadResponse)
def create_lead(
    lead: LeadCreate,
    session: Session = Depends(get_session)
):
    """Cria um novo lead."""
    # Verificar se cidade existe
    city = session.get(City, lead.city_id)
    if not city:
        raise HTTPException(status_code=404, detail="City not found")

    db_lead = Lead(
        name=lead.name,
        whatsapp=lead.whatsapp,
        city_id=lead.city_id,
        consumption_kwh_monthly=lead.consumption_kwh_monthly,
        simulation_result=lead.simulation_result,
        status_contacted=False
    )

    session.add(db_lead)
    session.commit()
    session.refresh(db_lead)

    return db_lead
