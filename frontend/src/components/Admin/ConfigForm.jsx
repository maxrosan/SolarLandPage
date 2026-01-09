import { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';

export default function ConfigForm() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const data = await adminApi.getConfig();
      setConfig(data);
    } catch (error) {
      console.error('Erro ao carregar config:', error);
      alert('Erro ao carregar configurações');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await adminApi.updateConfig(config);
      alert('Configurações salvas com sucesso!');
      loadConfig();
    } catch (error) {
      console.error('Erro ao salvar config:', error);
      alert('Erro ao salvar configurações');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Configurações</h2>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 max-w-2xl">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tarifa de Energia (R$/kWh)
            </label>
            <input
              type="number"
              step="0.01"
              className="w-full px-4 py-2 border rounded-lg"
              value={config.tariff}
              onChange={(e) => setConfig({ ...config, tariff: parseFloat(e.target.value) })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fator de Energia Compensada (0-1)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="1"
              className="w-full px-4 py-2 border rounded-lg"
              value={config.compensated_factor}
              onChange={(e) => setConfig({ ...config, compensated_factor: parseFloat(e.target.value) })}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Fração da tarifa cobrada ao usar créditos (ex: 0.20 = 20%)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Performance Ratio (PR) (0-1)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="1"
              className="w-full px-4 py-2 border rounded-lg"
              value={config.pr}
              onChange={(e) => setConfig({ ...config, pr: parseFloat(e.target.value) })}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Eficiência do sistema (recomendado: 0.75-0.85)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Custo Estimado por kWp (R$)
            </label>
            <input
              type="number"
              step="0.01"
              className="w-full px-4 py-2 border rounded-lg"
              value={config.estimated_cost_per_kwp}
              onChange={(e) => setConfig({ ...config, estimated_cost_per_kwp: parseFloat(e.target.value) })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Simultaneidade (0-1)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="1"
              className="w-full px-4 py-2 border rounded-lg"
              value={config.simultaneity}
              onChange={(e) => setConfig({ ...config, simultaneity: parseFloat(e.target.value) })}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Fração do consumo simultâneo à geração (recomendado: 0.5)
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-6 w-full bg-solar-500 hover:bg-solar-600 text-white font-bold py-2 rounded-lg disabled:opacity-50"
        >
          {saving ? 'Salvando...' : 'Salvar Configurações'}
        </button>
      </form>
    </div>
  );
}
