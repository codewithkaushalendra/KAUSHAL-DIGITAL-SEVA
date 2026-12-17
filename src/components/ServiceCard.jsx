import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileCheck2, MessageCircle } from 'lucide-react';
import { useShop } from '../context/useShop';
import { buildWhatsAppUrl } from '../utils/handoff';
import { getTranslations } from '../utils/i18n';
import { DynamicIcon } from './DynamicIcon';

export function ServiceCard({ service, compact = false }) {
  const { shopInfo, language } = useShop();
  const t = getTranslations(language);

  const waUrl = buildWhatsAppUrl(
    shopInfo.whatsappNumber,
    `Hello ${shopInfo.shopName}, I need help with "${service.title}" (${service.category}). Please share requirements and charges.`
  );

  return (
    <article className="group bg-white dark:bg-[#13243B] rounded-2xl border border-[#E5E0D5] dark:border-slate-700/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden">
      {!compact && service.image && (
        <div className="relative h-36 overflow-hidden bg-[#F5F1E8] dark:bg-slate-900">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#162844]/95 text-white">
            {service.category}
          </span>
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-11 h-11 rounded-xl bg-[#FFF3EB] dark:bg-[#C84B16]/20 text-[#C84B16] dark:text-[#F07A47] flex items-center justify-center shrink-0 group-hover:bg-[#C84B16] group-hover:text-white transition-colors">
            <DynamicIcon name={service.icon} className="w-5 h-5" />
          </div>
          <div>
            {compact && (
              <span className="inline-block text-[11px] font-semibold text-[#C84B16] dark:text-[#F07A47] mb-0.5">
                {service.category}
              </span>
            )}
            <h3 className="font-bold text-[#162844] dark:text-white text-base leading-snug">
              {service.title}
            </h3>
          </div>
        </div>

        <p className="text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed mb-4 flex-1">
          {service.description}
        </p>

        {service.documents?.length > 0 && (
          <div className="mb-4 p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#0D1B2A] border border-[#E5E0D5] dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#162844] dark:text-slate-200 mb-1.5">
              <FileCheck2 className="w-3.5 h-3.5 text-[#C84B16]" />
              {t.cards.docsNeeded}
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {service.documents.slice(0, 4).map((doc, idx) => (
                <li
                  key={idx}
                  className="text-[11px] px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-[#E5E0D5] dark:border-slate-700"
                >
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#EFECE4] dark:border-slate-800 text-xs">
          <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 text-[#C84B16]" />
            {service.turnaround || 'Quick Service'}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-[#166534] dark:text-emerald-300 hover:bg-[#166534] hover:text-white font-semibold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {t.cards.ask}
            </a>
            <Link
              to={`/send-documents?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#162844] dark:bg-[#C84B16] text-white hover:bg-[#C84B16] font-semibold transition"
            >
              {t.cards.sendDocs} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
