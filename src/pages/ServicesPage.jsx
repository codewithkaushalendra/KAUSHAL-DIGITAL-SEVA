import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { useShop } from '../context/useShop';
import { SERVICE_CATEGORIES } from '../data/defaultData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ServicesPage() {
  const { shopInfo, services } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    SERVICE_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  useDocumentMeta({
    title: `All Cyber Cafe Services | ${shopInfo.shopName}`,
    description:
      'Browse Government Services, Job & Education Services, Printing & Document Services, and Banking & Digital Services.',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((srv) => {
      const catMatch = selectedCategory === 'All' || srv.category === selectedCategory;
      const textMatch =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q) ||
        srv.documents?.some((d) => d.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [services, query, selectedCategory]);

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="All Services"
        title="All Cyber Cafe & Digital Services"
        subtitle="Search or filter across Government Forms, Job & Education Applications, Printing & PDF Tools, and Authorized Banking & Digital Assistance."
        showPrint
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {/* Search & Category Filter Bar */}
          <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-4 md:p-5 space-y-4 shadow-sm no-print">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any service or document (e.g. Income Certificate, PAN, Passport Photo, Lamination, PDF)..."
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {SERVICE_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSelectCategory(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                        active
                          ? 'bg-[#162844] dark:bg-[#C84B16] text-white shadow-sm'
                          : 'bg-[#F5F1E8] dark:bg-[#0D1B2A] text-slate-700 dark:text-slate-300 hover:bg-[#EAE3D5] dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Showing {filtered.length} of {services.length} services
              </span>
            </div>
          </div>

          {/* Results Grid */}
          {filtered.length === 0 ? (
            <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-10 text-center space-y-3">
              <p className="text-lg font-bold text-slate-900 dark:text-white">
                No matching service found
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Try another keyword or clear filters to browse all services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 rounded-xl bg-orange-500 text-white text-sm font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
