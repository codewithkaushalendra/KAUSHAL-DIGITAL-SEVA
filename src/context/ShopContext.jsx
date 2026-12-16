import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_FAQS,
  DEFAULT_GALLERY,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SHOP_INFO,
} from '../data/defaultData';
import { computeShopStatus } from '../utils/shopStatus';
import { ShopContext } from './shopStore';

const STORAGE_KEYS = {
  shopInfo: 'js_cyber_shop_info_v5',
  services: 'apex_cyber_services_v1',
  notifications: 'js_cyber_notifications_v3',
  gallery: 'apex_cyber_gallery_v1',
  projects: 'js_cyber_projects_v2',
  faqs: 'js_cyber_faqs_v2',
  enquiries: 'apex_cyber_enquiries_v1',
  theme: 'apex_cyber_theme_v1',
  language: 'js_cyber_lang_v1',
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback)) {
      return Array.isArray(parsed) ? parsed : fallback;
    }
    return parsed && typeof parsed === 'object' ? { ...fallback, ...parsed } : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [shopInfo, setShopInfo] = useState(() =>
    loadFromStorage(STORAGE_KEYS.shopInfo, DEFAULT_SHOP_INFO)
  );
  const [services, setServices] = useState(() =>
    loadFromStorage(STORAGE_KEYS.services, DEFAULT_SERVICES)
  );
  const [notifications, setNotifications] = useState(() =>
    loadFromStorage(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS)
  );
  const [gallery, setGallery] = useState(() =>
    loadFromStorage(STORAGE_KEYS.gallery, DEFAULT_GALLERY)
  );
  const [projects, setProjects] = useState(() =>
    loadFromStorage(STORAGE_KEYS.projects, DEFAULT_PROJECTS)
  );
  const [faqs, setFaqs] = useState(() => loadFromStorage(STORAGE_KEYS.faqs, DEFAULT_FAQS));
  const [enquiries, setEnquiries] = useState(() => loadFromStorage(STORAGE_KEYS.enquiries, []));
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.language);
      if (saved === 'hi' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.shopInfo, JSON.stringify(shopInfo));
    } catch {
      // ignore
    }
  }, [shopInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(services));
    } catch {
      // ignore
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {
      // ignore
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.gallery, JSON.stringify(gallery));
    } catch {
      // ignore
    }
  }, [gallery]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // ignore
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.faqs, JSON.stringify(faqs));
    } catch {
      // ignore
    }
  }, [faqs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(enquiries));
    } catch {
      // ignore
    }
  }, [enquiries]);

  const shopStatus = useMemo(() => computeShopStatus(shopInfo, now), [shopInfo, now]);

  const addEnquiry = (entry) => {
    const item = {
      id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      status: 'Saved Locally',
      ...entry,
    };
    setEnquiries((prev) => [item, ...prev]);
    return item;
  };

  const deleteEnquiry = (id) => {
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
  };

  const resetAllData = () => {
    setShopInfo(DEFAULT_SHOP_INFO);
    setServices(DEFAULT_SERVICES);
    setNotifications(DEFAULT_NOTIFICATIONS);
    setGallery(DEFAULT_GALLERY);
    setProjects(DEFAULT_PROJECTS);
    setFaqs(DEFAULT_FAQS);
    setEnquiries([]);
    Object.values(STORAGE_KEYS).forEach((k) => {
      if (k !== STORAGE_KEYS.theme) {
        try {
          localStorage.removeItem(k);
        } catch {
          // ignore
        }
      }
    });
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));

  const value = {
    shopInfo,
    setShopInfo,
    services,
    setServices,
    notifications,
    setNotifications,
    gallery,
    setGallery,
    projects,
    setProjects,
    faqs,
    setFaqs,
    enquiries,
    addEnquiry,
    deleteEnquiry,
    resetAllData,
    theme,
    toggleTheme,
    language,
    setLanguage,
    toggleLanguage,
    now,
    shopStatus,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
