import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Splash from './pages/onboarding/Splash';
import Onboarding from './pages/onboarding/Onboarding';

import Welcome from './pages/auth/Welcome';
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';
import Register from './pages/auth/Register';
import WaitingValidation from './pages/auth/WaitingValidation';

import ShopActivated from './pages/dashboard/ShopActivated';
import Dashboard from './pages/dashboard/Dashboard';
import DashCashDrawer from './pages/dashboard/DashCashDrawer';
import SplashCashDrawer from './pages/dashboard/SplashCashDrawer';
import ShopPreview from './pages/dashboard/ShopPreview';
import Catalogue from './pages/dashboard/Catalogue';
import Profile from './pages/dashboard/Profile';

import CollectChoice from './pages/payment/CollectChoice';
import ScanQR from './pages/payment/ScanQR';
import EnterAmount from './pages/payment/EnterAmount';
import ConfirmPayment from './pages/payment/ConfirmPayment';
import SuccessTransaction from './pages/payment/SuccessTransaction';
import CreateLink from './pages/payment/CreateLink';
import ShareLink from './pages/payment/ShareLink';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Splash + Onboarding (premier lancement) */}
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding/:step" element={<Onboarding />} />

        {/* Auth */}
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/register" element={<Register />} />
        <Route path="/waiting" element={<WaitingValidation />} />

        {/* Dashboard */}
        <Route path="/shop-activated" element={<ShopActivated />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/splash-simple" element={<SplashCashDrawer />} />
        <Route path="/dashboard-simple" element={<DashCashDrawer />} />
        <Route path="/shop" element={<ShopPreview />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/profile" element={<Profile />} />

        {/* Payment */}
        <Route path="/collect" element={<CollectChoice />} />
        <Route path="/scan" element={<ScanQR />} />
        <Route path="/amount" element={<EnterAmount />} />
        <Route path="/confirm" element={<ConfirmPayment />} />
        <Route path="/success" element={<SuccessTransaction />} />
        <Route path="/create-link" element={<CreateLink />} />
        <Route path="/share-link" element={<ShareLink />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
