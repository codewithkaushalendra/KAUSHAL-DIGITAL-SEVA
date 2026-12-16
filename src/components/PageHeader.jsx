import { Printer } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PageHeader({ badge, title, subtitle, showPrint = false }) {
  return (
    <section className="bg-gradient-to-br from-[#061326] via-[#0B1F3A] to-[#132D52] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Link to="/" className="hover:text-orange-400 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-orange-400 font-semibold">{badge || title}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h1>
          {subtitle && <p className="text-slate-300 text-sm md:text-base leading-relaxed">{subtitle}</p>}
        </div>

        {showPrint && (
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-orange-500 text-white text-sm font-semibold border border-white/15 transition"
          >
            <Printer className="w-4 h-4" />
            Print Page
          </button>
        )}
      </div>
    </section>
  );
}
