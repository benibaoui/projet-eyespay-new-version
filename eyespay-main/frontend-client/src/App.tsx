import { Navigate, Route, Routes } from 'react-router-dom';
import Onboarding from '@/pages/auth/Onboarding';
import Welcome from '@/pages/auth/Welcome';
import Login from '@/pages/auth/Login';
import Signup from '@/pages/auth/Signup';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import KYC from '@/pages/kyc/KYC';
import Home from '@/pages/wallet/Home';
import SendMoney from '@/pages/wallet/SendMoney';
import QRCode from '@/pages/wallet/QRCode';
import Recharge from '@/pages/wallet/Recharge';
import Transactions from '@/pages/wallet/Transactions';
import ShopList from '@/pages/shops/ShopList';
import ShopDetail from '@/pages/shops/ShopDetail';
import ScanPay from '@/pages/shops/ScanPay';
import PaymentConfirm from '@/pages/shops/PaymentConfirm';
import TontineList from '@/pages/tontines/TontineList';
import TontineDetail from '@/pages/tontines/TontineDetail';
import Feed from '@/pages/social/Feed';
import Messages from '@/pages/social/Messages';
import Chat from '@/pages/social/Chat';
import Notifications from '@/pages/notifications/Notifications';
import Profile from '@/pages/profile/Profile';
import LeaveReview from '@/pages/profile/LeaveReview';
import Dispute from '@/pages/profile/Dispute';
import PersonalInfo from '@/pages/profile/PersonalInfo';

export default function App() {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/" element={<Onboarding />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/kyc" element={<KYC />} />

      {/* Wallet */}
      <Route path="/home" element={<Home />} />
      <Route path="/send" element={<SendMoney />} />
      <Route path="/qrcode" element={<QRCode />} />
      <Route path="/recharge" element={<Recharge />} />
      <Route path="/transactions" element={<Transactions />} />

      {/* Shops */}
      <Route path="/shops" element={<ShopList />} />
      <Route path="/shops/:id" element={<ShopDetail />} />
      <Route path="/scan" element={<ScanPay />} />
      <Route path="/payment-confirm" element={<PaymentConfirm />} />

      {/* Tontines */}
      <Route path="/tontines" element={<TontineList />} />
      <Route path="/tontines/:id" element={<TontineDetail />} />

      {/* Social */}
      <Route path="/feed" element={<Feed />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/chat/:userId" element={<Chat />} />
      <Route path="/chat" element={<Chat />} />

      {/* Profile */}
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/review" element={<LeaveReview />} />
      <Route path="/dispute/:id" element={<Dispute />} />
      <Route path="/profile/info" element={<PersonalInfo />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
