import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileCheck2, MessageCircle } from 'lucide-react';
import { useShop } from '../context/useShop';
import { buildWhatsAppUrl } from '../utils/handoff';
import { DynamicIcon } from './DynamicIcon';

export function ServiceCard({ service, compact = false }) {
  const { shopInfo } = useShop();

  const waUrl = buildWhatsAppUrl(
    shopInfo.whatsappNumber,
    `Hello ${shopInfo.shopName}, I need help with "${service.title}" (${service.category}). Please share requirements and charges.`
  );

  return (
    <article className="group bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      {!compact && service.image && (
        <div className="relative h-36 overflow-hidden bg-slate-100 dark:bg-slate-900">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0B1F3A]/90 text-white backdrop-blur">
            {service.category}
          </span>
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
            <DynamicIcon name={service.icon} className="w-5 h-5" />
          </div>
          <div>
            {compact && (
              <span className="inline-block text-[11px] font-semibold text-orange-600 dark:text-orange-400 mb-0.5">
                {service.category}
              </span>
            )}
            <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">
              {service.title}
            </h3>
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1">
          {service.description}
        </p>

        {service.documents?.length > 0 && (
          <div className="mb-4 p-3 rounded-xl bg-slate-50 dark:bg-[#08172C] border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              <FileCheck2 className="w-3.5 h-3.5 text-orange-500" />
              Documents Usually Needed:
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {service.documents.slice(0, 4).map((doc, idx) => (
                <li
                  key={idx}
                  className="text-[11px] px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 text-orange-500" />
            {service.turnaround || 'Quick Service'}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white font-semibold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Ask
            </a>
            <Link
              to={`/send-documents?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0B1F3A] dark:bg-orange-500 text-white hover:bg-orange-600 font-semibold transition"
            >
              Send Docs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
