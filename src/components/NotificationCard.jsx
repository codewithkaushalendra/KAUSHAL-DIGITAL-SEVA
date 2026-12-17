import { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileDown,
  Globe,
  Info,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop';
import { getTranslations } from '../utils/i18n';
import { getNotificationExpiry } from '../utils/shopStatus';

export function NotificationCard({ item }) {
  const { now, language } = useShop();
  const [showDocs, setShowDocs] = useState(false);
  const t = getTranslations(language);

  const expiry = getNotificationExpiry(item.lastDate, now);

  const expiryClasses =
    expiry.tone === 'expired'
      ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
      : expiry.tone === 'urgent'
        ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300';

  return (
    <article className="bg-white dark:bg-[#13243B] rounded-2xl border border-[#E5E0D5] dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        {/* Badges Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF3EB] text-[#A93D10] dark:bg-[#C84B16]/20 dark:text-orange-300">
              {item.category}
            </span>
            {item.scope && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#162844]/10 text-[#162844] dark:bg-white/10 dark:text-slate-200">
                {item.scope}
              </span>
            )}
            {item.isLatest && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300">
                <Sparkles className="w-3 h-3" /> Latest Update
              </span>
            )}
          </div>
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${expiryClasses}`}>
            {expiry.label}
          </span>
        </div>

        {/* Title & Department */}
        <div>
          <h3 className="text-lg font-bold text-[#162844] dark:text-white leading-snug">
            {item.postName}
          </h3>
          <p className="text-sm font-medium text-[#C84B16] dark:text-[#F07A47] mt-0.5">
            {item.departmentName}
          </p>
        </div>

        {/* Key Metadata Grid */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs bg-[#FAF8F4] dark:bg-[#0D1B2A] p-3.5 rounded-xl border border-[#E5E0D5] dark:border-slate-800">
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Total Vacancies</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">{item.vacancies}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Qualification</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">
              {item.qualification}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Age Limit</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">{item.ageLimit}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Application Fees</dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">
              {item.applicationFees}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-emerald-500" /> Starting Date
            </dt>
            <dd className="font-semibold text-slate-800 dark:text-slate-100">{item.startDate}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-rose-500" /> Last Date
            </dt>
            <dd className="font-bold text-rose-600 dark:text-rose-400">{item.lastDate}</dd>
          </div>
        </dl>

        {/* Required Documents Accordion */}
        {item.requiredDocuments?.length > 0 && (
          <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowDocs((v) => !v)}
              className="w-full px-3.5 py-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span>
                {t.cards.requiredDocs} ({item.requiredDocuments.length})
              </span>
              {showDocs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {showDocs && (
              <ul className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc list-inside bg-white dark:bg-[#0B1F3A]">
                {item.requiredDocuments.map((doc, idx) => (
                  <li key={idx}>{doc}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Source & Last Updated Transparency */}
        <div className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <Info className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
          <span>
            <strong>Source:</strong> {item.source} • <strong>Last Updated:</strong>{' '}
            {item.lastUpdated}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-[#EFECE4] dark:border-slate-800 flex flex-wrap items-center gap-2">
        <a
          href={item.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold border border-[#D4CEC2] dark:border-slate-700 text-[#162844] dark:text-slate-200 hover:border-[#C84B16] transition"
        >
          <Globe className="w-3.5 h-3.5" /> {t.cards.officialSite}
        </a>
        <a
          href={item.notificationPdfLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold border border-[#D4CEC2] dark:border-slate-700 text-[#162844] dark:text-slate-200 hover:border-[#C84B16] transition"
        >
          <FileDown className="w-3.5 h-3.5" /> {t.cards.noticeLink}
        </a>
        <a
          href={item.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#C84B16] hover:bg-[#A93D10] text-white transition ml-auto"
        >
          {t.cards.applyNow} <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <Link
          to={`/send-documents?service=${encodeURIComponent(`Form Fill: ${item.postName}`)}`}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-[#162844] dark:bg-slate-700 hover:bg-[#0F1C30] text-white transition"
        >
          {t.cards.applyViaShop}
        </Link>
      </div>
    </article>
  );
}
