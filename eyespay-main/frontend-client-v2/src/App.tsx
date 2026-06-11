import { Navigate, Route, Routes } from 'react-router-dom';
import Login  from '@/pages/auth/Login';
import Signup from '@/pages/auth/Signup';
import Home   from '@/pages/dashboard/Home';
import Stats  from '@/pages/dashboard/Stats';

export default function App() {
  return (
    <Routes>
      <Route path="/"       element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home"   element={<Home />} />
      <Route path="/stats"  element={<Stats />} />
      <Route path="*"       element={<Navigate to="/" replace />} />
    </Routes>
  );
}
