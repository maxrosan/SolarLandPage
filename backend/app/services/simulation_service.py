from typing import List, Dict, Any
import math


class SimulationService:
    """
    Serviço de simulação de sistema fotovoltaico com banco de créditos.
    Implementa a lógica mês a mês conforme especificações.
    """

    @staticmethod
    def calculate_system_size(
        consumption_kwh_monthly: float,
        hsp_annual_avg: float,
        pr: float
    ) -> float:
        """Calcula o tamanho do sistema em kWp."""
        kwp = consumption_kwh_monthly / (hsp_annual_avg * 30 * pr)
        return round(max(kwp, 1.0), 2)

    @staticmethod
    def calculate_monthly_generation(
        kwp: float,
        monthly_hsp: List[float],
        pr: float
    ) -> List[float]:
        """Calcula a geração mensal em kWh."""
        # Dias por mês (padrão)
        month_days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

        generation = []
        for i in range(12):
            gen = kwp * monthly_hsp[i] * month_days[i] * pr
            generation.append(round(gen, 2))

        return generation

    @staticmethod
    def calculate_monthly_consumption(
        consumption_kwh_monthly: float,
    ) -> List[float]:
        """Calcula o consumo mensal (padrão: constante)."""
        # Seasonal profile padrão: 1.0 para todos os meses
        return [consumption_kwh_monthly] * 12

    @staticmethod
    def simulate_credit_bank(
        generation: List[float],
        consumption: List[float],
        simultaneity: float,
        tariff: float,
        compensated_factor: float
    ) -> tuple[List[Dict[str, Any]], float]:
        """
        Simula banco de créditos mês a mês.

        Returns:
            (monthly_details, annual_savings)
        """
        credit_bank = 0.0
        monthly_details = []

        for i in range(12):
            load = consumption[i]
            gen = generation[i]

            # Autoconsumo instantâneo (simultaneidade)
            simultaneous_load = load * simultaneity
            nonsim_load = load - simultaneous_load

            instant_self = min(gen, simultaneous_load)
            remaining_simultaneous_from_grid = simultaneous_load - instant_self
            gen_after_instant = gen - instant_self

            # Exporta excedente para créditos
            exported_to_credits = max(gen_after_instant, 0)
            credit_bank += exported_to_credits

            # Cobre consumo não simultâneo com créditos
            credits_used = min(credit_bank, nonsim_load)
            credit_bank -= credits_used
            grid_purchase_for_nonsim = nonsim_load - credits_used

            # Compra total da rede
            grid_purchase_total = remaining_simultaneous_from_grid + grid_purchase_for_nonsim

            # Custos
            baseline_cost = load * tariff
            solar_cost = (grid_purchase_total * tariff) + (credits_used * tariff * compensated_factor)
            monthly_savings = baseline_cost - solar_cost

            monthly_details.append({
                "month_index": i,
                "generation_kwh": round(gen, 2),
                "consumption_kwh": round(load, 2),
                "instant_self_kwh": round(instant_self, 2),
                "exported_kwh": round(exported_to_credits, 2),
                "credits_used_kwh": round(credits_used, 2),
                "grid_purchase_kwh": round(grid_purchase_total, 2),
                "credit_bank_end_kwh": round(credit_bank, 2),
                "baseline_cost": round(baseline_cost, 2),
                "solar_cost": round(solar_cost, 2),
                "savings": round(monthly_savings, 2)
            })

        annual_savings = sum(detail["savings"] for detail in monthly_details)

        return monthly_details, annual_savings

    @staticmethod
    def calculate_payback(
        kwp: float,
        estimated_cost_per_kwp: float,
        annual_savings: float
    ) -> tuple[float, float, float]:
        """
        Calcula payback com faixa de ±10%.

        Returns:
            (payback_years, payback_low, payback_high)
        """
        estimated_cost = kwp * estimated_cost_per_kwp
        payback_years = estimated_cost / max(annual_savings, 1)
        payback_low = payback_years * 0.9
        payback_high = payback_years * 1.1

        return (
            round(payback_years, 2),
            round(payback_low, 2),
            round(payback_high, 2)
        )

    @classmethod
    def run_simulation(
        cls,
        consumption_kwh_monthly: float,
        city_data: Dict[str, Any],
        config: Dict[str, Any],
        module: Dict[str, Any],
        inverters_selected: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Executa simulação completa.
        """
        # 1. Dimensionamento
        kwp = cls.calculate_system_size(
            consumption_kwh_monthly,
            city_data["hsp_annual_avg"],
            config["pr"]
        )

        # 2. Módulos
        modules_qty = math.ceil((kwp * 1000) / module["power_w"])
        dc_power_kwp = round((modules_qty * module["power_w"]) / 1000, 2)

        # 3. AC total (dos inversores selecionados)
        ac_total_kw = sum(inv["ac_power_kw"] * inv["qty"] for inv in inverters_selected)

        # 4. Geração e consumo mensal
        generation = cls.calculate_monthly_generation(
            kwp,
            city_data["monthly_hsp"],
            config["pr"]
        )

        consumption = cls.calculate_monthly_consumption(
            consumption_kwh_monthly
        )

        # 5. Simular banco de créditos
        monthly_details, annual_savings = cls.simulate_credit_bank(
            generation,
            consumption,
            config["simultaneity"],
            config["tariff"],
            config["compensated_factor"]
        )

        # 6. Payback
        estimated_cost = kwp * config["estimated_cost_per_kwp"]
        payback_years, payback_low, payback_high = cls.calculate_payback(
            kwp,
            config["estimated_cost_per_kwp"],
            annual_savings
        )

        return {
            "kwp": kwp,
            "dc_power_kwp": dc_power_kwp,
            "ac_total_kw": round(ac_total_kw, 2),
            "modules_qty": modules_qty,
            "module_info": module,
            "inverters_selected": inverters_selected,
            "annual_savings": round(annual_savings, 2),
            "avg_monthly_savings": round(annual_savings / 12, 2),
            "estimated_cost": round(estimated_cost, 2),
            "payback_years": payback_years,
            "payback_low": payback_low,
            "payback_high": payback_high,
            "monthly_details": monthly_details,
            "city_name": city_data["name"],
            "city_state": city_data["state"],
            "config": config
        }
