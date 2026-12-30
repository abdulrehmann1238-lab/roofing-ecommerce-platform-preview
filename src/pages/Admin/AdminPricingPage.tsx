import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';
import { formatCurrency } from '../../services/pricingEngine';

export function AdminPricingPage() {
  const { pricingConfig, updatePricingConfig, property } = useAppStore();

  const sampleBase = Math.round(property.roofAreaSqFt * pricingConfig.basePricePerSqFt);

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#282B29]">Pricing Management</h1>
        <p className="text-sm text-[#777A74]">
          Adjustments made here immediately recalculate homeowner estimates.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#777A74]">
                Base Price per Sq. Ft. ($)
              </label>
              <input
                type="number"
                step="0.05"
                value={pricingConfig.basePricePerSqFt}
                onChange={(e) =>
                  updatePricingConfig({ basePricePerSqFt: Number(e.target.value) })
                }
                className="tabular-nums mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#777A74]">Waste Factor (%)</label>
              <input
                type="number"
                value={pricingConfig.wasteFactorPct}
                onChange={(e) => updatePricingConfig({ wasteFactorPct: Number(e.target.value) })}
                className="tabular-nums mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#777A74]">Default Tax Rate (%)</label>
              <input
                type="number"
                step="0.25"
                value={pricingConfig.taxRatePct}
                onChange={(e) => updatePricingConfig({ taxRatePct: Number(e.target.value) })}
                className="tabular-nums mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#777A74]">
                Deposit Percentage (%)
              </label>
              <input
                type="number"
                value={pricingConfig.depositPct}
                onChange={(e) => updatePricingConfig({ depositPct: Number(e.target.value) })}
                className="tabular-nums mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
              />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 lg:col-span-5">
          <p className="text-xs font-semibold tracking-wider text-[#A77C55] uppercase">
            Live Pricing Preview
          </p>
          <p className="mt-1 text-xs text-[#777A74]">
            Based on {property.roofAreaSqFt.toLocaleString()} sq. ft. ({property.address})
          </p>
          <p className="tabular-nums mt-4 text-3xl font-bold text-[#26352F]">
            {formatCurrency(sampleBase)}
          </p>
          <p className="mt-1 text-xs text-[#777A74]">Base installation before upgrades</p>
        </div>
      </div>
    </AdminLayout>
  );
}
