import { useState } from 'react';
import { Calculator, FileSearch, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { formatBytes } from '../utils/handoff';

export function PrintingServicesPage() {
  const { shopInfo, services } = useShop();

  useDocumentMeta({
    title: `Printing, Passport Photo & Document Services | ${shopInfo.shopName}`,
    description:
      'Black & white printing, colour printing, photocopy, scanning, lamination, passport photo studio, PDF compressing, PDF/Word conversion, and document upload.',
  });

  const printServices = services.filter((s) => s.category === 'Printing & Document Services');

  // Interactive Local Print Cost Estimator (Demo Rates)
  const [bwPages, setBwPages] = useState(10);
  const [colorPages, setColorPages] = useState(2);
  const [laminationCount, setLaminationCount] = useState(1);
  const [passportPack, setPassportPack] = useState(0);

  const estimatedTotal =
    bwPages * 2 + colorPages * 10 + laminationCount * 20 + passportPack * 50;

  // Interactive Local File Size / Dimension Checker
  const [inspectedFile, setInspectedFile] = useState(null);

  const inspectFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const baseInfo = {
      name: file.name,
      type: file.type || 'Unknown',
      sizeBytes: file.size,
      sizeFormatted: formatBytes(file.size),
      dimensions: null,
    };

    if (file.type.startsWith('image/')) {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        setInspectedFile({
          ...baseInfo,
          dimensions: `${img.width} × ${img.height} px`,
        });
        URL.revokeObjectURL(url);
      };
      img.src = url;
    } else {
      setInspectedFile(baseInfo);
    }
  };

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Printing & Photo Services"
        title="Printing, Passport Studio & Document Tools"
        subtitle="Instant B&W and colour laser prints, heavy thermal lamination, studio-lit passport photos, scanning, and portal-ready PDF/image sizing."
        showPrint
      />

      <section className="py-12 bg-slate-50 dark:bg-[#08172C]">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          {/* Interactive Tools Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 no-print">
            {/* Print Rate Estimator */}
            <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-orange-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Instant Print & Service Estimator
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    B&W Pages (₹2/pg)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={bwPages}
                    onChange={(e) => setBwPages(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Colour Pages (₹10/pg)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={colorPages}
                    onChange={(e) => setColorPages(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    A4 / ID Lamination (₹20/ea)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={laminationCount}
                    onChange={(e) => setLaminationCount(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Passport Photo Pack (₹50/8pcs)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={passportPack}
                    onChange={(e) => setPassportPack(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-300">Estimated Counter Total</div>
                  <div className="text-2xl font-extrabold text-orange-400">₹{estimatedTotal}</div>
                </div>
                <Link
                  to="/send-documents?service=Black%20%26%20White%20Printing"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold"
                >
                  <Printer className="w-4 h-4" /> Send Files to Print
                </Link>
              </div>
            </div>

            {/* Client-Side Exam File Inspector */}
            <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
              <div className="flex items-center gap-2">
                <FileSearch className="w-5 h-5 text-orange-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Portal File Size & Pixel Inspector
                </h2>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Check your photo, signature, or PDF file size right in your browser before
                uploading to job or scholarship portals. Nothing leaves your device.
              </p>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={inspectFile}
                className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-orange-500 file:text-white hover:file:bg-orange-600"
              />

              {inspectedFile ? (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C] border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                  <div>
                    <strong>File:</strong> {inspectedFile.name}
                  </div>
                  <div>
                    <strong>Exact Size:</strong>{' '}
                    <span className="text-orange-600 dark:text-orange-400 font-bold">
                      {inspectedFile.sizeFormatted}
                    </span>{' '}
                    ({(inspectedFile.sizeBytes / 1024).toFixed(1)} KB)
                  </div>
                  {inspectedFile.dimensions && (
                    <div>
                      <strong>Dimensions:</strong> {inspectedFile.dimensions}
                    </div>
                  )}
                  <div className="text-slate-500 dark:text-slate-400 pt-1">
                    Need resizing or PDF compression to 50KB/200KB? Visit our counter or send it via
                    Send Docs!
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C] text-xs text-slate-500 dark:text-slate-400">
                  Pick any local JPG, PNG, or PDF file to see its exact KB size and pixel dimensions.
                </div>
              )}
            </div>
          </div>

          {/* Printing & Document Services Grid */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              All Printing, Photo & PDF Services ({printServices.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {printServices.map((srv) => (
                <ServiceCard key={srv.id} service={srv} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
