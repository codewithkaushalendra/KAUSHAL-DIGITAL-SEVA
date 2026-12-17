import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  Briefcase,
  CheckCircle2,
  Clock,
  FileUp,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  Wallet,
  Wifi,
} from 'lucide-react';
import { DevShowcaseSection } from '../components/DevShowcaseSection';
import { EnquiryForm } from '../components/EnquiryForm';
import { HeroShowcaseSlider } from '../components/HeroShowcaseSlider';
import { NotificationCard } from '../components/NotificationCard';
import { ServiceCard } from '../components/ServiceCard';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/handoff';
import { getTranslations } from '../utils/i18n';
import { formatTime12h } from '../utils/shopStatus';

export function HomePage() {
  const { shopInfo, shopStatus, services, notifications, gallery, language } = useShop();
  const t = getTranslations(language);
  const [heroFirst, ...heroRest] = (shopInfo.shopName || '').split(' ');

  useDocumentMeta({
    title: `${shopInfo.shopName} | ${shopInfo.tagline}`,
    description: `${shopInfo.shopName} — ${shopInfo.tagline}. Government forms, job notifications, printing, document submission, and custom website & mobile app development.`,
  });

  const featuredServices = services.filter((s) => s.featured).slice(0, 6);
  const latestJobs = notifications.filter((n) => n.category === 'Government Jobs').slice(0, 3);
  const latestSchemes = notifications
    .filter((n) => n.category === 'Government Schemes' || n.category === 'Scholarships')
    .slice(0, 3);
  const latestNotifications =
    latestJobs.length + latestSchemes.length > 0
      ? [...latestJobs, ...latestSchemes]
      : notifications.slice(0, 6);
  const waUrl = buildWhatsAppUrl(
    shopInfo.whatsappNumber,
    `Hello ${shopInfo.shopName}, I need information about your services.`
  );

  return (
    <div className="animate-fade-up">
      {/* HERO SECTION — Warm Human Editorial Ivory & Ink Navy */}
      <section className="relative bg-[#F5F1E8] dark:bg-[#0D1B2A] text-[#162844] dark:text-white border-b border-[#E3DDD0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${
                  shopStatus.variant === 'open'
                    ? 'bg-emerald-50 text-[#166534] border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30'
                    : shopStatus.variant === 'soon'
                      ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-500/15 dark:text-amber-200 dark:border-amber-500/30'
                      : 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-500/30'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-current" />
                {t.statusLabels[shopStatus.status] || shopStatus.status} • {shopStatus.reason}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF3EB] text-[#A93D10] border border-[#F2C9B3] dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                Since {shopInfo.establishedYear}
              </span>
            </div>

            <div>
              <p className="text-[#C84B16] dark:text-orange-400 font-bold tracking-wide uppercase text-xs sm:text-sm mb-2">
                {t.hero.tagline}
              </p>
              <h1 className="font-hero-brand text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-wide pr-2">
                <span className="text-[#162844] dark:text-white">{heroFirst}</span>
                {heroRest.length > 0 && (
                  <span className="text-[#C84B16] dark:text-[#F07A47] pr-2">
                    {' '}
                    {heroRest.join(' ')}
                  </span>
                )}
              </h1>
            </div>

            <p className="text-[#3A4352] dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {t.hero.intro}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm shadow-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                {t.hero.whatsappNow}
              </a>
              <a
                href={buildTelUrl(shopInfo.mobile)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C84B16] hover:bg-[#A93D10] text-white font-bold text-sm shadow-sm transition"
              >
                <Phone className="w-4 h-4" />
                {t.hero.callNow}
              </a>
              <a
                href={shopInfo.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#162844] hover:bg-[#0F1C30] text-white font-bold text-sm shadow-sm transition"
              >
                <MapPin className="w-4 h-4 text-[#F39C6B]" />
                {t.hero.directions}
              </a>
              <Link
                to="/send-documents"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#13243B] border border-[#D4CEC2] dark:border-slate-600 hover:border-[#C84B16] text-[#162844] dark:text-white font-semibold text-sm transition"
              >
                <FileUp className="w-4 h-4 text-[#C84B16]" />
                {t.hero.sendDocs}
              </Link>
            </div>

            {/* Key Highlights Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#E0D9CA] dark:border-slate-800">
              <div className="p-3 rounded-xl bg-white dark:bg-[#13243B] border border-[#E5E0D5] dark:border-slate-700">
                <div className="text-xl font-extrabold text-[#C84B16]">{services.length}+</div>
                <div className="text-xs text-[#4B5563] dark:text-slate-300">{t.hero.statServices}</div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#13243B] border border-[#E5E0D5] dark:border-slate-700">
                <div className="text-xl font-extrabold text-[#162844] dark:text-white">100%</div>
                <div className="text-xs text-[#4B5563] dark:text-slate-300">{t.hero.statVerify}</div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#13243B] border border-[#E5E0D5] dark:border-slate-700">
                <div className="text-xl font-extrabold text-[#C84B16]">5 Min</div>
                <div className="text-xs text-[#4B5563] dark:text-slate-300">{t.hero.statPrint}</div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#13243B] border border-[#E5E0D5] dark:border-slate-700">
                <div className="text-xl font-extrabold text-[#162844] dark:text-white">Web/App</div>
                <div className="text-xs text-[#4B5563] dark:text-slate-300">{t.hero.statTech}</div>
              </div>
            </div>
          </div>

          {/* Right Hero Showcase Slider */}
          <div className="lg:col-span-5">
            <div className="bg-[#162844] border border-[#2A3F61] rounded-3xl p-4 shadow-xl space-y-4">
              <HeroShowcaseSlider />

              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#101E34] border border-white/10 text-xs">
                <div>
                  <div className="font-bold text-white">{t.hero.walkInTitle}</div>
                  <div className="text-slate-300">
                    {formatTime12h(shopInfo.openTime)} – {formatTime12h(shopInfo.closeTime)}
                  </div>
                </div>
                <Link
                  to="/about"
                  className="px-3 py-1.5 rounded-lg bg-[#C84B16] hover:bg-[#A93D10] text-white text-xs font-bold shrink-0 transition"
                >
                  {t.hero.shopInfoBtn}
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#101E34] border border-white/10 flex items-start gap-2.5">
                  <Wifi className="w-4 h-4 text-[#F07A47] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">{t.hero.dualFiber}</div>
                    <div className="text-slate-300">{t.hero.dualFiberSub}</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#101E34] border border-white/10 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">{t.hero.privateSecure}</div>
                    <div className="text-slate-300">{t.hero.privateSecureSub}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-CATEGORY SERVICE EXPLORER BAR */}
      <section className="py-10 bg-white dark:bg-[#101E34] border-b border-[#E5E0D5] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#162844] dark:text-white">
              {t.categoriesBar.heading}
            </h2>
            <Link
              to="/services"
              className="text-xs sm:text-sm font-bold text-[#C84B16] hover:underline shrink-0"
            >
              {t.sections.browseAllBtn} ({services.length}) →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                cat: 'Government Services',
                title: t.categoriesBar.govTitle,
                desc: t.categoriesBar.govDesc,
                icon: Landmark,
              },
              {
                cat: 'Job & Education Services',
                title: t.categoriesBar.jobTitle,
                desc: t.categoriesBar.jobDesc,
                icon: Briefcase,
              },
              {
                cat: 'Printing & Document Services',
                title: t.categoriesBar.printTitle,
                desc: t.categoriesBar.printDesc,
                icon: Printer,
              },
              {
                cat: 'Banking & Digital Services',
                title: t.categoriesBar.bankTitle,
                desc: t.categoriesBar.bankDesc,
                icon: Wallet,
              },
            ].map((item) => {
              const Icon = item.icon;
              const count = services.filter((s) => s.category === item.cat).length;
              return (
                <Link
                  key={item.cat}
                  to={`/services?category=${encodeURIComponent(item.cat)}`}
                  className="group p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#13243B] border border-[#E5E0D5] dark:border-slate-700 hover:border-[#C84B16] transition flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF3EB] dark:bg-[#C84B16]/20 text-[#C84B16] flex items-center justify-center shrink-0 group-hover:bg-[#C84B16] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-[#162844] dark:text-white truncate">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 text-[#C84B16] border border-[#E5E0D5] dark:border-slate-700">
                        {count}
                      </span>
                    </div>
                    <p className="text-xs text-[#4B5563] dark:text-slate-300 mt-1 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOP INTRODUCTION & OVERVIEW */}
      <section className="py-14 bg-[#FAF8F4] dark:bg-[#0D1B2A] border-b border-[#E5E0D5] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700">
              <img
                src="/images/shop-exterior.jpg"
                alt="Digital Service Center Storefront"
                loading="lazy"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              {t.sections.aboutEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t.sections.aboutHeading} {shopInfo.shortName}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
              Managed by <strong>{shopInfo.ownerName}</strong> at {shopInfo.address}. Whether you
              need an urgent government certificate, competitive exam form, crisp passport photos,
              utility bill receipt, or a professional website/Android app for your business — our
              team handles everything cleanly with customer-facing screen verification.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {shopInfo.facilities?.slice(0, 4).map((fac, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>{fac}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition"
              >
                {t.sections.fullShopBtn} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:border-orange-500 transition"
              >
                {t.sections.viewPhotosBtn} ({gallery.length})
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-16 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                {t.sections.featuredEyebrow}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {t.sections.featuredHeading}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {t.sections.featuredSub}
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition self-start md:self-auto"
            >
              {t.sections.browseAllBtn} ({services.length}) <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* LATEST GOVERNMENT FORMS & JOB NOTIFICATIONS */}
      <section className="py-16 bg-white dark:bg-[#0B1F3A] border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                <BellRing className="w-4 h-4" />
                {t.sections.alertsEyebrow}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {t.sections.alertsHeading}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {t.sections.alertsSub}
              </p>
            </div>
            <Link
              to="/job-alerts"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition self-start md:self-auto"
            >
              {t.sections.allAlertsBtn} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {latestNotifications.map((item) => (
              <NotificationCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* SEND DOCUMENTS ONLINE CTA BANNER */}
      <section className="py-12 bg-[#C84B16] text-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              {t.sections.docsBannerTitle}
            </h2>
            <p className="text-orange-50 text-sm md:text-base">
              {t.sections.docsBannerSub}
            </p>
          </div>
          <Link
            to="/send-documents"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#162844] hover:bg-[#0F1C30] text-white font-bold text-sm shadow-md shrink-0 transition"
          >
            <FileUp className="w-4 h-4 text-[#F07A47]" />
            {t.sections.docsBannerBtn} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* APP & WEB DEVELOPMENT HIGHLIGHTED SECTION */}
      <DevShowcaseSection compact />

      {/* CUSTOMER ENQUIRY & SUPPORT SECTION */}
      <section className="py-16 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              {t.sections.supportEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t.sections.supportHeading}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {shopInfo.supportInfo?.deskNote}
            </p>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#0F2747] border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-bold text-slate-900 dark:text-white">
                    Current Status: {shopStatus.status}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">
                    {shopStatus.nextInfo} • Weekly Holiday:{' '}
                    {shopInfo.weeklyHolidays?.join(', ') || 'None'}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#0F2747] border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-bold text-slate-900 dark:text-white">Visit Our Counter</div>
                  <div className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">
                    {shopInfo.address}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/faqs"
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-orange-500 transition"
              >
                {t.sections.readFaqs}
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition"
              >
                {t.sections.fullContact}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
