import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PortfolioPage() {
  const { shopInfo, projects } = useShop();
  const [filterType, setFilterType] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useDocumentMeta({
    title: `Project Portfolio | ${shopInfo.shopName}`,
    description:
      'Showcase of websites, e-commerce stores, school ERPs, billing software, and Android mobile apps built by our digital studio.',
  });

  const types = useMemo(() => ['All', ...new Set(projects.map((p) => p.type))], [projects]);

  const filtered = useMemo(
    () => (filterType === 'All' ? projects : projects.filter((p) => p.type === filterType)),
    [projects, filterType]
  );

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Project Portfolio"
        title="Website, Software & Mobile App Portfolio"
        subtitle="Browse featured builds across school portals, GST billing software, e-commerce platforms, coaching apps, and cyber cafe websites."
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilterType(t)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    filterType === t
                      ? 'bg-[#0B1F3A] dark:bg-orange-500 text-white'
                      : 'bg-white dark:bg-[#0F2747] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <Link
              to="/app-web-development"
              className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition"
            >
              Request Custom Project →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => (
              <article
                key={proj.id}
                className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
              >
                <div className="relative h-48 bg-slate-900">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-orange-500 text-white text-[10px] font-bold">
                    FEATURED
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#061326]/90 text-white text-[11px] font-semibold">
                    {proj.type}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                    {proj.category}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {proj.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed flex-1">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {proj.tech?.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#08172C] text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] dark:text-orange-400 hover:underline"
                    >
                      <Eye className="w-4 h-4" /> Preview Features
                    </button>
                    <Link
                      to="/app-web-development"
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#0B1F3A] dark:bg-orange-500 text-white"
                    >
                      Order Similar
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white dark:bg-[#0F2747] rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-slate-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-orange-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-orange-600 dark:text-orange-400">
                  {selectedProject.category} • {selectedProject.type}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Client Type: {selectedProject.client}
                </p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.summary}
              </p>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                  Included Key Features:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProject.features?.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Close
                </button>
                <Link
                  to="/app-web-development"
                  className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold"
                >
                  Request Custom Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
