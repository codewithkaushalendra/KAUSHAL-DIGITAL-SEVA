import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ChevronDown,
  Clock,
  Languages,
  Menu,
  Moon,
  Phone,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { useShop } from '../context/useShop';
import { buildTelUrl } from '../utils/handoff';
import { getTranslations } from '../utils/i18n';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { shopInfo, shopStatus, now, theme, toggleTheme, language, toggleLanguage } = useShop();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const t = getTranslations(language);

  const primaryLinks = [
    { to: '/', label: t.nav.home },
    { to: '/services', label: t.nav.services },
    { to: '/government-forms', label: t.nav.govtForms },
    { to: '/job-alerts', label: t.nav.jobAlerts },
    { to: '/send-documents', label: t.nav.sendDocs },
    { to: '/app-web-development', label: t.nav.webApp },
    { to: '/contact', label: t.nav.contact },
  ];

  const moreLinks = [
    { to: '/about', label: t.nav.about },
    { to: '/printing-services', label: t.nav.printing },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/faqs', label: t.nav.faqs },
    { to: '/admin', label: t.nav.adminFull },
  ];

  const allMobileLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/government-forms', label: t.nav.govtForms },
    { to: '/job-alerts', label: t.nav.jobAlerts },
    { to: '/send-documents', label: t.nav.sendDocs },
    { to: '/printing-services', label: t.nav.printing },
    { to: '/app-web-development', label: t.nav.webApp },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/contact', label: t.nav.contact },
    { to: '/faqs', label: t.nav.faqs },
    { to: '/admin', label: t.nav.adminFull },
  ];

  const brandText = shopInfo.shortName || shopInfo.shopName || '';
  const [brandFirst, ...brandRest] = brandText.split(' ');

  const formattedDate = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const formattedClock = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const statusBadgeClass =
    shopStatus.variant === 'open'
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
      : shopStatus.variant === 'soon'
        ? 'bg-amber-500/20 text-amber-200 border-amber-400/40'
        : 'bg-rose-500/20 text-rose-200 border-rose-400/40';

  const statusDotClass =
    shopStatus.variant === 'open'
      ? 'bg-emerald-400'
      : shopStatus.variant === 'soon'
        ? 'bg-amber-400'
        : 'bg-rose-400';

  return (
    <header className="sticky top-0 z-40 shadow-md no-print">
      {/* Live Status & Digital Clock Top Bar */}
      <div className="bg-[#061326] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-semibold ${statusBadgeClass}`}
            >
              <span className={`w-2 h-2 rounded-full animate-pulse ${statusDotClass}`} />
              {t.statusLabels[shopStatus.status] || shopStatus.status}
            </span>
            <span className="hidden sm:inline text-slate-300">{shopStatus.reason}</span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 ml-auto">
            <div className="inline-flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
              <span className="hidden md:inline text-slate-300">{formattedDate}</span>
              <span className="hidden md:inline text-slate-500">|</span>
              <span className="font-mono-clock font-semibold text-white">{formattedClock}</span>
            </div>

            <a
              href={buildTelUrl(shopInfo.mobile)}
              className="hidden sm:inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 font-medium"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              {shopInfo.mobile}
            </a>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.langAria}
              title={t.langAria}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.langButton}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white transition"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-sky-200" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="bg-white/95 dark:bg-[#0B1F3A]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-2 xl:gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <BrandLogo />
            <div className="leading-tight">
              <div className="font-brand text-lg 2xl:text-xl tracking-normal pr-1 whitespace-nowrap transition-transform duration-300 group-hover:translate-x-0.5">
                <span className="text-[#0B1F3A] dark:text-white">{brandFirst}</span>
                {brandRest.length > 0 && (
                  <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent pr-1">
                    {' '}
                    {brandRest.join(' ')}
                  </span>
                )}
              </div>
              <div className="hidden 2xl:block text-[11px] font-medium text-orange-600 dark:text-orange-400 whitespace-nowrap">
                {shopInfo.tagline}
              </div>
              <div className="h-0.5 w-0 bg-gradient-to-r from-orange-500 to-sky-400 rounded-full transition-all duration-300 group-hover:w-full" />
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5 2xl:gap-1">
            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-2.5 2xl:px-3 py-2 rounded-lg text-xs 2xl:text-sm font-medium whitespace-nowrap transition ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white dark:bg-orange-500 dark:text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* More Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                className="inline-flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-lg text-xs 2xl:text-sm font-medium whitespace-nowrap text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition"
              >
                {t.nav.more} <ChevronDown className="w-4 h-4" />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-1 w-56 rounded-xl bg-white dark:bg-[#0B1F3A] border border-slate-200 dark:border-slate-700 shadow-xl py-1.5 z-50">
                  {moreLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMoreOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm transition ${
                          isActive
                            ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300 font-semibold'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Action */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition"
              title="Shop Admin Panel (localStorage)"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{t.nav.admin}</span>
            </Link>
            <Link
              to="/send-documents"
              className="px-3.5 py-2 rounded-lg text-xs xl:text-sm font-semibold whitespace-nowrap bg-orange-500 hover:bg-orange-600 text-white shadow-sm transition"
            >
              {t.nav.submitDocs}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1F3A] max-h-[78vh] overflow-y-auto px-4 py-3 space-y-1">
            {allMobileLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white dark:bg-orange-500'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
