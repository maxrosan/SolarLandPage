import { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';

export default function CitiesManager() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    state: '',
    hsp_annual_avg: '',
    monthly_hsp: Array(12).fill(''),
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = async () => {
    try {
      const data = await adminApi.getCities();
      setCities(data);
    } catch (error) {
      console.error('Erro ao carregar cidades:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      ...formData,
      hsp_annual_avg: parseFloat(formData.hsp_annual_avg),
      monthly_hsp: formData.monthly_hsp.map((v) => parseFloat(v)),
    };

    try {
      if (editingId) {
        await adminApi.updateCity(editingId, data);
        alert('Cidade atualizada!');
      } else {
        await adminApi.createCity(data);
        alert('Cidade criada!');
      }

      loadCities();
      resetForm();
    } catch (error) {
      console.error('Erro ao salvar cidade:', error);
      alert('Erro ao salvar cidade');
    }
  };

  const handleEdit = (city) => {
    setFormData({
      name: city.name,
      state: city.state,
      hsp_annual_avg: city.hsp_annual_avg,
      monthly_hsp: city.monthly_hsp,
    });
    setEditingId(city.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Deseja realmente excluir esta cidade?')) return;

    try {
      await adminApi.deleteCity(id);
      alert('Cidade excluída!');
      loadCities();
    } catch (error) {
      console.error('Erro ao excluir cidade:', error);
      alert('Erro ao excluir cidade');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      state: '',
      hsp_annual_avg: '',
      monthly_hsp: Array(12).fill(''),
    });
    setEditingId(null);
    setShowForm(false);
  };

  const monthNames = [
    'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
    'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
  ];

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Cidades</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-solar-500 hover:bg-solar-600 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? 'Cancelar' : 'Adicionar Cidade'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="font-semibold mb-4">
            {editingId ? 'Editar Cidade' : 'Nova Cidade'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado (UF)</label>
              <input
                type="text"
                maxLength="2"
                className="w-full px-4 py-2 border rounded-lg uppercase"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value.toUpperCase() })}
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                HSP Médio Anual (kWh/m²/dia)
              </label>
              <input
                type="number"
                step="0.1"
                className="w-full px-4 py-2 border rounded-lg"
                value={formData.hsp_annual_avg}
                onChange={(e) => setFormData({ ...formData, hsp_annual_avg: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              HSP Mensal (kWh/m²/dia)
            </label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {monthNames.map((month, idx) => (
                <div key={idx}>
                  <label className="block text-xs text-gray-600 mb-1">{month}</label>
                  <input
                    type="number"
                    step="0.1"
                    className="w-full px-2 py-1 border rounded text-sm"
                    value={formData.monthly_hsp[idx]}
                    onChange={(e) => {
                      const newMonthly = [...formData.monthly_hsp];
                      newMonthly[idx] = e.target.value;
                      setFormData({ ...formData, monthly_hsp: newMonthly });
                    }}
                    required
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button
              type="submit"
              className="flex-1 bg-solar-500 hover:bg-solar-600 text-white py-2 rounded-lg"
            >
              {editingId ? 'Atualizar' : 'Criar'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="flex-1 bg-gray-200 hover:bg-gray-300 py-2 rounded-lg"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cidade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">HSP Médio</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {cities.map((city) => (
              <tr key={city.id}>
                <td className="px-6 py-4 text-sm">{city.name}</td>
                <td className="px-6 py-4 text-sm">{city.state}</td>
                <td className="px-6 py-4 text-sm">{city.hsp_annual_avg}</td>
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => handleEdit(city)}
                    className="text-blue-600 hover:text-blue-800 mr-2"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(city.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
