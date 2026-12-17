export function BrandLogo({ size = 'md' }) {
  const boxSize = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  return (
    <div
      className={`relative ${boxSize} rounded-xl bg-[#162844] dark:bg-[#1D3354] border border-[#D95D24]/45 flex items-center justify-center shadow-sm overflow-hidden shrink-0 transition-all duration-300 ease-out group-hover:scale-105 group-hover:-rotate-2 group-hover:border-[#D95D24] group-hover:shadow-md`}
    >
      {/* Animated hover sheen */}
      <span
        aria-hidden="true"
        className="logo-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
      />

      <svg viewBox="0 0 64 64" className="w-8 h-8 relative z-10" fill="none" aria-hidden="true">
        {/* Continuously rotating subtle digital orbit ring */}
        <g className="origin-center animate-spin-slow group-hover-spin-fast">
          <circle
            cx="32"
            cy="32"
            r="25"
            stroke="#F97316"
            strokeOpacity="0.45"
            strokeWidth="2.2"
            strokeDasharray="7 5"
            strokeLinecap="round"
          />
        </g>

        {/* Stylized 'J' Monogram */}
        <path
          d="M25 21V36C25 40.5 21.8 43 18 43C15.8 43 14.2 42 13.5 40.5"
          stroke="#FFFFFF"
          strokeWidth="4.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-300 group-hover:-translate-x-0.5"
        />

        {/* Stylized 'S' Monogram */}
        <path
          d="M46.5 23.5C45 21.3 41.5 20.5 38.5 21.2C35 22 33.8 24.5 34.5 26.8C35.3 29.5 39 30.2 42.2 31.3C46 32.6 48 35.2 47 38.6C46 41.8 42.3 43.4 38.2 42.8C35.3 42.4 33.5 41 32.5 39.2"
          stroke="#F97316"
          strokeWidth="4.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-300 group-hover:stroke-[#FB923C]"
        />

        {/* Digital Hub Nodes */}
        <circle cx="25" cy="17.5" r="2.8" fill="#38BDF8" />
        <circle cx="46.5" cy="18" r="3.1" fill="#F97316" className="animate-pulse" />
      </svg>
    </div>
  );
}
