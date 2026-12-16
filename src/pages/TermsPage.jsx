import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function TermsPage() {
  const { shopInfo } = useShop();

  useDocumentMeta({
    title: `Terms, Conditions & Government Rules | ${shopInfo.shopName}`,
    description: `Terms, government compliance rules, official portal verification notice, and service guidelines for ${shopInfo.shopName}.`,
  });

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Terms & Compliance"
        title="Terms, Conditions & Government Compliance Rules"
        subtitle={`Lawful service guidelines, official portal verification notice, and regulatory boundaries for ${shopInfo.shopName}.`}
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 md:p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                1. Independent Digital Facilitation Center (Non-Government Entity)
              </h2>
              <p>
                {shopInfo.shopName} is a private cyber cafe and digital service center offering
                assisted form filling, printing, scanning, and software services. We are{' '}
                <strong>not an official Government of India website or ministry</strong>. All
                government forms, scholarships, and scheme applications are processed strictly on
                their respective official government portals.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                2. Lawful Use & Genuine Documents (IT Act & Indian Law)
              </h2>
              <p>
                Customers must provide only genuine, accurate, and legally valid identity and
                supporting documents. Requests involving document tampering, forged certificates,
                unauthorized access, impersonation, or unlawful cyber activity are strictly refused
                in accordance with applicable Indian laws and cyber cafe rules.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                3. Customer On-Screen Verification & Portal Verification
              </h2>
              <p>
                Customers must verify all entered details (name spelling, date of birth, category,
                photo, signature, and bank details) on-screen before final portal lock. Always
                verify live schedules, vacancies, and eligibility criteria on the official{' '}
                <code>.gov.in</code> / <code>.nic.in</code> / <code>.ac.in</code> portal linked on
                each card.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                4. Authorized Services Boundary (UIDAI, Banking & Insurance)
              </h2>
              <p>
                Aadhaar-related assistance, Banking Correspondent (AEPS/DMT) services, and Insurance
                facilitation are rendered strictly within authorized regulatory portals with live
                customer presence, OTP, or biometric consent. Transparent receipts are provided for
                official portal payments and counter service charges.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                5. Website & Mobile App Development & Privacy
              </h2>
              <p>
                Project quotes, timelines, and deliverables for custom websites, billing software, or
                Android applications are finalized in writing after consultation. Please review our{' '}
                <Link to="/privacy-policy" className="text-orange-600 dark:text-orange-400 underline">
                  Privacy Policy
                </Link>{' '}
                for full details on citizen data safety.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
