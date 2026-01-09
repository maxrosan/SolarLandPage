export default function EquipmentTable({ simulation }) {
  const { module_info, modules_qty, inverters_selected } = simulation;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Equipamentos Estimados</h3>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Marca/Modelo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Especificação
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantidade
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                Módulos Fotovoltaicos
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {module_info.brand}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {module_info.model} ({module_info.power_w}W)
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {modules_qty}
              </td>
            </tr>

            {inverters_selected.map((inv, idx) => (
              <tr key={idx}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Inversor
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {inv.brand}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {inv.model} ({inv.ac_power_kw}kW)
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {inv.qty}
                </td>
              </tr>
            ))}

            <tr>
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                Estrutura de Fixação
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                A definir no projeto
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                Alumínio ou aço galvanizado
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                1 conjunto
              </td>
            </tr>

            <tr>
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                Cabos e Conectores
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                A definir no projeto
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                Cabos fotovoltaicos 4/6mm²
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                Conforme necessário
              </td>
            </tr>

            <tr>
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                Proteções
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                A definir no projeto
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                DPS, disjuntores, string box
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                Conforme projeto
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-gray-500">
        * Equipamentos sujeitos a alterações conforme disponibilidade e projeto executivo final.
      </p>
    </div>
  );
}
