import { useState, useEffect } from 'react';
import { publicApi } from '../api/publicApi';

export default function Step1Form({ onSubmit, initialData }) {
  const [cities, setCities] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    city_id: initialData?.city_id || '',
    consumption_kwh_monthly: initialData?.consumption_kwh_monthly || '',
  });

  useEffect(() => {
    loadCities();
  }, [search]);

  const loadCities = async () => {
    try {
      const data = await publicApi.getCities(search);
      setCities(data);
    } catch (error) {
      console.error('Erro ao carregar cidades:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.city_id || !formData.consumption_kwh_monthly) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);

    try {
      const result = await publicApi.simulate({
        city_id: parseInt(formData.city_id),
        consumption_kwh_monthly: parseFloat(formData.consumption_kwh_monthly),
      });

      onSubmit(formData, result);
    } catch (error) {
      console.error('Erro na simulação:', error);
      alert('Erro ao calcular. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
          Sua cidade
        </label>
        <input
          type="text"
          placeholder="Buscar cidade..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          id="city"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solar-500 focus:border-transparent"
          value={formData.city_id}
          onChange={(e) => setFormData({ ...formData, city_id: e.target.value })}
          required
        >
          <option value="">Selecione sua cidade</option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name} - {city.state}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consumption" className="block text-sm font-medium text-gray-700 mb-2">
          Consumo médio mensal (kWh)
        </label>
        <input
          id="consumption"
          type="number"
          step="0.01"
          min="1"
          placeholder="Ex: 350"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solar-500 focus:border-transparent"
          value={formData.consumption_kwh_monthly}
          onChange={(e) => setFormData({ ...formData, consumption_kwh_monthly: e.target.value })}
          required
        />
        <p className="mt-2 text-xs text-gray-500">
          Encontre esse valor na sua conta de energia elétrica
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-solar-500 hover:bg-solar-600 text-white font-bold py-4 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Calculando...' : 'Calcular minha economia'}
      </button>
    </form>
  );
}
