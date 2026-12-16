import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/useShop';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/handoff';
import { formatTime12h } from '../utils/shopStatus';

const QUICK_PROMPTS = [
  'Shop Timing & Status',
  'Income Certificate',
  'Latest Job Alerts',
  'Printing Rates',
  'Website / App Banwana Hai',
  'Send Documents',
];

function buildBotReply(input, { shopInfo, shopStatus, services, notifications, faqs }) {
  const text = input.trim().toLowerCase();

  // 1. Greeting
  if (/^(hi|hello|hey|namaste|hlo|hlw)\b/.test(text)) {
    return {
      text: `Namaste! Welcome to ${shopInfo.shopName}. Abhi shop status **${shopStatus.status}** hai (${shopStatus.reason}). Aap kisi bhi government form, document checklist, job alert, print rate, ya website/app ke baare me pooch sakte hain!`,
      links: [
        { label: 'All Services', to: '/services' },
        { label: 'Send Documents', to: '/send-documents' },
      ],
    };
  }

  // 2. Shop timing, status, open/close, address, contact
  if (
    /(timing|time|open|close|closed|holiday|kab|khul|band|address|location|kahan|kidhar|map|phone|number|contact|owner)/.test(
      text
    )
  ) {
    return {
      text:
        `🕒 **Live Status:** ${shopStatus.status} (${shopStatus.reason})\n` +
        `⏰ **Hours:** ${formatTime12h(shopInfo.openTime)} – ${formatTime12h(shopInfo.closeTime)} (Closed: ${
          shopInfo.weeklyHolidays?.join(', ') || 'None'
        })\n` +
        `📍 **Address:** ${shopInfo.address}\n` +
        `📞 **Mobile:** ${shopInfo.mobile}`,
      links: [
        { label: 'Full Shop Info & Map', to: '/about' },
        { label: 'Contact Page', to: '/contact' },
      ],
      whatsappPrefill: `Hello ${shopInfo.shopName}, I am checking your shop timings and directions.`,
    };
  }

  // 3. Website & Mobile App Development
  if (/(website|web|app|android|software|billing|ecommerce|school|portfolio|banwana|build)/.test(text)) {
    return {
      text:
        `Hum **Business Websites, E-Commerce Stores, School & Coaching Portals, Cyber Cafe Websites, GST Billing Software, Library Systems, aur Android Apps** banate hain!\n` +
        `Aap apni requirement aur budget submit karke free consultation le sakte hain.`,
      links: [
        { label: 'App & Web Development', to: '/app-web-development' },
        { label: 'View Project Portfolio', to: '/portfolio' },
      ],
      whatsappPrefill: `Hello ${shopInfo.shopName}, I want to enquire about Website / Mobile App development.`,
    };
  }

  // 4. Printing & Photo rates
  if (/(print|printing|colour|color|bw|photocopy|xerox|lamination|passport|photo|pdf|scan)/.test(text)) {
    return {
      text:
        `Standard Printing & Photo Rates:\n` +
        `• B&W Laser Print: ₹2/page\n` +
        `• Colour Print: ₹10/page\n` +
        `• Lamination (A4/ID): ₹20/piece\n` +
        `• Passport Size Photo (8 pcs): ₹50\n` +
        `Aap hamare **Print Cost Estimator** aur **File Size Inspector** tool ko online use kar sakte hain!`,
      links: [
        { label: 'Printing & Photo Tools', to: '/printing-services' },
        { label: 'Send Files to Print', to: '/send-documents?service=Black%20%26%20White%20Printing' },
      ],
    };
  }

  // 5. Job Alerts / Government Forms / Scholarships
  if (/(job|vacancy|bharti|admit|result|scholarship|scheme|yojana|sarkari|notification|alert)/.test(text)) {
    const activePreview = notifications
      .slice(0, 4)
      .map((n) => `• ${n.postName} (${n.lastDate})`)
      .join('\n');
    return {
      text:
        `Latest Sarkari Forms & Yojanas (${notifications.length} portals):\n${activePreview}\n\n` +
        `Har listing ke saath seedha official .gov.in portal link aur required documents checklist di gayi hai.`,
      links: [
        { label: 'All Forms & Yojanas', to: '/job-alerts' },
        { label: 'Government Forms', to: '/government-forms' },
      ],
    };
  }

  // 6. Send Documents
  if (/(send|upload|document|docs|bhejna|whatsapp|email|drive)/.test(text)) {
    return {
      text:
        `Aap apne PDF, JPG ya PNG documents (max 10 MB/file) hamare **Send Documents** page par locally validate karke **WhatsApp** ya **Email** ke zariye handoff kar sakte hain. Koi bhi file public server par store nahi hoti.`,
      links: [{ label: 'Open Send Documents', to: '/send-documents' }],
    };
  }

  // 7. Match specific service from ShopContext
  const words = text.split(/\s+/).filter((w) => w.length >= 3);
  const matchedService = services.find((srv) => {
    const hay = `${srv.title} ${srv.category} ${srv.description}`.toLowerCase();
    return words.some((w) => hay.includes(w));
  });

  if (matchedService) {
    const docs = matchedService.documents?.join(', ') || 'Valid Photo ID';
    return {
      text:
        `✅ **${matchedService.title}** (${matchedService.category})\n` +
        `${matchedService.description}\n` +
        `📄 **Documents Needed:** ${docs}\n` +
        `⏱ **Turnaround:** ${matchedService.turnaround}`,
      links: [
        {
          label: `Send Docs for ${matchedService.title}`,
          to: `/send-documents?service=${encodeURIComponent(matchedService.title)}`,
        },
        { label: 'Browse All Services', to: '/services' },
      ],
      whatsappPrefill: `Hello ${shopInfo.shopName}, I need help with ${matchedService.title}.`,
    };
  }

  // 8. Match FAQ
  const matchedFaq = faqs.find((f) => {
    const hay = `${f.question} ${f.answer}`.toLowerCase();
    return words.some((w) => hay.includes(w));
  });

  if (matchedFaq) {
    return {
      text: `💡 **${matchedFaq.question}**\n${matchedFaq.answer}`,
      links: [{ label: 'View All FAQs', to: '/faqs' }],
    };
  }

  // 9. Fallback
  return {
    text:
      `Main ${shopInfo.shopName} ka offline assistant hoon. Aap mujhse shop timing, services (jaise Income/Caste Certificate, PAN, Ayushman, E-Shram), job alerts, print rates, document submission, ya website/app development ke baare me pooch sakte hain. Ya seedhe WhatsApp par chat karein!`,
    links: [
      { label: 'All Services', to: '/services' },
      { label: 'Contact Us', to: '/contact' },
    ],
    whatsappPrefill: `Hello ${shopInfo.shopName}, my query is: ${input.trim()}`,
  };
}

export function ShopChatbot({ isOpen, onClose }) {
  const { shopInfo, shopStatus, services, notifications, faqs } = useShop();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text: `Namaste! Main **${shopInfo.shopName}** ka Digital Assistant hoon. Abhi shop **${shopStatus.status}** hai. Neeche se topic chunein ya apna sawaal likhein:`,
      links: [
        { label: 'All Services', to: '/services' },
        { label: 'Send Documents', to: '/send-documents' },
      ],
    },
  ]);

  const listRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessageText = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = buildBotReply(trimmed, {
      shopInfo,
      shopStatus,
      services,
      notifications,
      faqs,
    });

    const botMsg = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const resetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: `Chat reset! Main **${shopInfo.shopName}** ka Digital Assistant hoon. Aap kis service ya jankari ke baare me jaanna chahte hain?`,
        links: [
          { label: 'All Services', to: '/services' },
          { label: 'Send Documents', to: '/send-documents' },
        ],
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-label={`${shopInfo.shopName} Chat Assistant`}
      className="fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[480px] max-h-[calc(100vh-11rem)] flex flex-col rounded-2xl bg-white dark:bg-[#0B1F3A] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-fade-up no-print"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#061326] to-[#132D52] text-white px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-sm truncate flex items-center gap-1.5">
              {shopInfo.shortName} Bot
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/15 text-orange-300 font-semibold">
                LIVE HELP
              </span>
            </div>
            <div className="text-[11px] text-slate-300 truncate">
              {shopStatus.status} • Instant Shop Helper
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={resetChat}
            aria-label="Reset chat"
            title="Reset conversation"
            className="p-1.5 rounded-lg hover:bg-white/15 text-slate-200 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chatbot"
            className="p-1.5 rounded-lg hover:bg-white/15 text-slate-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div
        ref={listRef}
        className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50 dark:bg-[#08172C]"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-orange-500 text-white rounded-br-sm'
                  : 'bg-white dark:bg-[#0F2747] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-sm'
              }`}
            >
              {msg.text.split('**').map((part, idx) =>
                idx % 2 === 1 ? <strong key={idx}>{part}</strong> : <span key={idx}>{part}</span>
              )}

              {msg.links?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-700">
                  {msg.links.map((lnk) => (
                    <Link
                      key={lnk.to}
                      to={lnk.to}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1F3A] dark:bg-orange-500 text-white text-[11px] font-semibold hover:bg-orange-600 transition"
                    >
                      {lnk.label} <ExternalLink className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              )}

              {msg.whatsappPrefill && (
                <div className="mt-2">
                  <a
                    href={buildWhatsAppUrl(shopInfo.whatsappNumber, msg.whatsappPrefill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition"
                  >
                    <MessageCircle className="w-3 h-3" /> Chat with Shop Owner
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 bg-white dark:bg-[#0B1F3A] border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-1.5 shrink-0">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp}
            type="button"
            onClick={() => sendMessageText(qp)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 dark:bg-[#08172C] hover:bg-orange-100 dark:hover:bg-orange-500/20 text-slate-700 dark:text-slate-200 text-[10.5px] font-medium border border-slate-200 dark:border-slate-700 transition"
          >
            <Sparkles className="w-2.5 h-2.5 text-orange-500" />
            {qp}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessageText(input);
        }}
        className="p-2.5 bg-white dark:bg-[#0B1F3A] border-t border-slate-200 dark:border-slate-700 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about forms, docs, rates, timings..."
          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C] text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="p-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* Footer Quick Call */}
      <div className="px-3 py-1.5 bg-slate-50 dark:bg-[#061326] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
        <span>Instant Automated Helper (Local)</span>
        <a
          href={buildTelUrl(shopInfo.mobile)}
          className="font-semibold text-orange-600 dark:text-orange-400 hover:underline"
        >
          Call {shopInfo.mobile}
        </a>
      </div>
    </div>
  );
}
