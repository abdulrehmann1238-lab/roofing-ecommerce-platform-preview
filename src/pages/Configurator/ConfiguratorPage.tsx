import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, RotateCcw, Bookmark, ArrowRight, ShieldCheck } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { JourneyProgress } from '../../components/JourneyProgress';
import { useAppStore } from '../../store/useAppStore';
import {
  MATERIAL_OPTIONS,
  MANUFACTURERS,
  COLOR_SWATCHES,
  UNDERLAYMENT_OPTIONS,
  ACCESSORY_OPTIONS,
  WARRANTY_OPTIONS,
} from '../../data/catalog';
import { calculateProjectPricing, formatCurrency } from '../../services/pricingEngine';
import type { MaterialCategory } from '../../types';

export function ConfiguratorPage() {
  const navigate = useNavigate();
  const {
    property,
    configuration,
    setConfiguration,
    selectMaterialCategory,
    toggleAccessory,
    resetConfiguration,
    saveConfiguration,
    products,
    pricingConfig,
    markets,
  } = useAppStore();

  const [savedToast, setSavedToast] = useState(false);

  const activeMarket = markets.find((m) => m.stateCode === property.state && m.active);
  const breakdown = calculateProjectPricing({
    roofAreaSqFt: property.roofAreaSqFt,
    config: configuration,
    pricingConfig,
    materials: MATERIAL_OPTIONS,
    products,
    underlayments: UNDERLAYMENT_OPTIONS,
    accessories: ACCESSORY_OPTIONS,
    warranties: WARRANTY_OPTIONS,
    market: activeMarket,
  });

  const categoryMaterials = MATERIAL_OPTIONS.filter(
    (m) => m.category === configuration.materialCategory
  );
  const availableProducts = products.filter(
    (p) => p.enabled && p.category === configuration.materialCategory
  );
  const selectedProduct =
    products.find((p) => p.id === configuration.productId) || availableProducts[0];
  const selectedColor =
    COLOR_SWATCHES.find((c) => c.id === configuration.colorId) || COLOR_SWATCHES[0];

  const handleSave = () => {
    saveConfiguration();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={3} />
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Step 3 · Roofing Configurator
            </p>
            <h1 className="mt-1 font-heading text-2xl font-bold text-[#282B29] sm:text-3xl">
              Customize your roofing system
            </h1>
          </div>
          <p className="text-xs text-[#777A74]">
            {property.address} · <span className="tabular-nums font-semibold">{property.roofAreaSqFt.toLocaleString()} sq. ft.</span>
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT: Property & Product Preview */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-4">
              <div className="overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#FFFFFF]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE8E1]">
                  <img
                    src={selectedProduct?.image || property.image}
                    alt={selectedProduct?.name || 'Roof preview'}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div
                    className="absolute inset-0 mix-blend-multiply opacity-20 transition-colors duration-300"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-md bg-[#282B29]/85 px-3 py-1.5 text-xs text-[#F7F6F2]">
                    <span
                      className="h-3 w-3 rounded-full border border-[#FFFFFF]/40"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    <span>{selectedColor.name}</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-wider text-[#A77C55] uppercase">
                    Selected System
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-[#282B29]">
                    {selectedProduct?.name || 'Custom Roofing System'}
                  </h3>
                  <p className="mt-1 text-xs text-[#777A74]">{selectedProduct?.description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: Customization Controls */}
          <div className="space-y-8 lg:col-span-5">
            {/* 1. Material Category */}
            <section className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">
                1. Roofing Material
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {(['asphalt', 'metal', 'tile'] as MaterialCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => selectMaterialCategory(cat)}
                    className={`rounded-md border px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      configuration.materialCategory === cat
                        ? 'border-[#26352F] bg-[#26352F] text-[#F7F6F2]'
                        : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#282B29] hover:border-[#718476]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="mt-4 space-y-2.5">
                {categoryMaterials.map((mat) => {
                  const active = configuration.materialId === mat.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setConfiguration({ materialId: mat.id })}
                      className={`flex w-full items-center justify-between rounded-md border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#26352F] bg-[#26352F]/5'
                          : 'border-[#E6E3DC] hover:border-[#718476]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#282B29]">{mat.name}</p>
                        <p className="text-xs text-[#777A74]">{mat.subtitle} · {mat.lifespan}</p>
                      </div>
                      <span className="tabular-nums text-xs font-semibold text-[#26352F]">
                        ${mat.baseRatePerSqFt.toFixed(2)}/sq ft
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 2. Manufacturer & Product */}
            <section className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">
                2. Manufacturer &amp; Product
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {MANUFACTURERS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setConfiguration({ manufacturerId: m.id })}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      configuration.manufacturerId === m.id
                        ? 'border-[#26352F] bg-[#26352F] text-[#F7F6F2]'
                        : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#282B29]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
              <div className="mt-4 space-y-3">
                {availableProducts.map((prod) => {
                  const active = configuration.productId === prod.id;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() =>
                        setConfiguration({
                          productId: prod.id,
                          manufacturerId: prod.manufacturerId,
                        })
                      }
                      className={`flex w-full items-start justify-between rounded-md border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#26352F] bg-[#26352F]/5'
                          : 'border-[#E6E3DC] hover:border-[#718476]'
                      }`}
                    >
                      <div className="pr-4">
                        <p className="text-sm font-semibold text-[#282B29]">{prod.name}</p>
                        <p className="mt-1 text-xs text-[#777A74]">{prod.description}</p>
                        <p className="mt-2 text-[11px] font-medium text-[#718476]">
                          Warranty: {prod.warrantyLabel}
                        </p>
                      </div>
                      <span className="tabular-nums shrink-0 text-sm font-bold text-[#26352F]">
                        +{formatCurrency(prod.priceAdjustment)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 3. Color Swatches */}
            <section className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">3. Roof Color</h2>
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-7">
                {COLOR_SWATCHES.map((swatch) => {
                  const active = configuration.colorId === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      title={swatch.name}
                      onClick={() => setConfiguration({ colorId: swatch.id })}
                      className="group flex flex-col items-center gap-1.5"
                    >
                      <span
                        className={`h-10 w-10 rounded-full border-2 transition-transform group-hover:scale-105 ${
                          active ? 'border-[#A77C55] ring-2 ring-[#A77C55]/30' : 'border-[#E6E3DC]'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="text-[11px] font-medium text-[#282B29]">{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Underlayment */}
            <section className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">4. Underlayment</h2>
              <div className="mt-4 space-y-2.5">
                {UNDERLAYMENT_OPTIONS.map((u) => {
                  const active = configuration.underlaymentId === u.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setConfiguration({ underlaymentId: u.id })}
                      className={`flex w-full items-center justify-between rounded-md border p-3.5 text-left ${
                        active ? 'border-[#26352F] bg-[#26352F]/5' : 'border-[#E6E3DC]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#282B29]">{u.name}</p>
                        <p className="text-xs text-[#777A74]">{u.description}</p>
                      </div>
                      <span className="tabular-nums text-xs font-bold text-[#26352F]">
                        {u.priceAdjustment === 0 ? 'Included' : `+${formatCurrency(u.priceAdjustment)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 5. Accessories */}
            <section className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">5. Accessories</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ACCESSORY_OPTIONS.map((acc) => {
                  const active = configuration.accessoryIds.includes(acc.id);
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => toggleAccessory(acc.id)}
                      className={`flex items-start justify-between rounded-md border p-3.5 text-left transition-colors ${
                        active ? 'border-[#26352F] bg-[#26352F]/5' : 'border-[#E6E3DC]'
                      }`}
                    >
                      <div className="pr-2">
                        <p className="text-sm font-semibold text-[#282B29]">{acc.name}</p>
                        <p className="mt-0.5 text-xs text-[#777A74]">{acc.description}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="tabular-nums text-xs font-bold text-[#26352F]">
                          +{formatCurrency(acc.price)}
                        </span>
                        {active && <Check className="h-4 w-4 text-[#637D69]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 6. Warranty */}
            <section className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">
                6. Warranty Coverage
              </h2>
              <div className="mt-4 space-y-2.5">
                {WARRANTY_OPTIONS.map((w) => {
                  const active = configuration.warrantyId === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setConfiguration({ warrantyId: w.id })}
                      className={`flex w-full items-center justify-between rounded-md border p-3.5 text-left ${
                        active ? 'border-[#26352F] bg-[#26352F]/5' : 'border-[#E6E3DC]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#282B29]">
                          {w.name} <span className="text-xs font-normal text-[#718476]">({w.duration})</span>
                        </p>
                        <p className="text-xs text-[#777A74]">{w.description}</p>
                      </div>
                      <span className="tabular-nums text-xs font-bold text-[#26352F]">
                        {w.price === 0 ? 'Included' : `+${formatCurrency(w.price)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* RIGHT: Sticky Dynamic Pricing Panel */}
          <div className="lg:col-span-3">
            <div className="sticky top-24 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 shadow-sm">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#A77C55] uppercase">
                Live Estimate (Illustrative)
              </p>
              <div className="mt-2 flex items-baseline justify-between border-b border-[#E6E3DC] pb-4">
                <span className="text-sm text-[#777A74]">Project Total</span>
                <span className="tabular-nums text-3xl font-bold text-[#26352F]">
                  {formatCurrency(breakdown.total)}
                </span>
              </div>

              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Base Installation</span>
                  <span className="tabular-nums font-medium">
                    {formatCurrency(breakdown.baseInstallation)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Product Upgrade</span>
                  <span className="tabular-nums font-medium">
                    {formatCurrency(breakdown.materialUpgrade)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Underlayment</span>
                  <span className="tabular-nums font-medium">
                    {formatCurrency(breakdown.underlayment)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Accessories ({configuration.accessoryIds.length})</span>
                  <span className="tabular-nums font-medium">
                    {formatCurrency(breakdown.accessories)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Warranty</span>
                  <span className="tabular-nums font-medium">
                    {formatCurrency(breakdown.warranty)}
                  </span>
                </div>
                {breakdown.regionalAdjustment !== 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#777A74]">Regional Adjustment</span>
                    <span className="tabular-nums font-medium">
                      {formatCurrency(breakdown.regionalAdjustment)}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => navigate('/visualizer')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-4 py-3 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
                >
                  Continue to Visualizer
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E6E3DC] px-3 py-2 text-xs font-semibold text-[#282B29] hover:bg-[#F0EFE9]"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    {savedToast ? 'Saved!' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={resetConfiguration}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E6E3DC] px-3 py-2 text-xs font-semibold text-[#777A74] hover:bg-[#F0EFE9]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-[#777A74]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#637D69]" />
                <span>Includes tear-off, disposal &amp; 10% deposit reservation option.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
