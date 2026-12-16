import { useEffect, useState } from 'react';
import { ArrowUp, Bot, MessageCircle, X } from 'lucide-react';
import { useShop } from '../context/useShop';
import { buildWhatsAppUrl } from '../utils/handoff';
import { getTranslations } from '../utils/i18n';
import { ShopChatbot } from './ShopChatbot';

export function FloatingActions() {
  const { shopInfo, language } = useShop();
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const t = getTranslations(language);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    shopInfo.whatsappNumber,
    `Hello ${shopInfo.shopName}, I would like assistance with a service.`
  );

  return (
    <>
      <ShopChatbot isOpen={chatOpen} onClose={() => setChatOpen(false)} />

      <div className="floating-actions fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 no-print">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#0B1F3A] dark:bg-slate-800 text-white border border-white/15 shadow-lg hover:bg-orange-500 transition flex items-center justify-center"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setChatOpen((prev) => !prev)}
            aria-label={chatOpen ? 'Close chat assistant' : 'Open chat assistant'}
            aria-expanded={chatOpen}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0B1F3A] dark:bg-orange-500 hover:bg-orange-500 dark:hover:bg-orange-600 text-white font-semibold text-sm shadow-xl border border-white/15 transition"
          >
            {chatOpen ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5 text-orange-400 dark:text-white" />}
            <span>{chatOpen ? t.floating.closeBot : t.floating.chatBot}</span>
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="animate-pulse-ring inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-xl transition"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">{t.floating.whatsappHelp}</span>
          </a>
        </div>
      </div>
    </>
  );
}
