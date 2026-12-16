import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PrivacyPolicyPage() {
  const { shopInfo } = useShop();

  useDocumentMeta({
    title: `Privacy Policy & Data Protection | ${shopInfo.shopName}`,
    description: `Privacy policy for ${shopInfo.shopName} covering citizen document safety, UIDAI & DPDP Act data protection, browser storage, and lawful consent.`,
  });

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Privacy Policy"
        title="Privacy Policy & Citizen Data Protection"
        subtitle={`How ${shopInfo.shopName} protects customer documents, Aadhaar/KYC privacy, and digital records under Indian digital compliance standards.`}
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong>Independent Facilitation & Citizen Privacy Pledge:</strong>{' '}
              {shopInfo.shopName} is an independent digital service center—not a government body.
              We follow strict data-minimization, purpose-limitation, and zero public document
              exposure practices aligned with UIDAI, IT Act, and Indian Digital Personal Data
              Protection (DPDP) principles.
            </div>
          </div>

          <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 md:p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                1. Purpose Limitation & Minimal Data Collection
              </h2>
              <p>
                We collect only the contact details (name, mobile number, and service instructions)
                necessary to assist you with your requested cyber cafe, printing, government portal,
                or software development enquiry. Never submit bank PINs, passwords, or Aadhaar OTPs
                in public web forms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                2. Aadhaar, KYC & Government Document Safety (UIDAI Rules)
              </h2>
              <p>
                In compliance with UIDAI guidelines, this website never collects, validates, or
                stores Aadhaar numbers, biometric templates, or e-KYC responses in browser storage
                or public galleries. Masked Aadhaar is encouraged for non-biometric print/check
                tasks, and live Aadhaar/OTP authentication is performed solely by the customer on
                authorized official portals.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                3. No Public Storage of Customer Files
              </h2>
              <p>
                Files selected in the{' '}
                <Link to="/send-documents" className="text-orange-600 dark:text-orange-400 underline">
                  Document Submission
                </Link>{' '}
                or{' '}
                <Link to="/printing-services" className="text-orange-600 dark:text-orange-400 underline">
                  File Inspector
                </Link>{' '}
                tools remain strictly inside your local browser memory for format and size checks.
                No customer file is ever uploaded to public servers or displayed in our photo
                gallery.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                4. Explicit Consent for WhatsApp, Email & Google Drive
              </h2>
              <p>
                Document handoffs occur only when you explicitly confirm consent and launch WhatsApp,
                your Email app, or a properly configured Google Drive OAuth upload. Only non-sensitive
                request metadata (your name, mobile number, and requested service) is logged locally
                for follow-up.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                5. Browser localStorage Usage
              </h2>
              <p>
                Shop timings, language preference (English/Hindi), theme preference (Dark/Light),
                and local enquiry logs are saved only inside your browser&apos;s{' '}
                <code>localStorage</code>. Clearing browser data removes these records immediately.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                6. Grievance & Data Deletion Contact
              </h2>
              <p>
                You may request deletion of any temporary print/scan file at our counter immediately
                after service completion. For privacy grievances or correction requests, contact{' '}
                <strong>{shopInfo.ownerName}</strong> at {shopInfo.email} or {shopInfo.mobile}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
