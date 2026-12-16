import {
  CalendarX,
  CheckCircle2,
  Clock,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
  User,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildMailtoUrl, buildTelUrl, buildWhatsAppUrl } from '../utils/handoff';
import { formatTime12h } from '../utils/shopStatus';

export function AboutPage() {
  const { shopInfo, shopStatus, gallery } = useShop();

  useDocumentMeta({
    title: `About Our Shop | ${shopInfo.shopName}`,
    description: `Shop information, owner details, live opening hours, weekly holidays, facilities, interior gallery, and directions for ${shopInfo.shopName}.`,
  });

  const interiorPhotos = gallery.slice(0, 4);

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="About Our Shop"
        title={`About ${shopInfo.shopName}`}
        subtitle="Complete shop information, live opening & closing schedule, available facilities, customer support details, and photo tour."
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          {/* Live Status Banner */}
          <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                    shopStatus.variant === 'open'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : shopStatus.variant === 'soon'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                  {shopStatus.status}
                </span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {shopStatus.reason}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Automatic status is computed live from shop opening/closing times and weekly
                holidays.
              </p>
            </div>

            <Link
              to="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-orange-500 transition self-start md:self-auto"
            >
              <Settings className="w-4 h-4 text-orange-500" />
              Edit Timings & Holidays (Shop Admin)
            </Link>
          </div>

          {/* Core Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Shop & Proprietor Details
              </h2>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C]">
                  <dt className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-orange-500" /> Shop Name & Owner
                  </dt>
                  <dd className="font-bold text-slate-900 dark:text-white mt-1">
                    {shopInfo.shopName}
                  </dd>
                  <dd className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    Owner: {shopInfo.ownerName}
                  </dd>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C]">
                  <dt className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-orange-500" /> Opening & Closing Time
                  </dt>
                  <dd className="font-bold text-slate-900 dark:text-white mt-1">
                    {formatTime12h(shopInfo.openTime)} – {formatTime12h(shopInfo.closeTime)}
                  </dd>
                  <dd className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 flex items-center gap-1">
                    <CalendarX className="w-3 h-3 text-rose-500" /> Weekly Holiday:{' '}
                    {shopInfo.weeklyHolidays?.join(', ') || 'None'}
                  </dd>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C] sm:col-span-2">
                  <dt className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" /> Complete Shop Address
                  </dt>
                  <dd className="font-semibold text-slate-900 dark:text-white mt-1">
                    {shopInfo.address}
                  </dd>
                  <dd className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    Landmark: {shopInfo.landmark}
                  </dd>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C]">
                  <dt className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-orange-500" /> Mobile & WhatsApp
                  </dt>
                  <dd className="font-bold text-slate-900 dark:text-white mt-1">
                    {shopInfo.mobile}
                  </dd>
                  <dd className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">
                    WhatsApp: +{shopInfo.whatsappNumber}
                  </dd>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C]">
                  <dt className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-orange-500" /> Email Address
                  </dt>
                  <dd className="font-bold text-slate-900 dark:text-white mt-1 break-all">
                    {shopInfo.email}
                  </dd>
                </div>
              </dl>

              <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/30 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Headphones className="w-4 h-4 text-orange-500" /> Customer Support Information
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  <strong>Response Time:</strong> {shopInfo.supportInfo?.responseTime}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {shopInfo.supportInfo?.deskNote}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                  {shopInfo.supportInfo?.authorizedNotice}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    shopInfo.whatsappNumber,
                    `Hello ${shopInfo.shopName}, I am checking your shop services.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
                <a
                  href={buildTelUrl(shopInfo.mobile)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 text-white text-sm font-semibold transition"
                >
                  <Phone className="w-4 h-4" /> Call Shop
                </a>
                <a
                  href={buildMailtoUrl(shopInfo.email, `Support Query - ${shopInfo.shopName}`, '')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:border-orange-500 transition"
                >
                  <Mail className="w-4 h-4" /> Email Support
                </a>
              </div>
            </div>

            {/* Map & Facilities */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <h2 className="font-bold text-slate-900 dark:text-white text-base">
                    Shop Map Location
                  </h2>
                  <a
                    href={shopInfo.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline"
                  >
                    Open Google Maps →
                  </a>
                </div>
                <iframe
                  title="Shop Map Location"
                  src={shopInfo.mapEmbedUrl}
                  className="w-full h-56 border-0"
                  loading="lazy"
                />
              </div>

              <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Available Facilities
                </h2>
                <ul className="space-y-2.5">
                  {shopInfo.facilities?.map((facility, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <span>{facility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Shop Interior Gallery Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Shop Photos & Interior Gallery
              </h2>
              <Link
                to="/gallery"
                className="text-sm font-semibold text-orange-600 dark:text-orange-400 hover:underline"
              >
                Open Full Gallery →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {interiorPhotos.map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0F2747] border border-slate-200 dark:border-slate-700 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-3">
                    <span className="text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                      {item.category}
                    </span>
                    <div className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                      {item.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
