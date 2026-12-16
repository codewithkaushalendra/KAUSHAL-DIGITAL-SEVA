import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  HardDrive,
  Info,
  Mail,
  MessageCircle,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildMailtoUrl, buildWhatsAppUrl, formatBytes } from '../utils/handoff';

const ACCEPTED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB per file
const MAX_FILES = 5;

const DOC_TYPES = [
  'Aadhaar / Photo ID & Address Proof',
  'Marksheets / Academic Certificates',
  'Passport Photo & Signature',
  'Files for Printing / Scanning / PDF Work',
  'Government Form Supporting Documents',
  'Other / Multiple Documents',
];

export function SendDocumentsPage() {
  const { shopInfo, services, addEnquiry } = useShop();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  useDocumentMeta({
    title: `Send Your Documents to Our Shop | ${shopInfo.shopName}`,
    description:
      'Prepare and hand off PDF or JPG/PNG documents to our cyber cafe counter via WhatsApp, Email, or configured Google Drive integration.',
  });

  const [form, setForm] = useState({
    service: preselectedService || services[0]?.title || 'Online Government Forms',
    customerName: '',
    mobile: '',
    docType: DOC_TYPES[0],
    instructions: '',
    consent: false,
  });
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState('');
  const [errors, setErrors] = useState({});
  const [handoffResult, setHandoffResult] = useState(null);

  const handleFileChange = (e) => {
    setFileError('');
    const picked = Array.from(e.target.files || []);
    if (files.length + picked.length > MAX_FILES) {
      setFileError(`You can select up to ${MAX_FILES} files at once.`);
      return;
    }

    const valid = [];
    for (const file of picked) {
      if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
        setFileError(
          `Unsupported format "${file.name}". Only PDF, JPG, and PNG files are allowed.`
        );
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setFileError(`"${file.name}" exceeds the 10 MB per-file limit.`);
        continue;
      }
      valid.push({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 6)}`,
        file,
        name: file.name,
        size: file.size,
        type: file.type,
      });
    }

    if (valid.length > 0) {
      setFiles((prev) => [...prev, ...valid]);
    }
    e.target.value = '';
  };

  const removeFile = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const validate = () => {
    const errs = {};
    if (!form.customerName.trim()) errs.customerName = 'Please enter your full name.';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.mobile.trim())) {
      errs.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.service.trim()) errs.service = 'Please select a service.';
    if (!form.consent) {
      errs.consent = 'Please accept the Privacy Policy & lawful document consent before continuing.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildHandoffText = () => {
    const fileSummary =
      files.length > 0
        ? files.map((f, i) => `${i + 1}. ${f.name} (${formatBytes(f.size)})`).join('\n')
        : 'No files pre-selected (will attach / discuss directly)';

    return (
      `Document Submission Request — ${shopInfo.shopName}\n` +
      `Customer Name: ${form.customerName.trim()}\n` +
      `Mobile: ${form.mobile.trim()}\n` +
      `Required Service: ${form.service}\n` +
      `Document Type: ${form.docType}\n` +
      `Prepared Files:\n${fileSummary}\n` +
      `Instructions: ${form.instructions.trim() || 'None'}`
    );
  };

  const handleWhatsAppHandoff = () => {
    if (!validate()) return;
    const msg = buildHandoffText();
    const url = buildWhatsAppUrl(shopInfo.whatsappNumber, msg);
    const opened = window.open(url, '_blank', 'noopener');

    // Store only metadata enquiry locally—never binary file data!
    addEnquiry({
      type: 'Document Handoff (WhatsApp)',
      name: form.customerName.trim(),
      mobile: form.mobile.trim(),
      topic: form.service,
      message: `${form.docType} | Files listed: ${files.length} | ${
        form.instructions.trim() || 'No extra note'
      }`,
      channel: 'WhatsApp',
    });

    setHandoffResult({
      tone: 'success',
      title: 'WhatsApp Handoff Initiated',
      detail: opened
        ? 'WhatsApp opened with your prefilled service details. Please attach your selected PDF/JPG/PNG files directly inside that WhatsApp chat and hit Send.'
        : 'WhatsApp link was triggered. If your browser blocked the popup, click "Open WhatsApp Manually" below and attach your files inside the chat.',
      fallbackUrl: url,
    });
  };

  const handleEmailHandoff = () => {
    if (!validate()) return;
    const subject = `Documents for ${form.service} — ${form.customerName.trim()}`;
    const body = buildHandoffText();
    const mailto = buildMailtoUrl(shopInfo.email, subject, body);

    addEnquiry({
      type: 'Document Handoff (Email)',
      name: form.customerName.trim(),
      mobile: form.mobile.trim(),
      topic: form.service,
      message: `${form.docType} | Files listed: ${files.length} | ${
        form.instructions.trim() || 'No extra note'
      }`,
      channel: 'Email',
    });

    window.location.href = mailto;
    setHandoffResult({
      tone: 'success',
      title: 'Email Composer Opened',
      detail:
        'Your default email app was launched with a prefilled request. Standard mailto links cannot auto-attach local files—please attach your selected files in your email client before sending.',
      fallbackUrl: mailto,
    });
  };

  const handleGoogleDriveHandoff = () => {
    if (!validate()) return;
    const { googleDriveClientId, googleDriveFolderId } = shopInfo.integrations || {};
    if (!googleDriveClientId || !googleDriveFolderId) {
      setHandoffResult({
        tone: 'warning',
        title: 'Google Drive OAuth Integration Not Configured',
        detail:
          'Direct Google Drive uploads require valid Google OAuth Client ID and Target Folder ID configured in Settings / Shop Admin. Because OAuth credentials are not configured yet, no file has been uploaded. Please use WhatsApp or Email handoff, or configure Google OAuth in the Shop Admin panel.',
      });
      return;
    }

    // Integration-ready branch when credentials are provided by shop owner:
    const driveFolderUrl = `https://drive.google.com/drive/folders/${encodeURIComponent(
      googleDriveFolderId
    )}`;
    setHandoffResult({
      tone: 'info',
      title: 'Google Drive Target Folder Ready (OAuth Required)',
      detail:
        'Drive Folder ID is configured. Authenticate with your Google account in the opened Drive workspace to confirm file upload (we never mark a file uploaded until Google Drive confirms).',
      fallbackUrl: driveFolderUrl,
    });
    window.open(driveFolderUrl, '_blank', 'noopener');
  };

  const isDriveConfigured = Boolean(
    shopInfo.integrations?.googleDriveClientId && shopInfo.integrations?.googleDriveFolderId
  );

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Document Submission"
        title="Send Your Documents to Our Shop"
        subtitle="Select your service, validate PDF/JPG/PNG files locally, and hand off securely through WhatsApp, Email, or configured Google Drive."
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-5xl mx-auto px-4 space-y-6">
          {/* Privacy & Format Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  100% Private Local File Validation
                </div>
                <p>
                  Selected documents stay strictly in your browser memory—nothing is stored in
                  public galleries or unconfigured servers.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  Accepted Formats & File Size
                </div>
                <p>
                  <strong>Formats:</strong> PDF, JPG, JPEG, PNG • <strong>Max Size:</strong> 10 MB
                  per file (up to {MAX_FILES} files).
                </p>
              </div>
            </div>
          </div>

          {/* Main Form Card */}
          <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 md:p-8 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Required Service *
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {preselectedService &&
                    !services.some((s) => s.title === preselectedService) && (
                      <option value={preselectedService}>{preselectedService}</option>
                    )}
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title} ({s.category})
                    </option>
                  ))}
                </select>
                {errors.service && <p className="text-xs text-rose-500 mt-1">{errors.service}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Document Type
                </label>
                <select
                  value={form.docType}
                  onChange={(e) => setForm({ ...form, docType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {DOC_TYPES.map((dt) => (
                    <option key={dt} value={dt}>
                      {dt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                {errors.customerName && (
                  <p className="text-xs text-rose-500 mt-1">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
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

            {/* File Attachment Drop Area */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Attach PDF / JPG / PNG Files for Verification (Max {MAX_FILES} files, 10 MB each)
              </label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-orange-500 rounded-2xl p-6 bg-slate-50 dark:bg-[#08172C] cursor-pointer transition text-center">
                <UploadCloud className="w-8 h-8 text-orange-500 mb-2" />
                <span className="text-sm font-semibold text-slate-800 dark:text-white">
                  Click to select PDF, JPG, or PNG files
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Files are validated locally for format & size before you attach them in WhatsApp /
                  Email.
                </span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {fileError && (
                <p className="text-xs text-rose-500 mt-2 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {fileError}
                </p>
              )}

              {files.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {files.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#08172C] border border-slate-200 dark:border-slate-700 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-orange-500 shrink-0" />
                        <span className="font-semibold text-slate-800 dark:text-white truncate">
                          {item.name}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 shrink-0">
                          ({formatBytes(item.size)})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-rose-500 hover:text-rose-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Special Instructions (Print copies, colour/B&W, exam sizing, pickup time)
              </label>
              <textarea
                rows={3}
                value={form.instructions}
                onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                placeholder="e.g. Print 2 colour copies on glossy paper, compress PDF under 200KB... (Never write Aadhaar OTPs or passwords)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#08172C] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Government Compliance & Privacy Consent */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#08172C] border border-slate-200 dark:border-slate-700 space-y-1.5">
              <label className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-0.5 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
                />
                <span>
                  I confirm these documents are genuine and shared with lawful consent for my
                  selected service only. I agree to the{' '}
                  <Link to="/privacy-policy" className="text-orange-600 dark:text-orange-400 underline font-semibold">
                    Privacy Policy
                  </Link>{' '}
                  &amp;{' '}
                  <Link to="/terms-conditions" className="text-orange-600 dark:text-orange-400 underline font-semibold">
                    Government Compliance Rules
                  </Link>{' '}
                  (never share Aadhaar OTPs or bank PINs).
                </span>
              </label>
              {errors.consent && <p className="text-xs text-rose-500">{errors.consent}</p>}
            </div>

            {/* Handoff Feedback Banner */}
            {handoffResult && (
              <div
                className={`p-4 rounded-xl border text-xs sm:text-sm space-y-2 ${
                  handoffResult.tone === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                    : handoffResult.tone === 'warning'
                      ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-200'
                      : 'bg-sky-50 dark:bg-sky-500/15 border-sky-200 dark:border-sky-500/30 text-sky-900 dark:text-sky-200'
                }`}
              >
                <div className="font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {handoffResult.title}
                </div>
                <p>{handoffResult.detail}</p>
                {handoffResult.fallbackUrl && (
                  <a
                    href={handoffResult.fallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-bold underline"
                  >
                    Open Handoff Link →
                  </a>
                )}
              </div>
            )}

            {/* Handoff Action Buttons */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Choose how to hand off your request & documents:
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppHandoff}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp (Manual Attach)
                </button>

                <button
                  type="button"
                  onClick={handleEmailHandoff}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1F3A] dark:bg-orange-500 hover:bg-slate-800 dark:hover:bg-orange-600 text-white font-bold text-sm transition"
                >
                  <Mail className="w-4 h-4" />
                  Send via Email (mailto)
                </button>

                <button
                  type="button"
                  onClick={handleGoogleDriveHandoff}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-600 hover:border-orange-500 text-slate-700 dark:text-slate-200 font-semibold text-sm transition"
                >
                  <HardDrive className="w-4 h-4 text-orange-500" />
                  Google Drive ({isDriveConfigured ? 'OAuth Ready' : 'Setup Required'})
                </button>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Shop owners can configure Google Drive OAuth Client ID & Folder ID inside{' '}
                <Link to="/admin" className="text-orange-600 dark:text-orange-400 underline">
                  Shop Admin Panel
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
