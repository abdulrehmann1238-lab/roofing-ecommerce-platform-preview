import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  PropertyDetails,
  QuestionnaireAnswers,
  RoofAssessment,
  RoofingConfiguration,
  CustomerDetails,
  DemoOrder,
  DemoLead,
  RoofingProduct,
  PricingConfig,
  MarketConfig,
  IntegrationItem,
  MaterialCategory,
} from '../types';
import {
  DEMO_PROPERTY,
  DEFAULT_ASSESSMENT,
  INITIAL_PRODUCTS,
  INITIAL_PRICING_CONFIG,
  MATERIAL_OPTIONS,
} from '../data/catalog';
import {
  INITIAL_MARKETS,
  INITIAL_ORDERS,
  INITIAL_LEADS,
  INITIAL_INTEGRATIONS,
} from '../data/adminData';

interface AppState {
  // Homeowner Journey State
  property: PropertyDetails;
  questionnaire: QuestionnaireAnswers;
  assessment: RoofAssessment;
  configuration: RoofingConfiguration;
  savedConfigurations: RoofingConfiguration[];
  customer: CustomerDetails;
  contractSigned: boolean;
  signatureName: string;
  signatureDataUrl: string;
  currentOrder: DemoOrder | null;
  visualizerImage: string;

  // Admin & Shared Catalog State
  products: RoofingProduct[];
  pricingConfig: PricingConfig;
  markets: MarketConfig[];
  orders: DemoOrder[];
  leads: DemoLead[];
  integrations: IntegrationItem[];

  // Actions - Homeowner
  setProperty: (partial: Partial<PropertyDetails>) => void;
  setQuestionnaire: (partial: Partial<QuestionnaireAnswers>) => void;
  setConfiguration: (partial: Partial<RoofingConfiguration>) => void;
  selectMaterialCategory: (category: MaterialCategory) => void;
  toggleAccessory: (accessoryId: string) => void;
  resetConfiguration: () => void;
  saveConfiguration: () => void;
  setCustomer: (partial: Partial<CustomerDetails>) => void;
  setContractSignature: (name: string, dataUrl: string) => void;
  setVisualizerImage: (url: string) => void;
  submitDemoOrder: (totalAmount: number, depositAmount: number, materialName: string, productName: string, colorName: string) => DemoOrder;

  // Actions - Admin
  addProduct: (product: RoofingProduct) => void;
  updateProduct: (id: string, partial: Partial<RoofingProduct>) => void;
  deleteProduct: (id: string) => void;
  updatePricingConfig: (partial: Partial<PricingConfig>) => void;
  updateLaborRates: (partial: Partial<PricingConfig['laborRates']>) => void;
  addMarket: (market: MarketConfig) => void;
  updateMarket: (id: string, partial: Partial<MarketConfig>) => void;
  updateOrderStatus: (id: string, status: DemoOrder['status']) => void;
  updateOrderNotes: (id: string, notes: string) => void;
  updateLeadStatus: (id: string, status: DemoLead['status']) => void;
  updateIntegration: (id: string, partial: Partial<IntegrationItem>) => void;

  // Reset
  resetDemoData: () => void;
}

const DEFAULT_QUESTIONNAIRE: QuestionnaireAnswers = {
  isPrimaryResidence: true,
  roofAge: '15–20 years',
  hasLeaks: false,
  visibleDamage: true,
  hasSolarPanels: false,
  solarPanelCount: 0,
  hasSkylights: false,
  timeframe: 'Within 1–2 months',
  interestedInFinancing: true,
};

const DEFAULT_CONFIGURATION: RoofingConfiguration = {
  materialCategory: 'asphalt',
  materialId: 'arch-shingles',
  manufacturerId: 'gaf',
  productId: 'gaf-timberline-hdz',
  colorId: 'charcoal',
  underlaymentId: 'premium-synthetic',
  accessoryIds: ['ridge-vents', 'drip-edge', 'ice-water-shield'],
  warrantyId: 'enhanced-protection',
};

const DEFAULT_CUSTOMER: CustomerDetails = {
  firstName: 'Eleanor',
  lastName: 'Vance',
  email: 'eleanor.vance@example.com',
  phone: '(512) 555-0148',
  preferredMonth: 'February 2027',
  contactPreference: 'Email',
  notes: '',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      property: DEMO_PROPERTY,
      questionnaire: DEFAULT_QUESTIONNAIRE,
      assessment: DEFAULT_ASSESSMENT,
      configuration: DEFAULT_CONFIGURATION,
      savedConfigurations: [],
      customer: DEFAULT_CUSTOMER,
      contractSigned: false,
      signatureName: '',
      signatureDataUrl: '',
      currentOrder: null,
      visualizerImage: DEMO_PROPERTY.image,

      products: INITIAL_PRODUCTS,
      pricingConfig: INITIAL_PRICING_CONFIG,
      markets: INITIAL_MARKETS,
      orders: INITIAL_ORDERS,
      leads: INITIAL_LEADS,
      integrations: INITIAL_INTEGRATIONS,

      setProperty: (partial) =>
        set((state) => ({
          property: { ...state.property, ...partial },
          assessment:
            partial.roofAreaSqFt !== undefined
              ? { ...state.assessment, totalAreaSqFt: partial.roofAreaSqFt }
              : state.assessment,
        })),

      setQuestionnaire: (partial) =>
        set((state) => ({
          questionnaire: { ...state.questionnaire, ...partial },
        })),

      setConfiguration: (partial) =>
        set((state) => ({
          configuration: { ...state.configuration, ...partial },
        })),

      selectMaterialCategory: (category) => {
        const state = get();
        const firstMaterial = MATERIAL_OPTIONS.find((m) => m.category === category);
        const firstProduct = state.products.find(
          (p) => p.category === category && p.enabled
        );
        set({
          configuration: {
            ...state.configuration,
            materialCategory: category,
            materialId: firstMaterial ? firstMaterial.id : state.configuration.materialId,
            productId: firstProduct ? firstProduct.id : state.configuration.productId,
            manufacturerId: firstProduct
              ? firstProduct.manufacturerId
              : state.configuration.manufacturerId,
          },
        });
      },

      toggleAccessory: (accessoryId) =>
        set((state) => {
          const exists = state.configuration.accessoryIds.includes(accessoryId);
          return {
            configuration: {
              ...state.configuration,
              accessoryIds: exists
                ? state.configuration.accessoryIds.filter((id) => id !== accessoryId)
                : [...state.configuration.accessoryIds, accessoryId],
            },
          };
        }),

      resetConfiguration: () => set({ configuration: DEFAULT_CONFIGURATION }),

      saveConfiguration: () =>
        set((state) => ({
          savedConfigurations: [state.configuration, ...state.savedConfigurations.slice(0, 4)],
        })),

      setCustomer: (partial) =>
        set((state) => ({
          customer: { ...state.customer, ...partial },
        })),

      setContractSignature: (name, dataUrl) =>
        set({
          contractSigned: true,
          signatureName: name,
          signatureDataUrl: dataUrl,
        }),

      setVisualizerImage: (url) => set({ visualizerImage: url }),

      submitDemoOrder: (totalAmount, depositAmount, materialName, productName, colorName) => {
        const state = get();
        const newOrder: DemoOrder = {
          id: `ord-${Date.now()}`,
          reference: `RF-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          customerName: `${state.customer.firstName} ${state.customer.lastName}`,
          customerEmail: state.customer.email,
          propertyAddress: state.property.address,
          materialName,
          productName,
          colorName,
          totalAmount,
          depositAmount,
          status: 'Pending Review',
          contractSigned: state.contractSigned,
          signatureName: state.signatureName,
          signatureDate: new Date().toISOString().split('T')[0],
          createdAt: new Date().toISOString().split('T')[0],
          notes: state.customer.notes,
        };
        set({
          currentOrder: newOrder,
          orders: [newOrder, ...state.orders],
        });
        return newOrder;
      },

      addProduct: (product) =>
        set((state) => ({ products: [product, ...state.products] })),

      updateProduct: (id, partial) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...partial } : p)),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      updatePricingConfig: (partial) =>
        set((state) => ({
          pricingConfig: { ...state.pricingConfig, ...partial },
        })),

      updateLaborRates: (partial) =>
        set((state) => ({
          pricingConfig: {
            ...state.pricingConfig,
            laborRates: { ...state.pricingConfig.laborRates, ...partial },
          },
        })),

      addMarket: (market) =>
        set((state) => ({ markets: [...state.markets, market] })),

      updateMarket: (id, partial) =>
        set((state) => ({
          markets: state.markets.map((m) => (m.id === id ? { ...m, ...partial } : m)),
        })),

      updateOrderStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),

      updateOrderNotes: (id, notes) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, notes } : o)),
        })),

      updateLeadStatus: (id, status) =>
        set((state) => ({
          leads: state.leads.map((l) => (l.id === id ? { ...l, status } : l)),
        })),

      updateIntegration: (id, partial) =>
        set((state) => ({
          integrations: state.integrations.map((i) =>
            i.id === id ? { ...i, ...partial } : i
          ),
        })),

      resetDemoData: () => {
        localStorage.removeItem('roofing-platform-demo-v1');
        set({
          property: DEMO_PROPERTY,
          questionnaire: DEFAULT_QUESTIONNAIRE,
          assessment: DEFAULT_ASSESSMENT,
          configuration: DEFAULT_CONFIGURATION,
          savedConfigurations: [],
          customer: DEFAULT_CUSTOMER,
          contractSigned: false,
          signatureName: '',
          signatureDataUrl: '',
          currentOrder: null,
          visualizerImage: DEMO_PROPERTY.image,
          products: INITIAL_PRODUCTS,
          pricingConfig: INITIAL_PRICING_CONFIG,
          markets: INITIAL_MARKETS,
          orders: INITIAL_ORDERS,
          leads: INITIAL_LEADS,
          integrations: INITIAL_INTEGRATIONS,
        });
      },
    }),
    {
      name: 'roofing-platform-demo-v1',
    }
  )
);
