import { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';

export default function InvertersManager() {
  const [inverters, setInverters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    ac_power_kw: '',
    active: true,
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadInverters();
  }, []);

  const loadInverters = async () => {
    try {
      const data = await adminApi.getInverters();
      setInverters(data);
    } catch (error) {
      console.error('Erro ao carregar inversores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await adminApi.updateInverter(editingId, {
          ...formData,
          ac_power_kw: parseFloat(formData.ac_power_kw),
        });
        alert('Inversor atualizado!');
      } else {
        await adminApi.createInverter({
          ...formData,
          ac_power_kw: parseFloat(formData.ac_power_kw),
        });
        alert('Inversor criado!');
      }

      loadInverters();
      resetForm();
    } catch (error) {
      console.error('Erro ao salvar inversor:', error);
      alert('Erro ao salvar inversor');
    }
  };

  const handleEdit = (inverter) => {
    setFormData({
      brand: inverter.brand,
      model: inverter.model,
      ac_power_kw: inverter.ac_power_kw,
      active: inverter.active,
    });
    setEditingId(inverter.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Deseja realmente excluir este inversor?')) return;

    try {
      await adminApi.deleteInverter(id);
      alert('Inversor excluído!');
      loadInverters();
    } catch (error) {
      console.error('Erro ao excluir inversor:', error);
      alert('Erro ao excluir inversor');
    }
  };

  const resetForm = () => {
    setFormData({ brand: '', model: '', ac_power_kw: '', active: true });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Inversores</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-solar-500 hover:bg-solar-600 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? 'Cancelar' : 'Adicionar Inversor'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="font-semibold mb-4">
            {editingId ? 'Editar Inversor' : 'Novo Inversor'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Marca</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Potência AC (kW)</label>
              <input
                type="number"
                step="0.1"
                className="w-full px-4 py-2 border rounded-lg"
                value={formData.ac_power_kw}
                onChange={(e) => setFormData({ ...formData, ac_power_kw: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                className="w-full px-4 py-2 border rounded-lg"
                value={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.value === 'true' })}
              >
                <option value="true">Ativo</option>
                <option value="false">Inativo</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marca</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Modelo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Potência (kW)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {inverters.map((inv) => (
              <tr key={inv.id}>
                <td className="px-6 py-4 text-sm">{inv.brand}</td>
                <td className="px-6 py-4 text-sm">{inv.model}</td>
                <td className="px-6 py-4 text-sm">{inv.ac_power_kw} kW</td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      inv.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {inv.active ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => handleEdit(inv)}
                    className="text-blue-600 hover:text-blue-800 mr-2"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(inv.id)}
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
