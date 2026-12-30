import { useNavigate } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { JourneyProgress } from '../../components/JourneyProgress';
import { useAppStore } from '../../store/useAppStore';
import {
  MATERIAL_OPTIONS,
  UNDERLAYMENT_OPTIONS,
  ACCESSORY_OPTIONS,
  WARRANTY_OPTIONS,
} from '../../data/catalog';
import { calculateProjectPricing, formatCurrency } from '../../services/pricingEngine';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { property, setProperty, customer, setCustomer, configuration, products, pricingConfig, markets } =
    useAppStore();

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

  const selectedProduct = products.find((p) => p.id === configuration.productId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/contract');
  };

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={6} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
            Step 6 · Project Checkout
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29]">
            Customer &amp; installation details
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">
                1. Customer Details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">First Name</label>
                  <input
                    required
                    type="text"
                    value={customer.firstName}
                    onChange={(e) => setCustomer({ firstName: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">Last Name</label>
                  <input
                    required
                    type="text"
                    value={customer.lastName}
                    onChange={(e) => setCustomer({ lastName: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">Email</label>
                  <input
                    required
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ email: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">Phone</label>
                  <input
                    required
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ phone: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">
                2. Property Verification
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#777A74]">Street Address</label>
                  <input
                    required
                    type="text"
                    value={property.street}
                    onChange={(e) => setProperty({ street: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">City</label>
                  <input
                    required
                    type="text"
                    value={property.city}
                    onChange={(e) => setProperty({ city: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#777A74]">State</label>
                    <input
                      required
                      type="text"
                      value={property.state}
                      onChange={(e) => setProperty({ state: e.target.value })}
                      className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#777A74]">ZIP</label>
                    <input
                      required
                      type="text"
                      value={property.zip}
                      onChange={(e) => setProperty({ zip: e.target.value })}
                      className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">
                3. Installation Preferences
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">
                    Preferred Installation Month
                  </label>
                  <select
                    value={customer.preferredMonth}
                    onChange={(e) => setCustomer({ preferredMonth: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  >
                    <option>January 2027</option>
                    <option>February 2027</option>
                    <option>March 2027</option>
                    <option>April 2027</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">
                    Contact Preference
                  </label>
                  <select
                    value={customer.contactPreference}
                    onChange={(e) =>
                      setCustomer({
                        contactPreference: e.target.value as 'Email' | 'Phone' | 'Text',
                      })
                    }
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  >
                    <option value="Email">Email</option>
                    <option value="Phone">Phone</option>
                    <option value="Text">Text</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#777A74]">
                    Additional Notes (Gate code, pets, etc.)
                  </label>
                  <textarea
                    rows={3}
                    value={customer.notes}
                    onChange={(e) => setCustomer({ notes: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h3 className="font-heading text-base font-bold text-[#282B29]">
                Deposit &amp; Review
              </h3>
              <p className="mt-2 text-xs text-[#777A74]">{selectedProduct?.name}</p>
              <div className="mt-4 space-y-2.5 border-b border-[#E6E3DC] pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Project Total</span>
                  <span className="tabular-nums font-semibold">
                    {formatCurrency(breakdown.total)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Deposit ({pricingConfig.depositPct}%)</span>
                  <span className="tabular-nums font-bold text-[#26352F]">
                    {formatCurrency(breakdown.depositAmount)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-md bg-[#F0EFE9] p-3 text-xs text-[#777A74]">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#637D69]" />
                <span>
                  Demo mode: no real payment information is collected or charged.
                </span>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-5 py-3.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
              >
                Continue to Contract
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </HomeownerLayout>
  );
}
