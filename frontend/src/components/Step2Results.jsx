import { useState } from 'react';
import ResultsCards from './ResultsCards';
import MonthlyChart from './MonthlyChart';
import EquipmentTable from './EquipmentTable';
import LeadCapture from './LeadCapture';
import AssumptionsDisclosure from './AssumptionsDisclosure';
import TrustBlock from './TrustBlock';
import jsPDF from 'jspdf';

export default function Step2Results({ formData, simulation, onBack }) {
  const [leadCaptured, setLeadCaptured] = useState(false);

  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text('Simulação de Energia Solar', 20, 20);

    doc.setFontSize(12);
    doc.text(`Cidade: ${simulation.city_name} - ${simulation.city_state}`, 20, 35);
    doc.text(`Consumo: ${formData.consumption_kwh_monthly} kWh/mês`, 20, 42);

    doc.setFontSize(14);
    doc.text('Resultados:', 20, 55);

    doc.setFontSize(11);
    doc.text(`Usina recomendada: ${simulation.kwp} kWp`, 20, 65);
    doc.text(`Módulos: ${simulation.modules_qty}x ${simulation.module_info.brand} ${simulation.module_info.model}`, 20, 72);
    doc.text(`Economia mensal: R$ ${simulation.avg_monthly_savings.toFixed(2)}`, 20, 79);
    doc.text(`Economia anual: R$ ${simulation.annual_savings.toFixed(2)}`, 20, 86);
    doc.text(`Payback: ${simulation.payback_years} anos`, 20, 93);

    doc.text('Inversores:', 20, 105);
    let y = 112;
    simulation.inverters_selected.forEach(inv => {
      doc.text(`- ${inv.qty}x ${inv.brand} ${inv.model} (${inv.ac_power_kw}kW)`, 25, y);
      y += 7;
    });

    doc.save('simulacao-solar.pdf');
  };

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="text-solar-600 hover:text-solar-700 font-medium"
      >
        ← Voltar
      </button>

      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Sua Simulação está Pronta!
        </h2>
        <p className="text-gray-600 mb-6">
          Veja abaixo os detalhes do sistema ideal para você
        </p>

        <ResultsCards simulation={simulation} />

        <TrustBlock />

        <MonthlyChart monthlyDetails={simulation.monthly_details} />

        <EquipmentTable simulation={simulation} />

        <AssumptionsDisclosure simulation={simulation} />

        {!leadCaptured ? (
          <>
            <LeadCapture
              formData={formData}
              simulation={simulation}
              onSuccess={() => setLeadCaptured(true)}
            />

            <div className="text-center mt-4">
              <button
                onClick={handleDownloadPDF}
                className="text-sm text-gray-600 hover:text-gray-800 underline"
              >
                Baixar PDF da simulação
              </button>
            </div>
          </>
        ) : (
          <div className="bg-green-50 border border-green-200 p-6 rounded-lg text-center">
            <div className="text-4xl mb-2">✅</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">
              Obrigado pelo seu interesse!
            </h3>
            <p className="text-green-700">
              Em breve entraremos em contato com você pelo WhatsApp.
            </p>
            <button
              onClick={handleDownloadPDF}
              className="mt-4 text-green-800 hover:text-green-900 underline font-medium"
            >
              Baixar PDF da simulação
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
