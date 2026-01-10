import { useState, useEffect, useRef } from 'react';
import { publicApi } from '../api/publicApi';

export default function Step1Form({ onSubmit, initialData }) {
  const [cities, setCities] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const dropdownRef = useRef(null);
  const [formData, setFormData] = useState({
    city_id: initialData?.city_id || '',
    consumption_kwh_monthly: initialData?.consumption_kwh_monthly || '',
  });

  useEffect(() => {
    loadCities();
  }, [search]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const loadCities = async () => {
    try {
      const data = await publicApi.getCities(search);
      setCities(data);
    } catch (error) {
      console.error('Erro ao carregar cidades:', error);
    }
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setSearch(`${city.name} - ${city.state}`);
    setFormData({ ...formData, city_id: city.id });
    setShowDropdown(false);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    setShowDropdown(true);
    setSelectedCity(null);
    setFormData({ ...formData, city_id: '' });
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
      <div className="relative" ref={dropdownRef}>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
          Sua cidade
        </label>
        <input
          id="city"
          type="text"
          placeholder="Digite sua cidade..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solar-500 focus:border-transparent"
          value={search}
          onChange={handleSearchChange}
          onFocus={() => setShowDropdown(true)}
          autoComplete="off"
          required
        />
        {showDropdown && cities.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            {cities.map((city) => (
              <button
                key={city.id}
                type="button"
                className="w-full px-4 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none first:rounded-t-lg last:rounded-b-lg"
                onClick={() => handleCitySelect(city)}
              >
                {city.name} - {city.state}
              </button>
            ))}
          </div>
        )}
        {showDropdown && search && cities.length === 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg px-4 py-3 text-gray-500 text-sm">
            Nenhuma cidade encontrada
          </div>
        )}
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
