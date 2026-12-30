import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ArrowRight, Edit3, Bookmark } from 'lucide-react';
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

export function CartPage() {
  const navigate = useNavigate();
  const {
    property,
    configuration,
    toggleAccessory,
    saveConfiguration,
    products,
    pricingConfig,
    markets,
  } = useAppStore();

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

  const material = MATERIAL_OPTIONS.find((m) => m.id === configuration.materialId);
  const manufacturer = MANUFACTURERS.find((m) => m.id === configuration.manufacturerId);
  const product = products.find((p) => p.id === configuration.productId);
  const color = COLOR_SWATCHES.find((c) => c.id === configuration.colorId);
  const underlayment = UNDERLAYMENT_OPTIONS.find((u) => u.id === configuration.underlaymentId);
  const warranty = WARRANTY_OPTIONS.find((w) => w.id === configuration.warrantyId);
  const selectedAccessories = ACCESSORY_OPTIONS.filter((a) =>
    configuration.accessoryIds.includes(a.id)
  );

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={5} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Step 5 · Project Cart
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29]">
              Review your roofing project
            </h1>
          </div>
          <Link
            to="/configure"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#26352F] hover:text-[#A77C55]"
          >
            <Edit3 className="h-4 w-4" />
            Edit Configuration
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="flex flex-col gap-5 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 sm:flex-row">
              <img
                src={property.image}
                alt={property.address}
                className="h-32 w-full rounded-md object-cover sm:w-44"
              />
              <div className="flex-1">
                <p className="text-xs font-semibold tracking-wider text-[#A77C55] uppercase">
                  Property &amp; System
                </p>
                <h2 className="mt-1 font-heading text-lg font-bold text-[#282B29]">
                  {property.address}
                </h2>
                <p className="mt-1 text-xs text-[#777A74]">
                  Roof Area: <span className="tabular-nums font-semibold">{property.roofAreaSqFt.toLocaleString()} sq. ft.</span> · Pitch {property.roofPitch}
                </p>
                <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-[#777A74]">Material:</span>{' '}
                    <span className="font-medium">{material?.name}</span>
                  </div>
                  <div>
                    <span className="text-[#777A74]">Manufacturer:</span>{' '}
                    <span className="font-medium">{manufacturer?.name}</span>
                  </div>
                  <div>
                    <span className="text-[#777A74]">Product:</span>{' '}
                    <span className="font-medium">{product?.name}</span>
                  </div>
                  <div>
                    <span className="text-[#777A74]">Color:</span>{' '}
                    <span className="font-medium">{color?.name}</span>
                  </div>
                  <div>
                    <span className="text-[#777A74]">Underlayment:</span>{' '}
                    <span className="font-medium">{underlayment?.name}</span>
                  </div>
                  <div>
                    <span className="text-[#777A74]">Warranty:</span>{' '}
                    <span className="font-medium">{warranty?.name}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h3 className="font-heading text-base font-bold text-[#282B29]">
                Selected Accessories ({selectedAccessories.length})
              </h3>
              {selectedAccessories.length === 0 ? (
                <p className="mt-3 text-sm text-[#777A74]">No optional accessories selected.</p>
              ) : (
                <div className="mt-4 divide-y divide-[#E6E3DC]">
                  {selectedAccessories.map((acc) => (
                    <div key={acc.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <p className="font-medium text-[#282B29]">{acc.name}</p>
                        <p className="text-xs text-[#777A74]">{acc.description}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="tabular-nums font-semibold text-[#26352F]">
                          {formatCurrency(acc.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleAccessory(acc.id)}
                          className="text-[#777A74] hover:text-[#B65D54]"
                          aria-label={`Remove ${acc.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h3 className="font-heading text-base font-bold text-[#282B29]">Order Summary</h3>
              <div className="mt-4 space-y-2.5 border-b border-[#E6E3DC] pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Base Installation</span>
                  <span className="tabular-nums">{formatCurrency(breakdown.baseInstallation)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Product Upgrade</span>
                  <span className="tabular-nums">{formatCurrency(breakdown.materialUpgrade)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Underlayment</span>
                  <span className="tabular-nums">{formatCurrency(breakdown.underlayment)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Accessories</span>
                  <span className="tabular-nums">{formatCurrency(breakdown.accessories)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Warranty</span>
                  <span className="tabular-nums">{formatCurrency(breakdown.warranty)}</span>
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[#282B29]">Project Total</span>
                <span className="tabular-nums text-2xl font-bold text-[#26352F]">
                  {formatCurrency(breakdown.total)}
                </span>
              </div>
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-5 py-3.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/financing')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#26352F] px-5 py-3 text-sm font-semibold text-[#26352F] hover:bg-[#F0EFE9]"
                >
                  Explore Financing
                </button>
                <button
                  type="button"
                  onClick={saveConfiguration}
                  className="inline-flex w-full items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#777A74] hover:text-[#282B29]"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  Save Configuration
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
