import { useState } from 'react';
import { formatCurrency, formatNumber } from '../utils/formatters';

export default function AssumptionsDisclosure({ simulation }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-50 p-6 rounded-lg mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left"
      >
        <h4 className="text-sm font-semibold text-gray-700">
          Premissas da Simulação
        </h4>
        <span className="text-gray-500">
          {isOpen ? '▲' : '▼'}
        </span>
      </button>

      {isOpen && (
        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <p><strong>Tarifa de energia:</strong> {formatCurrency(simulation.config.tariff)}/kWh</p>
          <p><strong>Fator de energia compensada:</strong> {formatNumber(simulation.config.compensated_factor * 100, 0)}% da tarifa</p>
          <p><strong>Performance Ratio (PR):</strong> {formatNumber(simulation.config.pr * 100, 0)}%</p>
          <p><strong>Simultaneidade:</strong> {formatNumber(simulation.config.simultaneity * 100, 0)}%</p>
          <p><strong>Custo estimado:</strong> {formatCurrency(simulation.config.estimated_cost_per_kwp)}/kWp</p>
          <p><strong>Investimento total estimado:</strong> {formatCurrency(simulation.estimated_cost)}</p>
          <p className="text-xs mt-4 text-gray-500">
            * A economia é calculada mês a mês considerando banco de créditos de energia.
            Quando você exporta energia excedente para a rede, recebe créditos que podem ser
            usados em meses de menor geração. Os créditos usados são cobrados a 20% da tarifa
            convencional (compensação de energia).
          </p>
        </div>
      )}
    </div>
  );
}
