import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';

export function AdminLaborPage() {
  const { pricingConfig, updateLaborRates } = useAppStore();
  const rates = pricingConfig.laborRates;

  const rows: { key: keyof typeof rates; label: string; desc: string }[] = [
    { key: 'standardInstallation', label: 'Standard Installation', desc: 'Asphalt shingle crew rate per sq ft' },
    { key: 'metalInstallation', label: 'Metal Roofing Installation', desc: 'Standing seam & metal panel rate per sq ft' },
    { key: 'tileInstallation', label: 'Tile Roofing Installation', desc: 'Clay & concrete tile rate per sq ft' },
    { key: 'roofRemoval', label: 'Existing Roof Removal', desc: 'Tear-off labor per sq ft' },
    { key: 'disposal', label: 'Disposal & Haul-Away', desc: 'Dumpster & landfill fees per sq ft' },
    { key: 'steepPitchAdjustment', label: 'Steep-Pitch Adjustment', desc: '7/12 pitch and above surcharge per sq ft' },
    { key: 'complexRoofAdjustment', label: 'Complex-Roof Adjustment', desc: 'Multi-valley & dormer surcharge per sq ft' },
  ];

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#282B29]">Labor Rate Management</h1>
        <p className="text-sm text-[#777A74]">Configure per-square-foot installation and tear-off rates.</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#E6E3DC] bg-[#FFFFFF]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E6E3DC] bg-[#F7F6F2] text-xs text-[#777A74]">
              <th className="px-4 py-3 font-medium">Rate Category</th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 font-medium">Rate ($ / sq. ft.)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E3DC]">
            {rows.map((r) => (
              <tr key={r.key}>
                <td className="px-4 py-3 font-semibold text-[#282B29]">{r.label}</td>
                <td className="px-4 py-3 text-[#777A74]">{r.desc}</td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    step="0.05"
                    value={rates[r.key]}
                    onChange={(e) => updateLaborRates({ [r.key]: Number(e.target.value) })}
                    className="tabular-nums w-28 rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-1.5 text-sm font-semibold"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
