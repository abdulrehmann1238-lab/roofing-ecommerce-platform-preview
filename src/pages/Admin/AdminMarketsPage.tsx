import { MapPin } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';

export function AdminMarketsPage() {
  const { markets, updateMarket } = useAppStore();

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#282B29]">
          Geographical Market Management
        </h1>
        <p className="text-sm text-[#777A74]">
          Manage active US states, regional labor multipliers, and tax configurations.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {markets.map((m) => (
          <div
            key={m.id}
            className="flex flex-col justify-between rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#A77C55]" />
                  <h2 className="font-heading text-lg font-bold text-[#282B29]">
                    {m.state} ({m.stateCode})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => updateMarket(m.id, { active: !m.active })}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    m.active
                      ? 'bg-[#637D69]/15 text-[#637D69]'
                      : 'bg-[#F0EFE9] text-[#777A74]'
                  }`}
                >
                  {m.active ? 'Active' : 'Inactive'}
                </button>
              </div>
              <p className="mt-2 text-xs text-[#777A74]">{m.serviceCoverage}</p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E6E3DC] pt-4 text-xs">
              <div>
                <span className="text-[#777A74]">Labor Mult.</span>
                <p className="tabular-nums font-semibold">{m.laborRateMultiplier.toFixed(2)}x</p>
              </div>
              <div>
                <span className="text-[#777A74]">Material Adj.</span>
                <p className="tabular-nums font-semibold">{m.materialAdjustmentPct}%</p>
              </div>
              <div>
                <span className="text-[#777A74]">Tax Rate</span>
                <p className="tabular-nums font-semibold">{m.taxRatePct}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
