import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Marketplace from './pages/Marketplace';
import ProjectDetail from './pages/ProjectDetail';
import Scores from './pages/Scores';
import SatelliteMRV from './pages/SatelliteMRV';
import About from './pages/About';
import { DashboardLayout, DashboardHome, DashboardWatchlist, DashboardCompare, DashboardPortfolio } from './pages/Dashboard';
import { DeveloperLayout, DeveloperHome, DeveloperListings, DeveloperInbox, DeveloperUpload } from './pages/Developer';
import { AdminLayout, AdminHome, AdminApprovals, AdminListings, AdminScores, AdminMRV, AdminUsers, AdminSettings } from './pages/Admin';
import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isAuth = pathname === '/login';
  return (
    <>
      {!isAuth && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/scores" element={<Scores />} />
        <Route path="/satellite-mrv" element={<SatelliteMRV />} />
        <Route path="/about" element={<About />} />
        {/* Buyer Dashboard */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="watchlist" element={<DashboardWatchlist />} />
          <Route path="compare" element={<DashboardCompare />} />
          <Route path="portfolio" element={<DashboardPortfolio />} />
        </Route>
        {/* Developer Portal */}
        <Route path="/developer" element={<DeveloperLayout />}>
          <Route index element={<DeveloperHome />} />
          <Route path="listings" element={<DeveloperListings />} />
          <Route path="inbox" element={<DeveloperInbox />} />
          <Route path="upload" element={<DeveloperUpload />} />
        </Route>
        {/* Admin Portal */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="approvals" element={<AdminApprovals />} />
          <Route path="listings" element={<AdminListings />} />
          <Route path="scores" element={<AdminScores />} />
          <Route path="mrv" element={<AdminMRV />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
      {!isAuth && !pathname.startsWith('/dashboard') && !pathname.startsWith('/admin') && !pathname.startsWith('/developer') && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppLayout />
        <Analytics />
      </BrowserRouter>
    </AuthProvider>
  );
}
