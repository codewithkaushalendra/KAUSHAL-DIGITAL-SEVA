import { useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Clock,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import {
  GALLERY_CATEGORIES,
  NOTIFICATION_CATEGORIES,
  SERVICE_CATEGORIES,
} from '../data/defaultData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TABS = [
  { id: 'shop', label: 'Shop & Timings', icon: Settings },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'notifications', label: 'Job Alerts', icon: Clock },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'portfolio', label: 'Portfolio', icon: FolderKanban },
  { id: 'enquiries', label: 'Saved Enquiries', icon: Inbox },
];

export function AdminPage() {
  const {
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
    enquiries,
    deleteEnquiry,
    resetAllData,
    shopStatus,
  } = useShop();

  useDocumentMeta({
    title: `Shop Admin Panel | ${shopInfo.shopName}`,
    description:
      'Shop admin dashboard using browser localStorage to edit shop timings, services, job notifications, gallery images, portfolio, and view enquiries.',
  });

  const [tab, setTab] = useState('shop');
  const [toast, setToast] = useState('');

  // Shop form local state
  const [shopDraft, setShopDraft] = useState(shopInfo);

  // Service form state
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [srvDraft, setSrvDraft] = useState({
    title: '',
    category: 'Government Services',
    icon: 'FileText',
    image: '/images/service-counter.jpg',
    description: '',
    documentsText: 'Aadhaar Card, Passport Photo',
    turnaround: '15–20 mins',
    featured: false,
  });

  // Notification form state
  const [editingNotifId, setEditingNotifId] = useState(null);
  const [notifDraft, setNotifDraft] = useState({
    postName: '',
    departmentName: '',
    category: 'Government Jobs',
    vacancies: 'Refer Official Notice',
    qualification: '12th Pass / Graduate',
    ageLimit: '18 – 30 Years',
    applicationFees: 'As per category',
    startDate: '2026-12-15',
    lastDate: '2027-01-15',
    officialWebsite: 'https://ssc.gov.in',
    notificationPdfLink: 'https://ssc.gov.in',
    applyLink: 'https://ssc.gov.in',
    source: 'Official Portal — Verify live schedule before applying',
    isLatest: true,
  });

  // Gallery form state
  const [galDraft, setGalDraft] = useState({
    title: '',
    category: 'Shop interior',
    image: '/images/hero-cafe.jpg',
    caption: '',
  });

  // Portfolio form state
  const [editingProjId, setEditingProjId] = useState(null);
  const [projDraft, setProjDraft] = useState({
    title: '',
    category: 'Business Website Development',
    type: 'Website',
    image: '/images/portfolio-mockups.jpg',
    client: 'Business Client',
    summary: '',
    techText: 'React, Tailwind CSS, Node.js',
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const handleSaveShop = (e) => {
    e.preventDefault();
    setShopInfo(shopDraft);
    notify('Shop details, timings, and integration settings saved to browser localStorage!');
  };

  const toggleHoliday = (day) => {
    setShopDraft((prev) => {
      const current = prev.weeklyHolidays || [];
      return {
        ...prev,
        weeklyHolidays: current.includes(day)
          ? current.filter((d) => d !== day)
          : [...current, day],
      };
    });
  };

  const handleSaveService = (e) => {
    e.preventDefault();
    if (!srvDraft.title.trim()) return;
    const payload = {
      id: editingServiceId || `srv-${Date.now()}`,
      title: srvDraft.title.trim(),
      category: srvDraft.category,
      icon: srvDraft.icon || 'FileText',
      image: srvDraft.image || '/images/service-counter.jpg',
      description: srvDraft.description.trim() || 'Assisted digital service at our counter.',
      documents: srvDraft.documentsText
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean),
      turnaround: srvDraft.turnaround || '15 mins',
      featured: Boolean(srvDraft.featured),
    };

    if (editingServiceId) {
      setServices((prev) => prev.map((s) => (s.id === editingServiceId ? payload : s)));
      notify('Service updated locally.');
    } else {
      setServices((prev) => [payload, ...prev]);
      notify('New service added locally.');
    }
    setEditingServiceId(null);
    setSrvDraft({
      title: '',
      category: 'Government Services',
      icon: 'FileText',
      image: '/images/service-counter.jpg',
      description: '',
      documentsText: 'Aadhaar Card, Passport Photo',
      turnaround: '15–20 mins',
      featured: false,
    });
  };

  const startEditService = (srv) => {
    setEditingServiceId(srv.id);
    setSrvDraft({
      title: srv.title,
      category: srv.category,
      icon: srv.icon,
      image: srv.image,
      description: srv.description,
      documentsText: (srv.documents || []).join(', '),
      turnaround: srv.turnaround,
      featured: Boolean(srv.featured),
    });
  };

  const handleSaveNotif = (e) => {
    e.preventDefault();
    if (!notifDraft.postName.trim()) return;
    const payload = {
      ...notifDraft,
      id: editingNotifId || `notif-${Date.now()}`,
      lastUpdated: new Date().toISOString().slice(0, 10),
      requiredDocuments: ['Aadhaar Card', 'Marksheets', 'Passport Photo & Signature'],
    };

    if (editingNotifId) {
      setNotifications((prev) => prev.map((n) => (n.id === editingNotifId ? payload : n)));
      notify('Notification updated locally.');
    } else {
      setNotifications((prev) => [payload, ...prev]);
      notify('Notification added locally.');
    }
    setEditingNotifId(null);
    setNotifDraft({
      postName: '',
      departmentName: '',
      category: 'Government Jobs',
      vacancies: 'Refer Official Notice',
      qualification: '12th Pass / Graduate',
      ageLimit: '18 – 30 Years',
      applicationFees: 'As per category',
      startDate: '2026-12-15',
      lastDate: '2027-01-15',
      officialWebsite: 'https://ssc.gov.in',
      notificationPdfLink: 'https://ssc.gov.in',
      applyLink: 'https://ssc.gov.in',
      source: 'Official Portal — Verify live schedule before applying',
      isLatest: true,
    });
  };

  const startEditNotif = (item) => {
    setEditingNotifId(item.id);
    setNotifDraft({
      postName: item.postName,
      departmentName: item.departmentName,
      category: item.category,
      vacancies: item.vacancies,
      qualification: item.qualification,
      ageLimit: item.ageLimit,
      applicationFees: item.applicationFees,
      startDate: item.startDate,
      lastDate: item.lastDate,
      officialWebsite: item.officialWebsite,
      notificationPdfLink: item.notificationPdfLink,
      applyLink: item.applyLink,
      source: item.source,
      isLatest: Boolean(item.isLatest),
    });
  };

  const handleAddGallery = (e) => {
    e.preventDefault();
    if (!galDraft.title.trim() || !galDraft.image.trim()) return;
    setGallery((prev) => [
      {
        id: `gal-${Date.now()}`,
        title: galDraft.title.trim(),
        category: galDraft.category,
        image: galDraft.image.trim(),
        caption: galDraft.caption.trim() || 'Uploaded via Shop Admin.',
      },
      ...prev,
    ]);
    setGalDraft({
      title: '',
      category: 'Shop interior',
      image: '/images/hero-cafe.jpg',
      caption: '',
    });
    notify('Gallery photo added locally.');
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    if (!projDraft.title.trim()) return;
    const payload = {
      id: editingProjId || `proj-${Date.now()}`,
      title: projDraft.title.trim(),
      category: projDraft.category,
      type: projDraft.type,
      image: projDraft.image || '/images/portfolio-mockups.jpg',
      client: projDraft.client,
      summary: projDraft.summary.trim() || 'Custom digital build.',
      features: ['Responsive Design', 'Admin Panel', 'WhatsApp Integration'],
      tech: projDraft.techText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      tag: 'FEATURED BUILD',
    };

    if (editingProjId) {
      setProjects((prev) => prev.map((p) => (p.id === editingProjId ? payload : p)));
      notify('Portfolio project updated.');
    } else {
      setProjects((prev) => [payload, ...prev]);
      notify('Portfolio project added.');
    }
    setEditingProjId(null);
    setProjDraft({
      title: '',
      category: 'Business Website Development',
      type: 'Website',
      image: '/images/portfolio-mockups.jpg',
      client: 'Business Client',
      summary: '',
      techText: 'React, Tailwind CSS, Node.js',
    });
  };

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="Shop Admin"
        title="Shop Owner Control Panel"
        subtitle="Manage shop info, live timings, weekly holidays, services, job notifications, gallery photos, portfolio projects, and locally saved enquiries."
      />

      <section className="py-10 bg-slate-50 dark:bg-[#08172C] min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          {/* Browser localStorage Notice */}
          <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/40 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Browser Storage Notice:</strong> All changes made in this admin panel are
                stored <strong>only in your current browser&apos;s localStorage</strong> and are{' '}
                <strong>not shared across devices or other visitors</strong>. Connect a backend API
                later for multi-device synchronization.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                resetAllData();
                setShopDraft(shopInfo);
                window.location.reload();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Default Data
            </button>
          </div>

          {toast && (
            <div className="p-3.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {toast}
            </div>
          )}

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    active
                      ? 'bg-[#0B1F3A] dark:bg-orange-500 text-white shadow'
                      : 'bg-white dark:bg-[#0F2747] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                  {t.id === 'enquiries' && enquiries.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-orange-500 text-white">
                      {enquiries.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* TAB 1: SHOP & TIMINGS */}
          {tab === 'shop' && (
            <form
              onSubmit={handleSaveShop}
              className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-700">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Shop Profile, Timings & Integrations
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Current Automatic Status: <strong>{shopStatus.status}</strong> ({shopStatus.reason})
                  </p>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold"
                >
                  <Save className="w-4 h-4" /> Save Settings
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Shop Name</label>
                  <input
                    type="text"
                    value={shopDraft.shopName}
                    onChange={(e) => setShopDraft({ ...shopDraft, shopName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Owner Name</label>
                  <input
                    type="text"
                    value={shopDraft.ownerName}
                    onChange={(e) => setShopDraft({ ...shopDraft, ownerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Mobile Number</label>
                  <input
                    type="text"
                    value={shopDraft.mobile}
                    onChange={(e) => setShopDraft({ ...shopDraft, mobile: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">
                    WhatsApp Number (with country code, digits only)
                  </label>
                  <input
                    type="text"
                    value={shopDraft.whatsappNumber}
                    onChange={(e) =>
                      setShopDraft({ ...shopDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={shopDraft.email}
                    onChange={(e) => setShopDraft({ ...shopDraft, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Google Maps Directions URL</label>
                  <input
                    type="url"
                    value={shopDraft.directionsUrl}
                    onChange={(e) => setShopDraft({ ...shopDraft, directionsUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block font-semibold mb-1">Complete Address</label>
                  <input
                    type="text"
                    value={shopDraft.address}
                    onChange={(e) => setShopDraft({ ...shopDraft, address: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Opening Time (24h)</label>
                  <input
                    type="time"
                    value={shopDraft.openTime}
                    onChange={(e) => setShopDraft({ ...shopDraft, openTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Closing Time (24h)</label>
                  <input
                    type="time"
                    value={shopDraft.closeTime}
                    onChange={(e) => setShopDraft({ ...shopDraft, closeTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">
                    &ldquo;Opens Soon&rdquo; Window (minutes)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="180"
                    value={shopDraft.opensSoonMinutes}
                    onChange={(e) =>
                      setShopDraft({ ...shopDraft, opensSoonMinutes: Number(e.target.value) || 60 })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block font-semibold mb-2">Weekly Holidays</label>
                <div className="flex flex-wrap gap-2">
                  {DAYS.map((day) => {
                    const checked = (shopDraft.weeklyHolidays || []).includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleHoliday(day)}
                        className={`px-3 py-1.5 rounded-lg font-semibold border transition ${
                          checked
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-slate-50 dark:bg-[#08172C] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {checked ? 'Closed: ' : ''}
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1">
                    Google Drive OAuth Client ID (Optional Integration)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 123456-abc.apps.googleusercontent.com"
                    value={shopDraft.integrations?.googleDriveClientId || ''}
                    onChange={(e) =>
                      setShopDraft({
                        ...shopDraft,
                        integrations: {
                          ...shopDraft.integrations,
                          googleDriveClientId: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">
                    Google Drive Target Folder ID (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Target Drive folder ID"
                    value={shopDraft.integrations?.googleDriveFolderId || ''}
                    onChange={(e) =>
                      setShopDraft({
                        ...shopDraft,
                        integrations: {
                          ...shopDraft.integrations,
                          googleDriveFolderId: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                  />
                </div>
              </div>
            </form>
          )}

          {/* TAB 2: SERVICES */}
          {tab === 'services' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveService}
                className="lg:col-span-5 bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 text-xs self-start"
              >
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingServiceId ? 'Edit Service' : 'Add New Service'}
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Service Title *"
                  value={srvDraft.title}
                  onChange={(e) => setSrvDraft({ ...srvDraft, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <select
                  value={srvDraft.category}
                  onChange={(e) => setSrvDraft({ ...srvDraft, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                >
                  {SERVICE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  placeholder="Service description"
                  value={srvDraft.description}
                  onChange={(e) => setSrvDraft({ ...srvDraft, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  placeholder="Required documents (comma separated)"
                  value={srvDraft.documentsText}
                  onChange={(e) => setSrvDraft({ ...srvDraft, documentsText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  placeholder="Turnaround time (e.g. 15 mins)"
                  value={srvDraft.turnaround}
                  onChange={(e) => setSrvDraft({ ...srvDraft, turnaround: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <label className="flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={srvDraft.featured}
                    onChange={(e) => setSrvDraft({ ...srvDraft, featured: e.target.checked })}
                  />
                  Show on Homepage Featured Services
                </label>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 text-white font-bold"
                  >
                    <Plus className="w-4 h-4" />
                    {editingServiceId ? 'Update Service' : 'Add Service'}
                  </button>
                  {editingServiceId && (
                    <button
                      type="button"
                      onClick={() => setEditingServiceId(null)}
                      className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="lg:col-span-7 bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Existing Services ({services.length})
                </h3>
                <div className="max-h-[540px] overflow-y-auto space-y-2 pr-1">
                  {services.map((srv) => (
                    <div
                      key={srv.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-[#08172C] border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{srv.title}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {srv.category} • {srv.turnaround}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditService(srv)}
                          aria-label={`Edit ${srv.title}`}
                          className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 hover:border-orange-500"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setServices((prev) => prev.filter((s) => s.id !== srv.id));
                            notify('Service removed.');
                          }}
                          aria-label={`Delete ${srv.title}`}
                          className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/20 text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: NOTIFICATIONS */}
          {tab === 'notifications' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveNotif}
                className="lg:col-span-5 bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 text-xs self-start"
              >
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingNotifId ? 'Edit Job / Form Alert' : 'Add Job / Form Alert'}
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Post / Form Title *"
                  value={notifDraft.postName}
                  onChange={(e) => setNotifDraft({ ...notifDraft, postName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  required
                  placeholder="Department Name *"
                  value={notifDraft.departmentName}
                  onChange={(e) =>
                    setNotifDraft({ ...notifDraft, departmentName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <select
                  value={notifDraft.category}
                  onChange={(e) => setNotifDraft({ ...notifDraft, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                >
                  {NOTIFICATION_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold mb-1">Start Date</label>
                    <input
                      type="date"
                      value={notifDraft.startDate}
                      onChange={(e) => setNotifDraft({ ...notifDraft, startDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Last Date</label>
                    <input
                      type="date"
                      value={notifDraft.lastDate}
                      onChange={(e) => setNotifDraft({ ...notifDraft, lastDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                    />
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Vacancies / Qualification"
                  value={notifDraft.qualification}
                  onChange={(e) => setNotifDraft({ ...notifDraft, qualification: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="url"
                  placeholder="Official Portal URL"
                  value={notifDraft.officialWebsite}
                  onChange={(e) =>
                    setNotifDraft({
                      ...notifDraft,
                      officialWebsite: e.target.value,
                      notificationPdfLink: e.target.value,
                      applyLink: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  placeholder="Notification Source"
                  value={notifDraft.source}
                  onChange={(e) => setNotifDraft({ ...notifDraft, source: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 text-white font-bold"
                >
                  <Plus className="w-4 h-4" />
                  {editingNotifId ? 'Update Alert' : 'Add Alert'}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Current Notifications ({notifications.length})
                </h3>
                <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-[#08172C] border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{n.postName}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {n.category} • Last Date: {n.lastDate}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditNotif(n)}
                          className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setNotifications((prev) => prev.filter((item) => item.id !== n.id));
                            notify('Notification deleted.');
                          }}
                          className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/20 text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {tab === 'gallery' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddGallery}
                className="lg:col-span-5 bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 text-xs self-start"
              >
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Add Gallery Photo
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Photo Title *"
                  value={galDraft.title}
                  onChange={(e) => setGalDraft({ ...galDraft, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <select
                  value={galDraft.category}
                  onChange={(e) => setGalDraft({ ...galDraft, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                >
                  {GALLERY_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Image Path or URL (e.g. /images/hero-cafe.jpg)"
                  value={galDraft.image}
                  onChange={(e) => setGalDraft({ ...galDraft, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  placeholder="Short caption"
                  value={galDraft.caption}
                  onChange={(e) => setGalDraft({ ...galDraft, caption: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 text-white font-bold"
                >
                  <Plus className="w-4 h-4" /> Add to Gallery
                </button>
              </form>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gallery.map((g) => (
                  <div
                    key={g.id}
                    className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col"
                  >
                    <img src={g.image} alt={g.title} className="w-full h-32 object-cover" />
                    <div className="p-3 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-white truncate">
                          {g.title}
                        </div>
                        <div className="text-slate-500">{g.category}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setGallery((prev) => prev.filter((item) => item.id !== g.id));
                          notify('Photo removed from gallery.');
                        }}
                        className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/20 text-rose-600 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PORTFOLIO */}
          {tab === 'portfolio' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveProject}
                className="lg:col-span-5 bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 text-xs self-start"
              >
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingProjId ? 'Edit Portfolio Project' : 'Add Portfolio Project'}
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Project Title *"
                  value={projDraft.title}
                  onChange={(e) => setProjDraft({ ...projDraft, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  placeholder="Category (e.g. E-Commerce Website)"
                  value={projDraft.category}
                  onChange={(e) => setProjDraft({ ...projDraft, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  placeholder="Platform Type (e.g. Website + Android App)"
                  value={projDraft.type}
                  onChange={(e) => setProjDraft({ ...projDraft, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <textarea
                  rows={2}
                  placeholder="Project summary"
                  value={projDraft.summary}
                  onChange={(e) => setProjDraft({ ...projDraft, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <input
                  type="text"
                  placeholder="Tech stack (comma separated)"
                  value={projDraft.techText}
                  onChange={(e) => setProjDraft({ ...projDraft, techText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#08172C]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 text-white font-bold"
                >
                  <Plus className="w-4 h-4" />
                  {editingProjId ? 'Update Project' : 'Add Project'}
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{p.title}</div>
                      <div className="text-slate-500 dark:text-slate-400">
                        {p.category} • {p.type}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProjId(p.id);
                          setProjDraft({
                            title: p.title,
                            category: p.category,
                            type: p.type,
                            image: p.image,
                            client: p.client,
                            summary: p.summary,
                            techText: (p.tech || []).join(', '),
                          });
                        }}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProjects((prev) => prev.filter((item) => item.id !== p.id));
                          notify('Project removed.');
                        }}
                        className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/20 text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SAVED ENQUIRIES */}
          {tab === 'enquiries' && (
            <div className="bg-white dark:bg-[#0F2747] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Locally Stored Enquiries ({enquiries.length})
              </h2>
              {enquiries.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No enquiries saved in this browser yet. Submit any Customer Enquiry, Document
                  Handoff, or Website/App Project Enquiry form to see it logged here.
                </p>
              ) : (
                <div className="space-y-3">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-[#08172C] border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-orange-500 text-white font-bold">
                            {enq.type}
                          </span>
                          <span className="font-bold text-slate-900 dark:text-white text-sm">
                            {enq.name} ({enq.mobile})
                          </span>
                          <span className="text-slate-400">
                            {new Date(enq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="font-semibold text-slate-700 dark:text-slate-200">
                          Topic: {enq.topic} {enq.budget ? `• Budget: ${enq.budget}` : ''}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">{enq.message}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteEnquiry(enq.id)}
                        className="self-start sm:self-center inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/20 text-rose-600 font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
