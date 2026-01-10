import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getMonthName } from '../utils/formatters';

export default function MonthlyChart({ monthlyDetails }) {
  const chartData = monthlyDetails.map((detail) => ({
    month: getMonthName(detail.month_index).substring(0, 3), // Jan, Fev, Mar (abreviado para mobile)
    'Geração': Math.round(detail.generation_kwh),
    'Consumo': Math.round(detail.consumption_kwh),
    'Créditos Usados': Math.round(detail.credits_used_kwh),
    'Compra da Rede': Math.round(detail.grid_purchase_kwh),
    'Saldo de Créditos': Math.round(detail.credit_bank_end_kwh),
  }));

  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-6 md:mb-8">
      <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">Análise Mensal (kWh)</h3>

      <div className="w-full overflow-x-auto">
        <div className="min-w-[300px]">
          <ResponsiveContainer width="100%" height={300} className="md:h-[400px]">
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fontSize: 11 }}
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12 }} />
              <Legend
                wrapperStyle={{ fontSize: 11, paddingTop: 10 }}
                iconSize={10}
              />
              <Bar dataKey="Geração" fill="#f29021" />
              <Bar dataKey="Consumo" fill="#3b82f6" />
              <Bar dataKey="Créditos Usados" fill="#10b981" />
              <Bar dataKey="Compra da Rede" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 md:mt-8">
        <h4 className="text-sm md:text-base font-semibold text-gray-700 mb-2 md:mb-3">
          Evolução do Saldo de Créditos
        </h4>
        <div className="w-full overflow-x-auto">
          <div className="min-w-[300px]">
            <ResponsiveContainer width="100%" height={200} className="md:h-[250px]">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 11 }}
                />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ fontSize: 12 }} />
                <Legend
                  wrapperStyle={{ fontSize: 11, paddingTop: 10 }}
                  iconSize={10}
                />
                <Line
                  type="monotone"
                  dataKey="Saldo de Créditos"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
