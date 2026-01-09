export default function Stepper({ currentStep, totalSteps }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-center mb-2">
        <span className="text-sm font-medium text-gray-600">
          Etapa {currentStep} de {totalSteps}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-solar-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
}
