import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ShopProvider } from './context/ShopContext';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const GovernmentFormsPage = lazy(() =>
  import('./pages/GovernmentFormsPage').then((m) => ({ default: m.GovernmentFormsPage }))
);
const JobAlertsPage = lazy(() =>
  import('./pages/JobAlertsPage').then((m) => ({ default: m.JobAlertsPage }))
);
const SendDocumentsPage = lazy(() =>
  import('./pages/SendDocumentsPage').then((m) => ({ default: m.SendDocumentsPage }))
);
const PrintingServicesPage = lazy(() =>
  import('./pages/PrintingServicesPage').then((m) => ({ default: m.PrintingServicesPage }))
);
const AppWebDevPage = lazy(() =>
  import('./pages/AppWebDevPage').then((m) => ({ default: m.AppWebDevPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqsPage = lazy(() =>
  import('./pages/FaqsPage').then((m) => ({ default: m.FaqsPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center p-8">
      <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white dark:bg-[#13243B] border border-[#E5E0D5] dark:border-slate-700 shadow-sm text-sm font-semibold text-[#162844] dark:text-slate-100">
        <span className="w-4 h-4 rounded-full border-2 border-[#C84B16] border-t-transparent animate-spin" />
        Loading page...
      </div>
    </div>
  );
}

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
            <Suspense fallback={<PageLoader />}>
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
            </Suspense>
          </main>
          <Footer />
          <FloatingActions />
        </div>
      </BrowserRouter>
    </ShopProvider>
  );
}
