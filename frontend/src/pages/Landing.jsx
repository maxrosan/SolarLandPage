import { useState, useEffect } from 'react';
import Stepper from '../components/Stepper';
import Step1Form from '../components/Step1Form';
import Step2Results from '../components/Step2Results';

export default function Landing() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(null);
  const [simulation, setSimulation] = useState(null);

  // Carregar dados salvos do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('solar_simulation');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setFormData(data.formData);
        setSimulation(data.simulation);
        setCurrentStep(2);
      } catch (error) {
        console.error('Erro ao carregar dados salvos:', error);
      }
    }
  }, []);

  const handleStep1Submit = (data, result) => {
    setFormData(data);
    setSimulation(result);
    setCurrentStep(2);

    // Salvar no localStorage
    localStorage.setItem('solar_simulation', JSON.stringify({
      formData: data,
      simulation: result,
    }));
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-solar-50 via-white to-solar-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            <img 
              src="/sol-prime-azul-2.png" 
              alt="Sol Prime" 
              className="h-24 md:h-32 object-contain"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <Stepper currentStep={currentStep} totalSteps={2} />

          {currentStep === 1 && (
            <>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  Descubra quanto você pode economizar
                </h2>
                <p className="text-gray-600">
                  Preencha os dados abaixo para calcular sua economia com energia solar
                </p>
              </div>

              <Step1Form
                onSubmit={handleStep1Submit}
                initialData={formData}
              />
            </>
          )}

          {currentStep === 2 && simulation && (
            <Step2Results
              formData={formData}
              simulation={simulation}
              onBack={handleBack}
            />
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-sm text-gray-500">
          <p>© 2026 Solar Landing Page. Todos os direitos reservados.</p>
        </footer>
      </main>
    </div>
  );
}
