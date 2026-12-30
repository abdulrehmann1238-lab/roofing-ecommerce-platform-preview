import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { useAppStore } from '../../store/useAppStore';
import {
  MATERIAL_OPTIONS,
  UNDERLAYMENT_OPTIONS,
  ACCESSORY_OPTIONS,
  WARRANTY_OPTIONS,
} from '../../data/catalog';
import {
  calculateProjectPricing,
  calculateMonthlyPayment,
  formatCurrency,
} from '../../services/pricingEngine';

const PLANS = [
  { id: 'promo', name: 'Promotional', months: 36, rate: 4.99 },
  { id: 'standard', name: 'Standard', months: 60, rate: 6.99 },
  { id: 'extended', name: 'Extended', months: 120, rate: 7.99 },
];

export function FinancingPage() {
  const navigate = useNavigate();
  const { property, configuration, products, pricingConfig, markets } = useAppStore();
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

  const [projectTotal, setProjectTotal] = useState(breakdown.total);
  const [downPayment, setDownPayment] = useState(Math.round(breakdown.total * 0.1));
  const [loanTerm, setLoanTerm] = useState(60);
  const [interestRate, setInterestRate] = useState(6.99);

  const principal = Math.max(0, projectTotal - downPayment);
  const calc = calculateMonthlyPayment(principal, interestRate, loanTerm);

  return (
    <HomeownerLayout>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
            Illustrative Financing
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29] sm:text-4xl">
            Flexible payment options for your home
          </h1>
          <p className="mt-2 text-sm text-[#777A74]">
            Compare illustrative monthly scenarios. Figures shown are for estimation only and are
            not actual lender offers or approved credit terms.
          </p>
        </div>

        {/* 3 Preset Options */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => {
            const res = calculateMonthlyPayment(principal, plan.rate, plan.months);
            const active = loanTerm === plan.months && interestRate === plan.rate;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => {
                  setLoanTerm(plan.months);
                  setInterestRate(plan.rate);
                }}
                className={`rounded-lg border p-6 text-left transition-all ${
                  active
                    ? 'border-[#26352F] bg-[#FFFFFF] ring-2 ring-[#26352F]/15'
                    : 'border-[#E6E3DC] bg-[#FFFFFF] hover:border-[#718476]'
                }`}
              >
                <p className="text-xs font-semibold tracking-wider text-[#A77C55] uppercase">
                  {plan.name} · {plan.months} Months
                </p>
                <p className="tabular-nums mt-2 text-3xl font-bold text-[#26352F]">
                  {formatCurrency(Math.round(res.monthlyPayment))}
                  <span className="text-sm font-normal text-[#777A74]">/mo</span>
                </p>
                <p className="mt-1 text-xs text-[#777A74]">
                  {plan.rate}% APR (Illustrative)
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Calculator */}
        <div className="grid gap-8 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-lg font-bold text-[#282B29]">
              Payment Calculator
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#777A74]">
                  Project Total ($)
                </label>
                <input
                  type="number"
                  value={projectTotal}
                  onChange={(e) => setProjectTotal(Number(e.target.value))}
                  className="tabular-nums mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#777A74]">
                  Down Payment ($)
                </label>
                <input
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="tabular-nums mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#777A74]">
                  Loan Term (Months)
                </label>
                <select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
                >
                  <option value={36}>36 Months (3 Years)</option>
                  <option value={60}>60 Months (5 Years)</option>
                  <option value={120}>120 Months (10 Years)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#777A74]">
                  Interest Rate (% APR)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="tabular-nums mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#A77C55] uppercase">
                Estimated Monthly Payment
              </p>
              <p className="tabular-nums mt-2 text-4xl font-bold text-[#26352F]">
                {formatCurrency(Math.round(calc.monthlyPayment))}
                <span className="text-sm font-normal text-[#777A74]">/mo</span>
              </p>
              <div className="mt-4 space-y-2 border-t border-[#E6E3DC] pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Financed Principal</span>
                  <span className="tabular-nums font-medium">{formatCurrency(principal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777A74]">Total Interest</span>
                  <span className="tabular-nums font-medium">
                    {formatCurrency(Math.round(calc.totalInterest))}
                  </span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total Payable</span>
                  <span className="tabular-nums">
                    {formatCurrency(Math.round(calc.totalPayable))}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-5 py-3 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-[#777A74]">
          <Info className="h-4 w-4 shrink-0 text-[#A77C55]" />
          <span>
            All financing figures are illustrative calculations only and do not represent a credit
            offer or pre-approval.
          </span>
        </div>
      </div>
    </HomeownerLayout>
  );
}
