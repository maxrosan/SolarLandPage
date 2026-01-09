import { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';

export default function ModuleForm() {
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newModule, setNewModule] = useState({
    brand: '',
    model: '',
    power_w: '',
  });

  useEffect(() => {
    loadModule();
  }, []);

  const loadModule = async () => {
    try {
      const data = await adminApi.getModule();
      setModule(data);
    } catch (error) {
      console.error('Erro ao carregar módulo:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await adminApi.updateModule({
        brand: newModule.brand,
        model: newModule.model,
        power_w: parseFloat(newModule.power_w),
        active: true,
      });
      alert('Módulo atualizado com sucesso!');
      loadModule();
      setNewModule({ brand: '', model: '', power_w: '' });
    } catch (error) {
      console.error('Erro ao atualizar módulo:', error);
      alert('Erro ao atualizar módulo');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Módulo Fotovoltaico</h2>

      {module && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">Módulo Atual</h3>
          <p className="text-sm text-blue-800">
            <strong>Marca:</strong> {module.brand}<br />
            <strong>Modelo:</strong> {module.model}<br />
            <strong>Potência:</strong> {module.power_w}W
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 max-w-2xl">
        <h3 className="font-semibold mb-4">Atualizar Módulo</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Marca
            </label>
            <input
              type="text"
              placeholder="Ex: DAH Solar"
              className="w-full px-4 py-2 border rounded-lg"
              value={newModule.brand}
              onChange={(e) => setNewModule({ ...newModule, brand: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Modelo
            </label>
            <input
              type="text"
              placeholder="Ex: DHT-60X10-620W"
              className="w-full px-4 py-2 border rounded-lg"
              value={newModule.model}
              onChange={(e) => setNewModule({ ...newModule, model: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Potência (W)
            </label>
            <input
              type="number"
              step="1"
              placeholder="Ex: 620"
              className="w-full px-4 py-2 border rounded-lg"
              value={newModule.power_w}
              onChange={(e) => setNewModule({ ...newModule, power_w: e.target.value })}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-6 w-full bg-solar-500 hover:bg-solar-600 text-white font-bold py-2 rounded-lg disabled:opacity-50"
        >
          {saving ? 'Salvando...' : 'Atualizar Módulo'}
        </button>
      </form>
    </div>
  );
}
