import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildMailtoUrl, buildTelUrl, buildWhatsAppUrl } from '../utils/handoff';
import { formatTime12h } from '../utils/shopStatus';

export function ContactPage() {
  const { shopInfo, shopStatus } = useShop();

  useDocumentMeta({
    title: `Contact Us | ${shopInfo.shopName}`,
    description: `Contact ${shopInfo.shopName} via phone, WhatsApp, email, or visit our counter. Automatic live shop status and directions.`,
  });

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Contact Us"
        title="Contact & Visit Our Digital Service Center"
        subtitle="Reach out for government form queries, document preparation, printing rates, or website and mobile app consultation."
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Direct Contact Channels
                  </h2>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      shopStatus.variant === 'open'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : shopStatus.variant === 'soon'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                    }`}
                  >
                    {shopStatus.status}
                  </span>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Shop Address</div>
                      <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">
                        {shopInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Phone & Call</div>
                      <a
                        href={buildTelUrl(shopInfo.mobile)}
                        className="text-orange-600 dark:text-orange-400 font-semibold text-xs hover:underline"
                      >
                        {shopInfo.mobile}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Email Support</div>
                      <a
                        href={buildMailtoUrl(shopInfo.email, `Support - ${shopInfo.shopName}`, '')}
                        className="text-orange-600 dark:text-orange-400 font-semibold text-xs hover:underline break-all"
                      >
                        {shopInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Timings</div>
                      <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">
                        {formatTime12h(shopInfo.openTime)} – {formatTime12h(shopInfo.closeTime)} •
                        Weekly Holiday: {shopInfo.weeklyHolidays?.join(', ') || 'None'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      shopInfo.whatsappNumber,
                      `Hello ${shopInfo.shopName}, I would like to connect with your desk.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Chat
                  </a>
                  <a
                    href={buildTelUrl(shopInfo.mobile)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 text-white text-xs font-bold"
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a
                    href={shopInfo.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold"
                  >
                    <MapPin className="w-4 h-4 text-orange-500" /> Directions
                  </a>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <iframe
                  title="Shop Map"
                  src={shopInfo.mapEmbedUrl}
                  className="w-full h-56 border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                heading="Ask a Question or Book Service Assistance"
                subtitle="Send your query via WhatsApp, Email, or save locally for quick follow-up."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
