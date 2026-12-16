import { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { useShop } from '../context/useShop';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/handoff';

export function EnquiryForm({
  heading = 'Quick Customer Enquiry',
  subtitle = 'Ask about any government form, document checklist, printing rate, or service timing.',
  defaultTopic = 'General Service Enquiry',
}) {
  const { shopInfo, addEnquiry } = useShop();
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    topic: defaultTopic,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [savedNotice, setSavedNotice] = useState(null);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.mobile.trim())) {
      errs.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      errs.message = 'Please describe your query briefly.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildMessage = () =>
    `Hello ${shopInfo.shopName},\nName: ${form.name}\nMobile: ${form.mobile}\nTopic: ${form.topic}\nQuery: ${form.message}`;

  const handleSave = (channel) => {
    if (!validate()) return;
    addEnquiry({
      type: 'Customer Enquiry',
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      topic: form.topic,
      message: form.message.trim(),
      channel,
    });

    if (channel === 'WhatsApp') {
      window.open(buildWhatsAppUrl(shopInfo.whatsappNumber, buildMessage()), '_blank', 'noopener');
      setSavedNotice('WhatsApp chat window opened with your prefilled enquiry & saved locally.');
    } else if (channel === 'Email') {
      window.location.href = buildMailtoUrl(
        shopInfo.email,
        `Customer Enquiry: ${form.topic} (${form.name})`,
        buildMessage()
      );
      setSavedNotice('Email client opened with your prefilled enquiry & saved locally.');
    } else {
      setSavedNotice('Enquiry saved locally in this browser (visible in Shop Admin Panel).');
    }
  };

  return (
    <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{heading}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 mb-5">{subtitle}</p>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Amit Verma"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              Mobile / WhatsApp Number *
            </label>
            <input
              type="tel"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              placeholder="e.g. 9876543210"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {errors.mobile && <p className="text-xs text-rose-500 mt-1">{errors.mobile}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
            Query Category
          </label>
          <select
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option>General Service Enquiry</option>
            <option>Government Form / Certificate Query</option>
            <option>Job Alert / Admit Card / Result Query</option>
            <option>Printing / Scanning / Photo Service</option>
            <option>Website or Mobile App Development</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
            Your Message / Requirement *
          </label>
          <textarea
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Write your question or service details..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {errors.message && <p className="text-xs text-rose-500 mt-1">{errors.message}</p>}
        </div>

        {savedNotice && (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{savedNotice}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => handleSave('WhatsApp')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition"
          >
            <MessageCircle className="w-4 h-4" />
            Send on WhatsApp
          </button>
          <button
            type="button"
            onClick={() => handleSave('Email')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] dark:bg-slate-700 hover:bg-slate-800 text-white text-sm font-semibold transition"
          >
            <Mail className="w-4 h-4" />
            Send via Email
          </button>
          <button
            type="button"
            onClick={() => handleSave('Local Save')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 hover:border-orange-500 text-slate-700 dark:text-slate-200 text-sm font-semibold transition"
          >
            <Send className="w-4 h-4 text-orange-500" />
            Save Enquiry
          </button>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Privacy Notice: Enquiries are used only for service support. Do not enter Aadhaar numbers,
          OTPs, or bank PINs in enquiry forms.
        </p>
      </div>
    </div>
  );
}
