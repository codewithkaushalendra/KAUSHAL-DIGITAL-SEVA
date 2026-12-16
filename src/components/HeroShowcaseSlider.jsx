import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Code2, Cpu, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop';

const SLIDES = [
  {
    id: 'sarkari-sevaye',
    image: '/images/service-counter.jpg',
    icon: Landmark,
    to: '/government-forms',
    en: {
      tab: 'Govt Services',
      badge: 'Sarkari Sevaye',
      title: 'Income, Caste, Domicile, Ayushman & E-Shram',
      desc: 'Accurate online form filing with on-screen verification & instant receipt.',
      cta: 'Govt Forms',
    },
    hi: {
      tab: 'सरकारी सेवाएँ',
      badge: 'सरकारी सेवा केंद्र',
      title: 'आय, जाति, निवास, आयुष्मान व ई-श्रम कार्ड',
      desc: 'स्क्रीन पर जाँच के साथ सटीक ऑनलाइन आवेदन व तुरंत रसीद प्राप्त करें।',
      cta: 'सरकारी फॉर्म देखें',
    },
  },
  {
    id: 'website-development',
    image: '/images/dev-showcase.jpg',
    icon: Code2,
    to: '/app-web-development',
    en: {
      tab: 'Website Dev',
      badge: 'Web & App Studio',
      title: 'Business Websites, School Portals & Android Apps',
      desc: 'E-Commerce, GST billing software, library systems & custom SEO builds.',
      cta: 'Request Website',
    },
    hi: {
      tab: 'वेबसाइट डेवलपमेंट',
      badge: 'वेब व ऐप स्टूडियो',
      title: 'बिजनेस वेबसाइट, स्कूल पोर्टल व एंड्रॉइड ऐप',
      desc: 'ई-कॉमर्स, GST बिलिंग सॉफ्टवेयर, लाइब्रेरी सिस्टम व आधुनिक SEO समाधान।',
      cta: 'वेबसाइट बनवाएँ',
    },
  },
  {
    id: 'digital-seva',
    image: '/images/printing-station.jpg',
    icon: Cpu,
    to: '/services',
    en: {
      tab: 'Digital Seva',
      badge: 'Digital Service Hub',
      title: 'High-Speed Printing, Passport Photo & Banking',
      desc: 'Colour/B&W print, lamination, PDF tools, bill payments & AEPS assistance.',
      cta: 'All Services',
    },
    hi: {
      tab: 'डिजिटल सेवा',
      badge: 'डिजिटल सेवा केंद्र',
      title: 'प्रिंटिंग, पासपोर्ट फोटो व डिजिटल बैंकिंग',
      desc: 'कलर/B&W प्रिंट, लेमिनेशन, PDF टूल्स, बिल भुगतान व अधिकृत बैंकिंग सहायता।',
      cta: 'सभी सेवाएँ देखें',
    },
  },
];

export function HeroShowcaseSlider() {
  const { language } = useShop();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SLIDES[activeIndex];
  const copy = language === 'hi' ? current.hi : current.en;
  const SlideIcon = current.icon;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-3"
    >
      {/* 3 Category Slide Switcher Tabs */}
      <div className="grid grid-cols-3 gap-1.5 bg-[#061326]/70 p-1 rounded-xl border border-white/10">
        {SLIDES.map((slide, idx) => {
          const isSelected = idx === activeIndex;
          const label = language === 'hi' ? slide.hi.tab : slide.en.tab;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-2 py-1.5 rounded-lg text-[11px] font-bold truncate transition ${
                isSelected
                  ? 'bg-orange-500 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Main Slide Frame */}
      <div className="relative rounded-2xl overflow-hidden aspect-video bg-[#061326] border border-white/10 group">
        <img
          key={current.id}
          src={current.image}
          alt={copy.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061326] via-[#061326]/55 to-transparent" />

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-orange-500 text-white flex items-center justify-center transition"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-orange-500 text-white flex items-center justify-center transition"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Slide Badge */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#061326]/85 border border-orange-400/40 text-orange-300 text-[11px] font-bold backdrop-blur">
          <SlideIcon className="w-3.5 h-3.5 text-orange-400" />
          <span>{copy.badge}</span>
        </div>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-3 left-3 right-3 bg-[#061326]/90 backdrop-blur px-3.5 py-2.5 rounded-xl border border-white/10 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-bold text-white text-xs sm:text-sm truncate">{copy.title}</div>
            <div className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">{copy.desc}</div>
          </div>
          <Link
            to={current.to}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shrink-0 transition"
          >
            {copy.cta} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="flex items-center justify-center gap-1.5">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex ? 'w-6 bg-orange-500' : 'w-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
