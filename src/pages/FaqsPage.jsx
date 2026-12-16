import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function FaqsPage() {
  const { shopInfo, faqs } = useShop();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  useDocumentMeta({
    title: `FAQs & Customer Help | ${shopInfo.shopName}`,
    description:
      'Frequently asked questions about cyber cafe services, government forms, document privacy, and website/app development.',
  });

  const categories = useMemo(() => ['All', ...new Set(faqs.map((f) => f.category))], [faqs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faqs.filter((f) => {
      const catMatch = category === 'All' || f.category === category;
      const textMatch =
        !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [faqs, search, category]);

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="FAQs"
        title="Frequently Asked Questions & Support"
        subtitle="Quick answers on service charges, government form rules, document safety, and website/app builds."
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-5xl mx-auto px-4 space-y-8">
          <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search FAQs (e.g. timing, documents, website, government form)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    category === cat
                      ? 'bg-[#0B1F3A] dark:bg-orange-500 text-white'
                      : 'bg-slate-100 dark:bg-[#08172C] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-white/5"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-orange-600 dark:text-orange-400 block">
                        {item.category}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {item.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-orange-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <EnquiryForm
            heading="Still Have a Question? Ask Directly"
            subtitle="Didn't find what you were looking for? Send us your question below."
          />
        </div>
      </section>
    </div>
  );
}
