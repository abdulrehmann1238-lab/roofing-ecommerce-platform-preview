import type {
  RoofingConfiguration,
  PricingConfig,
  RoofingProduct,
  MaterialOption,
  UnderlaymentOption,
  AccessoryOption,
  WarrantyOption,
  MarketConfig,
  PriceBreakdown,
} from '../types';

export function calculateProjectPricing(params: {
  roofAreaSqFt: number;
  config: RoofingConfiguration;
  pricingConfig: PricingConfig;
  materials: MaterialOption[];
  products: RoofingProduct[];
  underlayments: UnderlaymentOption[];
  accessories: AccessoryOption[];
  warranties: WarrantyOption[];
  market?: MarketConfig;
}): PriceBreakdown {
  const {
    roofAreaSqFt,
    config,
    pricingConfig,
    materials,
    products,
    underlayments,
    accessories,
    warranties,
    market,
  } = params;

  const selectedMaterial = materials.find((m) => m.id === config.materialId) || materials[0];
  const selectedProduct = products.find((p) => p.id === config.productId);
  const selectedUnderlayment =
    underlayments.find((u) => u.id === config.underlaymentId) || underlayments[0];
  const selectedWarranty = warranties.find((w) => w.id === config.warrantyId) || warranties[0];

  // Base installation scales with roof area and material base rate
  const effectiveBaseRate =
    selectedMaterial?.category === 'asphalt' && selectedMaterial.id === 'arch-shingles'
      ? pricingConfig.basePricePerSqFt
      : selectedMaterial?.baseRatePerSqFt ?? pricingConfig.basePricePerSqFt;

  const baseInstallation = Math.round(roofAreaSqFt * effectiveBaseRate);

  const materialUpgrade = selectedProduct ? selectedProduct.priceAdjustment : 0;
  const underlayment = selectedUnderlayment ? selectedUnderlayment.priceAdjustment : 0;

  const accessoriesTotal = config.accessoryIds.reduce((sum, id) => {
    const acc = accessories.find((a) => a.id === id);
    return sum + (acc ? acc.price : 0);
  }, 0);

  const warranty = selectedWarranty ? selectedWarranty.price : 0;

  const subtotalBeforeMarket =
    baseInstallation + materialUpgrade + underlayment + accessoriesTotal + warranty;

  const regionalMultiplier = market ? market.laborRateMultiplier - 1 : 0;
  const regionalAdjustment = Math.round(subtotalBeforeMarket * regionalMultiplier);

  const taxRate = market ? market.taxRatePct : pricingConfig.taxRatePct;
  const tax = Math.round((subtotalBeforeMarket + regionalAdjustment) * (taxRate / 100));

  const total = Math.max(0, subtotalBeforeMarket + regionalAdjustment + tax);
  const depositAmount = Math.round(total * (pricingConfig.depositPct / 100));

  return {
    baseInstallation,
    materialUpgrade,
    underlayment,
    accessories: accessoriesTotal,
    warranty,
    regionalAdjustment,
    tax,
    total,
    depositAmount,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateMonthlyPayment(
  principal: number,
  annualRatePct: number,
  months: number
): { monthlyPayment: number; totalInterest: number; totalPayable: number } {
  if (principal <= 0 || months <= 0) {
    return { monthlyPayment: 0, totalInterest: 0, totalPayable: 0 };
  }
  if (annualRatePct <= 0) {
    const monthlyPayment = principal / months;
    return {
      monthlyPayment,
      totalInterest: 0,
      totalPayable: principal,
    };
  }
  const monthlyRate = annualRatePct / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyPayment = (principal * (monthlyRate * factor)) / (factor - 1);
  const totalPayable = monthlyPayment * months;
  const totalInterest = totalPayable - principal;

  return {
    monthlyPayment,
    totalInterest,
    totalPayable,
  };
}
