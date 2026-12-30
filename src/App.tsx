import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LoadingScreen } from './components/LoadingScreen';
import { LandingPage } from './pages/Landing/LandingPage';
import { PropertyPage } from './pages/Property/PropertyPage';
import { QuestionnairePage } from './pages/Property/QuestionnairePage';
import { AssessmentPage } from './pages/Assessment/AssessmentPage';
import { ConfiguratorPage } from './pages/Configurator/ConfiguratorPage';
import { VisualizerPage } from './pages/Visualizer/VisualizerPage';
import { CartPage } from './pages/Cart/CartPage';
import { FinancingPage } from './pages/Financing/FinancingPage';
import { CheckoutPage } from './pages/Checkout/CheckoutPage';
import { ContractPage } from './pages/Contract/ContractPage';
import { ConfirmationPage } from './pages/Confirmation/ConfirmationPage';
import { AdminDashboardPage } from './pages/Admin/AdminDashboardPage';
import { AdminLeadsPage } from './pages/Admin/AdminLeadsPage';
import { AdminOrdersPage } from './pages/Admin/AdminOrdersPage';
import { AdminProductsPage } from './pages/Admin/AdminProductsPage';
import { AdminPricingPage } from './pages/Admin/AdminPricingPage';
import { AdminLaborPage } from './pages/Admin/AdminLaborPage';
import { AdminMarketsPage } from './pages/Admin/AdminMarketsPage';
import { AdminIntegrationsPage } from './pages/Admin/AdminIntegrationsPage';
import { AdminSettingsPage } from './pages/Admin/AdminSettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const [loadingDone, setLoadingDone] = useState(false);

  return (
    <BrowserRouter>
      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/start" element={<PropertyPage />} />
        <Route path="/property" element={<PropertyPage />} />
        <Route path="/questionnaire" element={<QuestionnairePage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/configure" element={<ConfiguratorPage />} />
        <Route path="/visualizer" element={<VisualizerPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/financing" element={<FinancingPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/contract" element={<ContractPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />

        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/leads" element={<AdminLeadsPage />} />
        <Route path="/admin/orders" element={<AdminOrdersPage />} />
        <Route path="/admin/products" element={<AdminProductsPage />} />
        <Route path="/admin/pricing" element={<AdminPricingPage />} />
        <Route path="/admin/labor" element={<AdminLaborPage />} />
        <Route path="/admin/markets" element={<AdminMarketsPage />} />
        <Route path="/admin/integrations" element={<AdminIntegrationsPage />} />
        <Route path="/admin/settings" element={<AdminSettingsPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
