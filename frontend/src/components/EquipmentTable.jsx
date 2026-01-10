export default function EquipmentTable({ simulation }) {
  const { module_info, modules_qty, inverters_selected } = simulation;

  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-6 md:mb-8">
      <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">Equipamentos Estimados</h3>

      <div className="overflow-x-auto -mx-4 md:mx-0">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 md:px-6 py-2 md:py-3 text-left text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-3 md:px-6 py-2 md:py-3 text-left text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">
                Marca/Modelo
              </th>
              <th className="px-3 md:px-6 py-2 md:py-3 text-left text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">
                Especificação
              </th>
              <th className="px-3 md:px-6 py-2 md:py-3 text-left text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">
                Qtd
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm font-medium text-gray-900">
                Módulos FV
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                {module_info.brand}
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                {module_info.model} ({module_info.power_w}W)
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                {modules_qty}
              </td>
            </tr>

            {inverters_selected.map((inv, idx) => (
              <tr key={idx}>
                <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm font-medium text-gray-900">
                  Inversor
                </td>
                <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                  {inv.brand}
                </td>
                <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                  {inv.model} ({inv.ac_power_kw}kW)
                </td>
                <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                  {inv.qty}
                </td>
              </tr>
            ))}

            <tr>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm font-medium text-gray-900">
                Estrutura
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                A definir
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                Alumínio/aço
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                1 conj.
              </td>
            </tr>

            <tr>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm font-medium text-gray-900">
                Cabos
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                A definir
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                Cabos FV 4/6mm²
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                Conf. nec.
              </td>
            </tr>

            <tr>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm font-medium text-gray-900">
                Proteções
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                A definir
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                DPS, disjuntores
              </td>
              <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-500">
                Conf. proj.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-3 md:mt-4 text-[10px] md:text-xs text-gray-500 px-4 md:px-0">
        * Equipamentos sujeitos a alterações conforme disponibilidade e projeto executivo final.
      </p>
    </div>
  );
}
