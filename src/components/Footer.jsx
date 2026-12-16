import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { useShop } from '../context/useShop';
import { buildMailtoUrl, buildTelUrl, buildWhatsAppUrl } from '../utils/handoff';
import { getTranslations } from '../utils/i18n';
import { formatTime12h } from '../utils/shopStatus';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { shopInfo, shopStatus, now, language } = useShop();
  const t = getTranslations(language);
  const [brandFirst, ...brandRest] = (shopInfo.shopName || '').split(' ');

  const waUrl = buildWhatsAppUrl(
    shopInfo.whatsappNumber,
    `Hello ${shopInfo.shopName}, I have a query regarding your digital services.`
  );

  return (
    <footer className="bg-[#061326] text-slate-300 border-t border-white/10 no-print">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="space-y-4">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <BrandLogo size="lg" />
            <div>
              <h2 className="font-brand text-2xl tracking-normal pr-1">
                <span className="text-white">{brandFirst}</span>
                {brandRest.length > 0 && (
                  <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent pr-1">
                    {' '}
                    {brandRest.join(' ')}
                  </span>
                )}
              </h2>
              <p className="text-xs font-semibold text-orange-400 mt-0.5">{shopInfo.tagline}</p>
            </div>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Complete online digital service center for government forms, job alerts, printing,
            document services, authorized digital assistance, and custom website & mobile app
            development.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
            <Clock className="w-4 h-4 text-orange-400 shrink-0" />
            <span>
              <strong className="text-white">{shopStatus.status}</strong> •{' '}
              {formatTime12h(shopInfo.openTime)} – {formatTime12h(shopInfo.closeTime)} (Closed:{' '}
              {shopInfo.weeklyHolidays?.join(', ') || 'None'})
            </span>
          </div>
        </div>

        {/* Services & Portals */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
            {t.footer.servicesHeading}
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/services" className="hover:text-orange-400 transition">
                All Cyber Cafe Services
              </Link>
            </li>
            <li>
              <Link to="/government-forms" className="hover:text-orange-400 transition">
                Government Forms & Certificates
              </Link>
            </li>
            <li>
              <Link to="/job-alerts" className="hover:text-orange-400 transition">
                Latest Forms, Yojanas & Alerts
              </Link>
            </li>
            <li>
              <Link to="/printing-services" className="hover:text-orange-400 transition">
                Printing & Photo Services
              </Link>
            </li>
            <li>
              <Link to="/send-documents" className="hover:text-orange-400 transition">
                Send Documents Online
              </Link>
            </li>
            <li>
              <Link to="/app-web-development" className="hover:text-orange-400 transition">
                App & Web Development
              </Link>
            </li>
          </ul>
        </div>

        {/* Explore Pages */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
            {t.footer.quickLinksHeading}
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-orange-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-orange-400 transition">
                About Our Shop
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className="hover:text-orange-400 transition">
                Project Portfolio
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-orange-400 transition">
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="hover:text-orange-400 transition">
                FAQs & Help
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-orange-400 transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-orange-400 transition">
                Shop Admin Panel
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 text-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
            {t.footer.reachHeading}
          </h3>
          <div className="flex items-start gap-2.5 text-slate-400">
            <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-1" />
            <span>{shopInfo.address}</span>
          </div>
          <a
            href={buildTelUrl(shopInfo.mobile)}
            className="flex items-center gap-2.5 hover:text-orange-400 transition"
          >
            <Phone className="w-4 h-4 text-orange-400 shrink-0" />
            <span>{shopInfo.mobile}</span>
          </a>
          <a
            href={buildMailtoUrl(shopInfo.email, `Enquiry - ${shopInfo.shopName}`, '')}
            className="flex items-center gap-2.5 hover:text-orange-400 transition break-all"
          >
            <Mail className="w-4 h-4 text-orange-400 shrink-0" />
            <span>{shopInfo.email}</span>
          </a>

          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
            >
              <MessageCircle className="w-4 h-4" />
              {t.footer.whatsappChat}
            </a>
            <a
              href={shopInfo.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition"
            >
              <MapPin className="w-4 h-4" />
              {t.footer.directions}
            </a>
          </div>
        </div>
      </div>

      {/* Transparency & Legal Strip */}
      <div className="border-t border-white/10 bg-[#040D1B]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
            <span>
              Independent Digital Service Center (not a government portal). All services follow
              UIDAI, IT Act &amp; Privacy Policy rules; verify live notices on official .gov.in
              websites.
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link to="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link to="/terms-conditions" className="hover:text-white transition">
              Terms & Conditions
            </Link>
            <span>© {now.getFullYear()} {shopInfo.shortName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
