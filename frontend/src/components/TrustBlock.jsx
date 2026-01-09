export default function TrustBlock() {
  return (
    <div className="bg-gradient-to-r from-solar-500 to-solar-600 p-8 rounded-lg text-white mb-6">
      <h3 className="text-2xl font-bold mb-4">Por que escolher energia solar?</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-4xl mb-2">💰</div>
          <h4 className="font-semibold mb-1">Economia Garantida</h4>
          <p className="text-sm opacity-90">
            Reduza até 95% da sua conta de luz e proteja-se contra aumentos de tarifa
          </p>
        </div>

        <div>
          <div className="text-4xl mb-2">🌱</div>
          <h4 className="font-semibold mb-1">Sustentável</h4>
          <p className="text-sm opacity-90">
            Energia limpa e renovável, contribuindo para um planeta mais saudável
          </p>
        </div>

        <div>
          <div className="text-4xl mb-2">📈</div>
          <h4 className="font-semibold mb-1">Valorização</h4>
          <p className="text-sm opacity-90">
            Aumenta o valor do seu imóvel em até 15%
          </p>
        </div>
      </div>
    </div>
  );
}
