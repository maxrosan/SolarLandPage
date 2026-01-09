import { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { formatCurrency, formatPhone } from '../../utils/formatters';

export default function LeadsTable() {
  const [leads, setLeads] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState(null);

  useEffect(() => {
    loadLeads();
  }, [filter]);

  const loadLeads = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getLeads(filter);
      setLeads(data);
    } catch (error) {
      console.error('Erro ao carregar leads:', error);
      alert('Erro ao carregar leads');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (leadId, contacted) => {
    try {
      await adminApi.updateLead(leadId, { status_contacted: contacted });
      loadLeads();
    } catch (error) {
      console.error('Erro ao atualizar lead:', error);
      alert('Erro ao atualizar status');
    }
  };

  const handleNotesUpdate = async (leadId, notes) => {
    try {
      await adminApi.updateLead(leadId, { notes });
      loadLeads();
      setSelectedLead(null);
    } catch (error) {
      console.error('Erro ao atualizar notas:', error);
      alert('Erro ao atualizar notas');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Leads</h2>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-solar-500 text-white' : 'bg-gray-200'}`}
          >
            Todos ({leads.length})
          </button>
          <button
            onClick={() => setFilter('not_contacted')}
            className={`px-4 py-2 rounded ${filter === 'not_contacted' ? 'bg-solar-500 text-white' : 'bg-gray-200'}`}
          >
            Não contactados
          </button>
          <button
            onClick={() => setFilter('contacted')}
            className={`px-4 py-2 rounded ${filter === 'contacted' ? 'bg-solar-500 text-white' : 'bg-gray-200'}`}
          >
            Contactados
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">Carregando...</div>
      ) : leads.length === 0 ? (
        <div className="text-center py-8 text-gray-500">Nenhum lead encontrado</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">WhatsApp</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cidade</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Consumo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">kWp</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Economia/ano</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td className="px-4 py-3 text-sm">{lead.name}</td>
                  <td className="px-4 py-3 text-sm">{formatPhone(lead.whatsapp)}</td>
                  <td className="px-4 py-3 text-sm">
                    {lead.simulation_result.city_name}
                  </td>
                  <td className="px-4 py-3 text-sm">{lead.consumption_kwh_monthly} kWh</td>
                  <td className="px-4 py-3 text-sm">{lead.simulation_result.kwp} kWp</td>
                  <td className="px-4 py-3 text-sm">
                    {formatCurrency(lead.simulation_result.annual_savings)}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {new Date(lead.created_at).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        lead.status_contacted
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {lead.status_contacted ? 'Contactado' : 'Não contactado'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() =>
                        handleStatusChange(lead.id, !lead.status_contacted)
                      }
                      className="text-blue-600 hover:text-blue-800 mr-2"
                    >
                      Alterar
                    </button>
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="text-gray-600 hover:text-gray-800"
                    >
                      Notas
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal de Notas */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Notas - {selectedLead.name}</h3>
            <textarea
              className="w-full border rounded p-2 mb-4"
              rows="4"
              defaultValue={selectedLead.notes || ''}
              id="notes-textarea"
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const notes = document.getElementById('notes-textarea').value;
                  handleNotesUpdate(selectedLead.id, notes);
                }}
                className="flex-1 bg-solar-500 text-white py-2 rounded hover:bg-solar-600"
              >
                Salvar
              </button>
              <button
                onClick={() => setSelectedLead(null)}
                className="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
