import { useState } from 'react';
import { publicApi } from '../api/publicApi';
import { formatNumber } from '../utils/formatters';

export default function LeadCapture({ formData, simulation, onSuccess }) {
  const [leadData, setLeadData] = useState({
    name: '',
    whatsapp: '',
    lgpd: false,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!leadData.lgpd) {
      alert('Você precisa aceitar os termos de privacidade');
      return;
    }

    setLoading(true);

    try {
      await publicApi.createLead({
        name: leadData.name,
        whatsapp: leadData.whatsapp,
        city_id: formData.city_id,
        consumption_kwh_monthly: formData.consumption_kwh_monthly,
        simulation_result: simulation,
      });

      // Construir mensagem WhatsApp
      const city = simulation.city_name;
      const consumption = formData.consumption_kwh_monthly;
      const kwp = simulation.kwp;
      const modules = simulation.modules_qty;
      const moduleModel = simulation.module_info.model;
      const inverters = simulation.inverters_selected
        .map(inv => `${inv.qty}x ${inv.brand} ${inv.model}`)
        .join(', ');
      const savings = formatNumber(simulation.annual_savings, 0);

      const message = encodeURIComponent(
        `Olá! Simulei em ${city} com ${consumption} kWh/mês.\n\n` +
        `Usina estimada: ${kwp} kWp\n` +
        `${modules} módulos ${moduleModel}\n` +
        `Inversores: ${inverters}\n\n` +
        `Economia anual estimada: R$ ${savings}\n\n` +
        `Nome: ${leadData.name}\n` +
        `WhatsApp: ${leadData.whatsapp}\n\n` +
        `Quero receber uma proposta!`
      );

      // Número da empresa Sol Prime
      const companyWhatsApp = '5584319035529'; // +55 84 3190-3529
      const whatsappUrl = `https://wa.me/${companyWhatsApp}?text=${message}`;

      // Chamar webhook n8n (não bloqueia o fluxo se falhar)
      try {
        const phoneClean = leadData.whatsapp.replace(/\D/g, '');
        const phoneWithCountry = phoneClean.startsWith('55') ? phoneClean : `55${phoneClean}`;

        const webhookUrl = `https://botai-n8n.uuclvw.easypanel.host/webhook/7d39cb7d-5734-40da-8d3b-7bf52ab11a57?nome=${encodeURIComponent(leadData.name)}&telefone=${phoneWithCountry}`;

        // Chamada assíncrona que não bloqueia
        fetch(webhookUrl, { method: 'GET', mode: 'no-cors' }).catch(err => {
          console.log('Webhook n8n chamado (no-cors):', err);
        });
      } catch (webhookError) {
        console.log('Erro ao chamar webhook n8n:', webhookError);
      }

      onSuccess();
      window.open(whatsappUrl, '_blank');

    } catch (error) {
      console.error('Erro ao salvar lead:', error);
      alert('Erro ao salvar seus dados. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Receba sua proposta personalizada
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Nome completo *
          </label>
          <input
            id="name"
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solar-500 focus:border-transparent"
            value={leadData.name}
            onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
            required
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-1">
            WhatsApp (com DDD) *
          </label>
          <input
            id="whatsapp"
            type="tel"
            placeholder="(00) 00000-0000"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solar-500 focus:border-transparent"
            value={leadData.whatsapp}
            onChange={(e) => setLeadData({ ...leadData, whatsapp: e.target.value })}
            required
          />
        </div>

        <div className="flex items-start">
          <input
            id="lgpd"
            type="checkbox"
            className="mt-1 mr-2"
            checked={leadData.lgpd}
            onChange={(e) => setLeadData({ ...leadData, lgpd: e.target.checked })}
            required
          />
          <label htmlFor="lgpd" className="text-xs text-gray-600">
            Aceito receber contato com proposta comercial e estou ciente que meus dados serão
            tratados conforme a LGPD (Lei Geral de Proteção de Dados).
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Enviando...' : 'Receber proposta no WhatsApp'}
        </button>
      </form>
    </div>
  );
}
