import { useMemo, useState } from 'react';
import { FileCheck2, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function GovernmentFormsPage() {
  const { shopInfo, services } = useShop();
  const [search, setSearch] = useState('');

  useDocumentMeta({
    title: `Government Forms & Certificates | ${shopInfo.shopName}`,
    description:
      'Online government forms, Income, Caste & Domicile certificates, E-Shram, Ayushman Card, Ration Card, PAN, Voter ID, Pension & Scholarship assistance.',
  });

  const govServices = useMemo(() => {
    const base = services.filter((s) => s.category === 'Government Services');
    const q = search.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.documents?.some((d) => d.toLowerCase().includes(q))
    );
  }, [services, search]);

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Government Forms"
        title="Online Government Forms & Citizen Certificates"
        subtitle="Complete document checklists and online filing support for certificates, welfare cards, scholarships, and authorized citizen portals."
        showPrint
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Authorized Service Notice:</strong> {shopInfo.supportInfo?.authorizedNotice}{' '}
              Please carry original documents for verification or share pre-check copies securely
              via our{' '}
              <Link to="/send-documents" className="underline font-semibold">
                Document Submission
              </Link>{' '}
              page.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search certificates or schemes (e.g. Ayushman, PAN, Income)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0F2747] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <Link
              to="/job-alerts"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 text-white text-sm font-semibold"
            >
              <FileCheck2 className="w-4 h-4" />
              View Latest Govt Scheme & Job Alerts
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {govServices.map((srv) => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
