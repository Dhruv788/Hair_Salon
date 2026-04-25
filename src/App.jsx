// src/App.jsx
import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatbaseWidget from './components/ChatbaseWidget';
import ScrollToTopBtn from './components/ScrollToTopBtn';

// Public Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import NotFound from './pages/NotFound';

// E-Commerce & User
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import UserLogin from './pages/UserLogin';
import UserRegister from './pages/UserRegister';
import UserProfile from './pages/UserProfile';

// Admin Auth
import AdminLogin from './pages/AdminLogin';

// Admin CRM components
import AdminLayout from './components/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminAppointments from './pages/admin/AdminAppointments';
import AdminEnquiries from './pages/admin/AdminEnquiries';
import AdminBilling from './pages/admin/AdminBilling';
import AdminClients from './pages/admin/AdminClients';
import AdminFeedbacks from './pages/admin/AdminFeedbacks';
import AdminProducts from './pages/admin/AdminProducts';
import AdminReports from './pages/admin/AdminReports';
import AdminSettings from './pages/admin/AdminSettings';
import AdminServices from './pages/admin/AdminServices';
import AdminStaff from './pages/admin/AdminStaff';

// Contexts & Hooks
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ShopProvider } from './context/ShopContext';
import useLenis from './hooks/useLenis';
import CursorSpotlight from './components/CursorSpotlight';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function PublicLayout({ children }) {
  return (
    <div className="grain">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ChatbaseWidget />
      <ScrollToTopBtn />
    </div>
  );
}

export default function App() {
  useLenis(); // ← Global smooth scroll

  const [loading, setLoading] = useState(
    () => !sessionStorage.getItem('eminence_loaded')
  );

  const handleLoadComplete = () => {
    sessionStorage.setItem('eminence_loaded', '1');
    setLoading(false);
  };

  return (
    <AuthProvider>
      <ShopProvider>
        <ToastProvider>
          {loading && <LoadingScreen onComplete={handleLoadComplete} />}
          <CursorSpotlight />
          <ScrollToTop />
          <Routes>
            {/* Public */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
            <Route path="/portfolio" element={<PublicLayout><Portfolio /></PublicLayout>} />
            <Route path="/booking" element={<PublicLayout><Booking /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
            <Route path="/pricing" element={<PublicLayout><Pricing /></PublicLayout>} />

            {/* E-Commerce & User */}
            <Route path="/shop" element={<PublicLayout><Shop /></PublicLayout>} />
            <Route path="/shop/:id" element={<PublicLayout><ProductDetails /></PublicLayout>} />
            <Route path="/cart" element={<PublicLayout><Cart /></PublicLayout>} />
            <Route path="/login" element={<PublicLayout><UserLogin /></PublicLayout>} />
            <Route path="/register" element={<PublicLayout><UserRegister /></PublicLayout>} />
            <Route path="/profile" element={<PublicLayout><UserProfile /></PublicLayout>} />

            {/* Admin */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="enquiries" element={<AdminEnquiries />} />
              <Route path="appointments" element={<AdminAppointments />} />
              <Route path="billing" element={<AdminBilling />} />
              <Route path="clients" element={<AdminClients />} />
              <Route path="feedbacks" element={<AdminFeedbacks />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="staff" element={<AdminStaff />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ToastProvider>
      </ShopProvider>
    </AuthProvider>
  );
}
