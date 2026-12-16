import { useMemo, useState } from 'react';
import { Info, Search, X } from 'lucide-react';
import { NotificationCard } from '../components/NotificationCard';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { NOTIFICATION_CATEGORIES } from '../data/defaultData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { getNotificationExpiry } from '../utils/shopStatus';

export function JobAlertsPage() {
  const { shopInfo, notifications, now } = useShop();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  useDocumentMeta({
    title: `Latest Government Forms, Yojanas & Job Portals | ${shopInfo.shopName}`,
    description:
      'Explore central government schemes (Yojanas), recruitment portals, admit cards, exam calendars, scholarships, and official links.',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notifications.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const expiry = getNotificationExpiry(item.lastDate, now);
      const statusMatch =
        statusFilter === 'All' ||
        (statusFilter === 'All India' && item.scope === 'All India') ||
        (statusFilter === 'Active' && expiry.tone !== 'expired') ||
        (statusFilter === 'Expiring Soon' && expiry.tone === 'urgent');
      const textMatch =
        !q ||
        item.postName.toLowerCase().includes(q) ||
        item.departmentName.toLowerCase().includes(q) ||
        item.qualification.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.scope && item.scope.toLowerCase().includes(q));
      return catMatch && statusMatch && textMatch;
    });
  }, [notifications, query, category, statusFilter, now]);

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Forms, Yojanas & Job Alerts"
        title="Latest Government Forms, Yojanas & Job Portals"
        subtitle="Browse active government welfare schemes (Yojanas), scholarships, recruitment portals, admit cards, and exam schedules."
        showPrint
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C] min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          {/* Official Portal Transparency Notice */}
          <div className="bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-sky-900 dark:text-sky-200">
            <Info className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <strong>Official Portal Links:</strong> Every scheme, scholarship, and recruitment
              card connects directly to the official <code>.gov.in</code> / <code>.in</code> /{' '}
              <code>.ac.in</code> portal so you can verify live dates, eligibility, and official
              notifications before applying online or at our counter.
            </div>
          </div>

          {/* Search & Filters */}
          <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-4 md:p-5 space-y-4 shadow-sm no-print">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-8 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search post, department, qualification (e.g. SSC, Railway, Scholarship, 12th Pass)..."
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="md:col-span-4">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by region or status"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="All">All India & State Portals</option>
                  <option value="All India">All India Only</option>
                  <option value="Active">Active / Open Only</option>
                  <option value="Expiring Soon">Expiring Within 7 Days</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {NOTIFICATION_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                      category === cat
                        ? 'bg-[#0B1F3A] dark:bg-orange-500 text-white'
                        : 'bg-slate-100 dark:bg-[#08172C] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {filtered.length} notification(s)
              </span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-10 text-center space-y-2">
              <p className="font-bold text-slate-900 dark:text-white">No notifications match</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Adjust your search or category filter to view available notifications.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filtered.map((item) => (
                <NotificationCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
