import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Rocket,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop';
import { DEV_SERVICES_LIST, DEV_TECH_STACK } from '../data/defaultData';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/handoff';

const FEATURE_OPTIONS = [
  'Admin Dashboard',
  'WhatsApp Integration',
  'Online Payment / UPI',
  'Student / Customer Login',
  'SEO & Google Indexing',
  'Play Store Android APK',
  'SMS / Email Alerts',
  'Invoice / PDF Generator',
];

const DEV_PROCESS = [
  {
    step: '01',
    title: 'Free Consultation',
    desc: 'Share your business, school, or app idea. We map pages, features, and transparent pricing.',
  },
  {
    step: '02',
    title: 'Modern UI Prototype',
    desc: 'Clean, mobile-first Navy/Custom branded design preview before coding begins.',
  },
  {
    step: '03',
    title: 'Build & Testing',
    desc: 'Fast, secure React/Android development tested across mobile, tablet, and desktop.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    desc: 'Domain, hosting, Play Store guidance, SEO setup, and ongoing maintenance.',
  },
];

export function DevShowcaseSection({ compact = false }) {
  const { shopInfo, projects, addEnquiry } = useShop();
  const formRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    projectType: 'Business Website Development',
    platform: 'Website',
    features: ['Admin Dashboard', 'WhatsApp Integration', 'SEO & Google Indexing'],
    budget: '₹10,000 – ₹25,000',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState('');

  const jumpToForm = (platform, projectType) => {
    setForm((prev) => ({
      ...prev,
      platform: platform || prev.platform,
      projectType: projectType || prev.projectType,
    }));
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const toggleFeature = (feat) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.includes(feat)
        ? prev.features.filter((f) => f !== feat)
        : [...prev.features, feat],
    }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Customer name is required.';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.mobile.trim())) {
      errs.mobile = 'Valid mobile number is required.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      errs.description = 'Please describe your project idea (at least 10 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const formatSummary = () =>
    `New Website / App Development Enquiry (${shopInfo.shopName})\n` +
    `Name: ${form.name}\nMobile: ${form.mobile}\nPlatform: ${form.platform}\n` +
    `Project Type: ${form.projectType}\nBudget: ${form.budget}\n` +
    `Required Features: ${form.features.join(', ') || 'Standard'}\n` +
    `Description: ${form.description}`;

  const submitEnquiry = (channel) => {
    if (!validate()) return;
    addEnquiry({
      type: 'App & Web Development',
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      topic: `${form.platform} — ${form.projectType}`,
      budget: form.budget,
      features: form.features,
      message: form.description.trim(),
      channel,
    });

    if (channel === 'WhatsApp') {
      window.open(buildWhatsAppUrl(shopInfo.whatsappNumber, formatSummary()), '_blank', 'noopener');
      setStatusMsg('WhatsApp opened with your project brief and saved in local enquiries.');
    } else {
      window.location.href = buildMailtoUrl(
        shopInfo.email,
        `Project Enquiry: ${form.projectType} (${form.name})`,
        formatSummary()
      );
      setStatusMsg('Email composer opened with your project brief and saved in local enquiries.');
    }
  };

  const displayedProjects = compact ? projects.slice(0, 3) : projects;

  return (
    <section
      id="app-web-dev"
      className="relative py-16 md:py-20 bg-gradient-to-br from-[#061326] via-[#0B1F3A] to-[#112A4B] text-white overflow-hidden"
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 space-y-14">
        {/* Top Highlighted Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Special Software & Digital Studio
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              Want Your Own Website or Mobile App?{' '}
              <span className="text-orange-400">We Can Build It!</span>
            </h2>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl">
              Beyond cyber cafe services, our dedicated in-house tech team designs fast,
              mobile-friendly Business Websites, E-Commerce Stores, School & Coaching Portals,
              Billing Software, and Android Apps tailored to your budget.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => jumpToForm('Website', 'Business Website Development')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg transition"
              >
                <Globe className="w-4 h-4" />
                Request a Website
              </button>
              <button
                type="button"
                onClick={() => jumpToForm('Android App', 'Android App Development')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0B1F3A] hover:bg-slate-100 font-bold text-sm shadow-lg transition"
              >
                <Smartphone className="w-4 h-4 text-orange-500" />
                Request an Android App
              </button>
              <button
                type="button"
                onClick={() => jumpToForm('Website & Mobile App', 'Custom Web Applications')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 hover:border-orange-400 text-white font-semibold text-sm transition"
              >
                <Rocket className="w-4 h-4 text-orange-400" />
                Get a Free Consultation
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#08172C]">
              <img
                src="/images/dev-showcase.jpg"
                alt="Custom Website and Mobile App Development Showcase"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* All 20 App & Web Services */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Code2 className="w-5 h-5 text-orange-400" />
                20+ Website, App & Software Solutions We Build
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Click any solution below to pre-select it in our project enquiry form.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
            {DEV_SERVICES_LIST.map((serviceName) => (
              <button
                key={serviceName}
                type="button"
                onClick={() =>
                  jumpToForm(
                    serviceName.includes('App') ? 'Android App' : 'Website',
                    serviceName
                  )
                }
                className="text-left px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-400/50 text-xs sm:text-sm font-medium text-slate-100 flex items-center gap-2 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{serviceName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project Showcase Cards */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">Project Showcase & Featured Builds</h3>
              <p className="text-sm text-slate-300 mt-1">
                Explore websites, software suites, and Android apps crafted for local
                businesses & institutions.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="text-sm font-semibold text-orange-400 hover:text-orange-300 transition"
            >
              View Full Portfolio →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayedProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-[#0F2747] rounded-2xl border border-white/10 overflow-hidden flex flex-col hover:-translate-y-1 transition-transform"
              >
                <div className="relative h-44 bg-slate-900">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-orange-500 text-white">
                    FEATURED
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#061326]/90 text-slate-100">
                    {proj.type}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-semibold text-orange-400">{proj.category}</div>
                  <h4 className="font-bold text-lg text-white mt-1">{proj.title}</h4>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed flex-1">
                    {proj.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {proj.tech?.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-white/10 text-[11px] text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Development Process & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-5">
              <Layers className="w-5 h-5 text-orange-400" />
              Our 4-Step Development Process
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DEV_PROCESS.map((item) => (
                <div key={item.step} className="p-4 rounded-xl bg-[#08172C] border border-white/10">
                  <span className="text-xs font-extrabold text-orange-400">STEP {item.step}</span>
                  <h4 className="font-bold text-white mt-1">{item.title}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-5">
              <Cpu className="w-5 h-5 text-orange-400" />
              Modern Technologies We Use
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DEV_TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="p-3.5 rounded-xl bg-[#08172C] border border-white/10 flex flex-col"
                >
                  <span className="font-bold text-sm text-white">{tech.name}</span>
                  <span className="text-xs text-slate-400 mt-0.5">{tech.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Enquiry Form */}
        <div
          ref={formRef}
          className="bg-white text-slate-900 dark:bg-[#0F2747] dark:text-white rounded-2xl p-6 md:p-8 shadow-2xl border border-slate-200 dark:border-slate-700"
        >
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              Start Your Digital Project
            </span>
            <h3 className="text-2xl font-extrabold mt-1">
              Project Enquiry & Free Consultation Form
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Tell us what you want to build and submit directly via WhatsApp or Email.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Customer Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Mobile Number *</label>
              <input
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="10-digit WhatsApp/Call number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {errors.mobile && <p className="text-xs text-rose-500 mt-1">{errors.mobile}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Website or App</label>
              <select
                value={form.platform}
                onChange={(e) => setForm({ ...form, platform: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option>Website</option>
                <option>Android App</option>
                <option>Website & Mobile App</option>
                <option>Business / Billing Software</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Project Type</label>
              <select
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {DEV_SERVICES_LIST.map((srv) => (
                  <option key={srv}>{srv}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Estimated Budget</label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option>₹5,000 – ₹10,000 (Starter / Landing)</option>
                <option>₹10,000 – ₹25,000 (Business / School Site)</option>
                <option>₹25,000 – ₹50,000 (E-Commerce / App)</option>
                <option>₹50,000+ (Custom Software & Multi-Platform)</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold mb-2">Required Features</label>
            <div className="flex flex-wrap gap-2">
              {FEATURE_OPTIONS.map((feat) => {
                const active = form.features.includes(feat);
                return (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      active
                        ? 'bg-orange-500 text-white border-orange-500'
                        : 'bg-slate-50 dark:bg-[#08172C] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-orange-400'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {feat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold mb-1">Project Description *</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your business/institute, pages needed, reference websites, or target launch date..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.description && (
              <p className="text-xs text-rose-500 mt-1">{errors.description}</p>
            )}
          </div>

          {statusMsg && (
            <div className="mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/40 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => submitEnquiry('WhatsApp')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition"
            >
              <MessageCircle className="w-4 h-4" />
              Submit via WhatsApp
            </button>
            <button
              type="button"
              onClick={() => submitEnquiry('Email')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 hover:bg-slate-800 dark:hover:bg-orange-600 text-white font-bold text-sm transition"
            >
              <Mail className="w-4 h-4" />
              Submit via Email
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
