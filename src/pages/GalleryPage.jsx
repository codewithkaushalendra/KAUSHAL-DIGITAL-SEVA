import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck, X, ZoomIn } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { GALLERY_CATEGORIES } from '../data/defaultData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function GalleryPage() {
  const { shopInfo, gallery } = useShop();
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  useDocumentMeta({
    title: `Photo & Work Sample Gallery | ${shopInfo.shopName}`,
    description:
      'Photos of our cyber cafe interior, storefront, printing machines, workstations, passport photo studio, work samples, and software projects.',
  });

  const filtered = useMemo(
    () => (category === 'All' ? gallery : gallery.filter((g) => g.category === category)),
    [gallery, category]
  );

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % filtered.length);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, filtered.length]);

  const activePhoto = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Photo Gallery"
        title="Shop Interior, Equipment & Work Gallery"
        subtitle="Take a visual tour of our workstations, printing & lamination station, passport photo studio, sample templates, and software builds."
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>Customer Privacy Guarantee:</strong> Only shop infrastructure, blank
              templates, and featured project showcases are displayed here. Sensitive customer
              documents or personal IDs are never shown publicly.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-[#0B1F3A] dark:bg-orange-500 text-white'
                    : 'bg-white dark:bg-[#0F2747] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-orange-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group text-left bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition p-2.5 rounded-full bg-orange-500 text-white">
                      <ZoomIn className="w-5 h-5" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#061326]/90 text-white text-[11px] font-semibold">
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <h2 className="font-bold text-slate-900 dark:text-white text-base">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0B1F3A] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-orange-500"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[72vh] w-auto object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length)
                    }
                    aria-label="Previous image"
                    className="absolute left-3 p-2.5 rounded-full bg-black/60 text-white hover:bg-orange-500"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => (i + 1) % filtered.length)}
                    aria-label="Next image"
                    className="absolute right-3 p-2.5 rounded-full bg-black/60 text-white hover:bg-orange-500"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-orange-400">{activePhoto.category}</span>
                <h3 className="font-bold text-base">{activePhoto.title}</h3>
                <p className="text-xs text-slate-300">{activePhoto.caption}</p>
              </div>
              <span className="text-xs text-slate-400">
                {activeIndex + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
