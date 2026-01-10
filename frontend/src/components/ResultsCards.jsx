import { formatCurrency, formatNumber } from '../utils/formatters';

export default function ResultsCards({ simulation }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border-t-4 border-solar-500">
        <h3 className="text-xs md:text-sm font-medium text-gray-600 mb-1 md:mb-2">Usina Recomendada</h3>
        <p className="text-2xl md:text-3xl font-bold text-gray-900">{formatNumber(simulation.dc_power_kwp)} kWp</p>
        <p className="text-xs text-gray-500 mt-1">
          {simulation.modules_qty} módulos {simulation.module_info.brand}
        </p>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border-t-4 border-green-500">
        <h3 className="text-xs md:text-sm font-medium text-gray-600 mb-1 md:mb-2">Economia Estimada</h3>
        <p className="text-xl md:text-2xl font-bold text-gray-900">
          {formatCurrency(simulation.avg_monthly_savings)}/mês
        </p>
        <p className="text-xs md:text-sm text-gray-600 mt-1">
          {formatCurrency(simulation.annual_savings)}/ano
        </p>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border-t-4 border-blue-500">
        <h3 className="text-xs md:text-sm font-medium text-gray-600 mb-1 md:mb-2">Payback Estimado</h3>
        <p className="text-2xl md:text-3xl font-bold text-gray-900">
          {formatNumber(simulation.payback_years, 1)} anos
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Faixa: {formatNumber(simulation.payback_low, 1)} - {formatNumber(simulation.payback_high, 1)} anos
        </p>
      </div>
    </div>
  );
}
