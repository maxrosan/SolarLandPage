from typing import List, Dict, Any, Optional
from itertools import product


class InverterSelectionService:
    """
    Serviço para seleção automática de inversores.
    Objetivo: minimizar número de inversores e depois minimizar excedente.
    """

    @staticmethod
    def select_inverters(
        kwp: float,
        available_inverters: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Seleciona combinação ideal de inversores.

        Critérios:
        - ac_total_kw >= kwp * 0.85
        - ac_total_kw <= kwp * 1.3 (preferível)
        - Minimizar número de inversores
        - Minimizar excedente (ac_total_kw - kwp)

        Args:
            kwp: Potência do sistema em kWp
            available_inverters: Lista de inversores disponíveis

        Returns:
            Lista de inversores selecionados com quantidades
        """
        if not available_inverters:
            return []

        min_ac = kwp * 0.85
        max_ac_preferred = kwp * 1.3

        best_combination = None
        best_score = float('inf')

        # Tentar combinações de 1 a 3 inversores
        for num_inverters in range(1, min(4, len(available_inverters) + 1)):
            # Gerar todas as combinações possíveis
            for combo in product(available_inverters, repeat=num_inverters):
                # Calcular quantidades (permitir múltiplos do mesmo inversor)
                inverter_counts = {}
                for inv in combo:
                    inv_id = inv["id"]
                    if inv_id not in inverter_counts:
                        inverter_counts[inv_id] = {
                            "inverter": inv,
                            "qty": 0
                        }
                    inverter_counts[inv_id]["qty"] += 1

                # Calcular AC total
                ac_total = sum(
                    data["inverter"]["ac_power_kw"] * data["qty"]
                    for data in inverter_counts.values()
                )

                # Verificar se atende requisito mínimo
                if ac_total < min_ac:
                    continue

                # Calcular score (penaliza excedente e número de inversores)
                excedente = ac_total - kwp
                within_preferred = ac_total <= max_ac_preferred

                # Score: prioriza menos inversores, depois menos excedente
                score = (
                    len(inverter_counts) * 1000 +  # Número de tipos de inversores
                    abs(excedente) * 10 +  # Excedente
                    (0 if within_preferred else 500)  # Penalidade se fora do range preferencial
                )

                if score < best_score:
                    best_score = score
                    best_combination = [
                        {
                            "inverter_id": data["inverter"]["id"],
                            "brand": data["inverter"]["brand"],
                            "model": data["inverter"]["model"],
                            "ac_power_kw": data["inverter"]["ac_power_kw"],
                            "qty": data["qty"]
                        }
                        for data in inverter_counts.values()
                    ]

        # Se não encontrou combinação dentro do range, escolher a menor que atenda mínimo
        if best_combination is None:
            # Ordenar por potência e pegar o menor que atenda
            sorted_invs = sorted(available_inverters, key=lambda x: x["ac_power_kw"])
            for inv in sorted_invs:
                if inv["ac_power_kw"] >= min_ac:
                    best_combination = [{
                        "inverter_id": inv["id"],
                        "brand": inv["brand"],
                        "model": inv["model"],
                        "ac_power_kw": inv["ac_power_kw"],
                        "qty": 1
                    }]
                    break

            # Fallback: usar o maior disponível
            if best_combination is None and available_inverters:
                inv = max(available_inverters, key=lambda x: x["ac_power_kw"])
                qty = max(1, int(min_ac / inv["ac_power_kw"]) + 1)
                best_combination = [{
                    "inverter_id": inv["id"],
                    "brand": inv["brand"],
                    "model": inv["model"],
                    "ac_power_kw": inv["ac_power_kw"],
                    "qty": qty
                }]

        return best_combination or []
