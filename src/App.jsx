import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ShopProvider } from './context/ShopContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { AppWebDevPage } from './pages/AppWebDevPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';
import { GalleryPage } from './pages/GalleryPage';
import { GovernmentFormsPage } from './pages/GovernmentFormsPage';
import { HomePage } from './pages/HomePage';
import { JobAlertsPage } from './pages/JobAlertsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PrintingServicesPage } from './pages/PrintingServicesPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SendDocumentsPage } from './pages/SendDocumentsPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsPage } from './pages/TermsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF8F4] dark:bg-[#0D1B2A] text-[#1C2430] dark:text-slate-100 transition-colors">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/government-forms" element={<GovernmentFormsPage />} />
              <Route path="/job-alerts" element={<JobAlertsPage />} />
              <Route path="/send-documents" element={<SendDocumentsPage />} />
              <Route path="/printing-services" element={<PrintingServicesPage />} />
              <Route path="/app-web-development" element={<AppWebDevPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faqs" element={<FaqsPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-conditions" element={<TermsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <FloatingActions />
        </div>
      </BrowserRouter>
    </ShopProvider>
  );
}
