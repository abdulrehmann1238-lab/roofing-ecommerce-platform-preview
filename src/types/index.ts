export type MaterialCategory = 'asphalt' | 'metal' | 'tile';

export interface MaterialOption {
  id: string;
  category: MaterialCategory;
  name: string;
  subtitle: string;
  description: string;
  baseRatePerSqFt: number;
  image: string;
  lifespan: string;
}

export interface Manufacturer {
  id: string;
  name: string;
  country: string;
  founded: string;
  description: string;
}

export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  accentHex: string;
  description: string;
}

export interface RoofingProduct {
  id: string;
  name: string;
  manufacturerId: string;
  category: MaterialCategory;
  materialId: string;
  description: string;
  priceAdjustment: number;
  warrantyYears: number;
  warrantyLabel: string;
  availableColors: string[];
  image: string;
  enabled: boolean;
  featured?: boolean;
}

export interface UnderlaymentOption {
  id: string;
  name: string;
  description: string;
  priceAdjustment: number;
  recommended?: boolean;
}

export interface AccessoryOption {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface WarrantyOption {
  id: string;
  name: string;
  duration: string;
  description: string;
  price: number;
  coverageHighlights: string[];
}

export interface PropertyDetails {
  address: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  propertyType: string;
  livingAreaSqFt: number;
  roofAreaSqFt: number;
  roofPitch: string;
  roofComplexity: 'Simple' | 'Moderate' | 'Complex';
  stories: number;
  existingMaterial: string;
  constructionYear: number;
  image: string;
}

export interface QuestionnaireAnswers {
  isPrimaryResidence: boolean;
  roofAge: string;
  hasLeaks: boolean;
  visibleDamage: boolean;
  hasSolarPanels: boolean;
  solarPanelCount: number;
  hasSkylights: boolean;
  timeframe: string;
  interestedInFinancing: boolean;
}

export interface RoofAssessment {
  totalAreaSqFt: number;
  facets: number;
  pitch: string;
  ridgeLengthFt: number;
  valleyLengthFt: number;
  eaveLengthFt: number;
  wasteAllowancePct: number;
  providerNote: string;
}

export interface PricingConfig {
  basePricePerSqFt: number;
  wasteFactorPct: number;
  taxRatePct: number;
  depositPct: number;
  laborRates: {
    standardInstallation: number;
    metalInstallation: number;
    tileInstallation: number;
    roofRemoval: number;
    disposal: number;
    steepPitchAdjustment: number;
    complexRoofAdjustment: number;
  };
}

export interface MarketConfig {
  id: string;
  state: string;
  stateCode: string;
  active: boolean;
  laborRateMultiplier: number;
  materialAdjustmentPct: number;
  taxRatePct: number;
  serviceCoverage: string;
  cities: string[];
}

export interface RoofingConfiguration {
  materialCategory: MaterialCategory;
  materialId: string;
  manufacturerId: string;
  productId: string;
  colorId: string;
  underlaymentId: string;
  accessoryIds: string[];
  warrantyId: string;
}

export interface PriceBreakdown {
  baseInstallation: number;
  materialUpgrade: number;
  underlayment: number;
  accessories: number;
  warranty: number;
  regionalAdjustment: number;
  tax: number;
  total: number;
  depositAmount: number;
}

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredMonth: string;
  contactPreference: 'Email' | 'Phone' | 'Text';
  notes: string;
}

export interface DemoOrder {
  id: string;
  reference: string;
  customerName: string;
  customerEmail: string;
  propertyAddress: string;
  materialName: string;
  productName: string;
  colorName: string;
  totalAmount: number;
  depositAmount: number;
  status: 'Pending Review' | 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  contractSigned: boolean;
  signatureName?: string;
  signatureDate?: string;
  createdAt: string;
  notes?: string;
}

export interface DemoLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  estimatedValue: number;
  materialInterest: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent';
  createdAt: string;
}

export interface IntegrationItem {
  id: string;
  name: string;
  category: string;
  description: string;
  status: 'Connected' | 'Simulated' | 'Disconnected';
  lastSync: string;
  endpoint: string;
}
