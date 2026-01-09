import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getMonthName } from '../utils/formatters';

export default function MonthlyChart({ monthlyDetails }) {
  const chartData = monthlyDetails.map((detail) => ({
    month: getMonthName(detail.month_index),
    'Geração': detail.generation_kwh,
    'Consumo': detail.consumption_kwh,
    'Créditos Usados': detail.credits_used_kwh,
    'Compra da Rede': detail.grid_purchase_kwh,
    'Saldo de Créditos': detail.credit_bank_end_kwh,
  }));

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Análise Mensal (kWh)</h3>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" angle={-45} textAnchor="end" height={100} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Geração" fill="#f29021" />
          <Bar dataKey="Consumo" fill="#3b82f6" />
          <Bar dataKey="Créditos Usados" fill="#10b981" />
          <Bar dataKey="Compra da Rede" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Evolução do Saldo de Créditos</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Saldo de Créditos" stroke="#8b5cf6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
