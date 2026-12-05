import React, { useState, useEffect } from 'react';
import {
  MenuItem,
  TodaysSpecial,
  CelebrationEnquiry,
  GalleryImage,
  RestaurantSettings,
  MenuCategory,
  EnquiryStatus,
  GalleryCategory,
  DietaryTag,
} from '../../types';
import {
  saveMenuItem,
  deleteMenuItem,
  toggleMenuItemSoldOut,
  updateTodaysSpecial,
  updateCelebrationStatus,
  deleteCelebrationEnquiry,
  addGalleryImage,
  deleteGalleryImage,
  updateRestaurantSettings,
  resetDataToDefaults,
} from '../../services/dataService';
import { buildWhatsAppLink } from '../../utils/restaurantLogic';
import { AleefLogo } from '../AleefLogo';
import {
  LayoutDashboard,
  UtensilsCrossed,
  Flame,
  Sparkles,
  Leaf,
  CalendarCheck2,
  Images,
  Settings,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  Ban,
  Clock,
  Save,
  RotateCcw,
  Eye,
  MessageCircle,
  X,
  Lock,
  ExternalLink,
  Radio,
  Building2,
} from 'lucide-react';

export interface AdminDashboardProps {
  isOpen?: boolean;
  onClose?: () => void;
  menuItems: MenuItem[];
  todaysSpecial: TodaysSpecial;
  enquiries: CelebrationEnquiry[];
  galleryImages: GalleryImage[];
  settings: RestaurantSettings;
  onGoToPublic?: () => void;
}

type AdminTab = 'overview' | 'menu' | 'special' | 'celebrations' | 'gallery' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen = true,
  onClose,
  menuItems,
  todaysSpecial,
  enquiries,
  galleryImages,
  settings,
  onGoToPublic,
}) => {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('admin@aleefgarden.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Active view tab
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Menu item modal state
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);

  // Today's special form state
  const [specialForm, setSpecialForm] = useState<TodaysSpecial>(todaysSpecial);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState<RestaurantSettings>(settings);

  // Keep forms synced with incoming props if data changes externally
  useEffect(() => {
    setSpecialForm(todaysSpecial);
  }, [todaysSpecial]);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  // Gallery add modal
  const [newImageForm, setNewImageForm] = useState<{
    title: string;
    category: Exclude<GalleryCategory, 'All'>;
    imageUrl: string;
    description: string;
  }>({
    title: '',
    category: 'Garden Dining',
    imageUrl: '/assets/aistudio/unnamed__2__bad659ee.webp',
    description: '',
  });
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);

  // Toast feedback
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  if (isOpen === false) return null;

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail === 'admin@aleefgarden.com' && adminPassword === 'aleef2026') {
      setIsAuthenticated(true);
      setAuthError('');
      showToast('Welcome back, Admin!');
    } else {
      setAuthError('Invalid credentials. Use demo email: admin@aleefgarden.com & password: aleef2026');
    }
  };

  // Stats calculation
  const totalItems = menuItems.length;
  const availableItems = menuItems.filter((i) => !i.isSoldOut).length;
  const soldOutItems = menuItems.filter((i) => i.isSoldOut).length;
  const totalEnquiries = enquiries.length;
  const pendingEnquiries = enquiries.filter((e) => e.status === 'Pending').length;

  const categories: Exclude<MenuCategory, 'All'>[] = [
    'Biryani',
    'Starters',
    'Arabian Special',
    'Tandoori & Grill',
    'Chinese',
    'South Indian',
    'Main Course',
    'Fried Rice & Noodles',
    'Beverages',
    'Desserts',
  ];

  // Menu item save
  const handleSaveMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMenuItem) return;

    saveMenuItem(editingMenuItem);
    setIsMenuModalOpen(false);
    setEditingMenuItem(null);
    showToast(`Saved menu item: "${editingMenuItem.name}"`);
  };

  // Quick Sold Out Toggle
  const handleToggleSoldOut = (id: string, name: string) => {
    const isNowSoldOut = toggleMenuItemSoldOut(id);
    showToast(`"${name}" is now marked as ${isNowSoldOut ? 'SOLD OUT' : 'AVAILABLE'}`);
  };

  // Save Today's Special
  const handleSaveSpecial = (e: React.FormEvent) => {
    e.preventDefault();
    updateTodaysSpecial(specialForm);
    showToast("Today's Special updated successfully!");
  };

  // Save Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateRestaurantSettings(settingsForm);
    showToast('Restaurant settings updated successfully!');
  };

  // Add Gallery Image
  const handleAddGalleryImage = (e: React.FormEvent) => {
    e.preventDefault();
    addGalleryImage({
      id: `gal-${Date.now()}`,
      title: newImageForm.title,
      category: newImageForm.category,
      imageUrl: newImageForm.imageUrl,
      description: newImageForm.description || undefined,
    });
    setIsGalleryModalOpen(false);
    setNewImageForm({
      title: '',
      category: 'Garden Dining',
      imageUrl: '/assets/aistudio/unnamed__2__bad659ee.webp',
      description: '',
    });
    showToast('Photograph added to gallery!');
  };

  return (
    <div className="min-h-screen w-full bg-[#0d1a10] text-neutral-900 flex flex-col justify-between">
      {/* Toast Notification */}
      {feedbackMessage && (
        <div className="fixed top-5 right-5 z-60 bg-[#245C3B] text-white px-4 py-2.5 rounded-xl shadow-2xl text-xs font-bold animate-in fade-in slide-in-from-top-2 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {/* LOGIN VIEW IF NOT AUTHENTICATED */}
      {!isAuthenticated ? (
        <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-black/40 to-black pointer-events-none" />

          <div className="relative z-10 bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-emerald-900/30">
            <div className="text-center mb-6">
              <AleefLogo size="sm" variant="dark" />
              <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF2E8] text-[#245C3B] text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Restaurant Management Portal</span>
              </div>
              <h2 className="text-xl font-serif-heading font-bold text-[#242424] mt-2">
                Manager & Staff Login
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Integrated real-time control system for Aleef Garden Restaurant
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Manager Email
                </label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter admin password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              {authError && (
                <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                  {authError}
                </p>
              )}

              {/* Demo Credentials Helper Box */}
              <div className="bg-[#EAF2E8] p-3 rounded-xl border border-emerald-200 text-[11px] text-[#245C3B] space-y-0.5">
                <p className="font-bold flex items-center gap-1">
                  <span>Demo Login Credentials:</span>
                </p>
                <p>Email: <code className="bg-white/80 px-1 py-0.5 rounded font-mono">admin@aleefgarden.com</code></p>
                <p>Password: <code className="bg-white/80 px-1 py-0.5 rounded font-mono">aleef2026</code></p>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#245C3B] hover:bg-[#1a442b] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Enter Restaurant Management Portal</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (onGoToPublic) onGoToPublic();
                    else window.location.href = '/';
                  }}
                  className="w-full py-2.5 rounded-xl border border-neutral-200 text-xs text-neutral-600 font-semibold hover:bg-neutral-50 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-neutral-500" />
                  <span>View Customer Website</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* AUTHENTICATED ADMIN DASHBOARD FULL SCREEN */
        <div className="min-h-screen w-full bg-[#f8faf9] flex flex-col md:flex-row">
          {/* Admin Sidebar */}
          <aside className="w-full md:w-64 bg-[#1b3323] text-white flex flex-col justify-between shrink-0 border-r border-emerald-950">
            <div>
              {/* Sidebar Header */}
              <div className="p-5 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h1 className="text-sm font-bold tracking-wider text-emerald-300 uppercase">
                    Admin Dashboard
                  </h1>
                  <p className="text-[11px] text-neutral-400">Aleef Garden Restaurant</p>
                </div>
                <button
                  onClick={onClose}
                  className="md:hidden p-1.5 text-neutral-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Items */}
              <nav className="p-3 space-y-1">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    activeTab === 'overview'
                      ? 'bg-[#3D8153] text-white shadow-sm'
                      : 'text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Overview & Metrics</span>
                </button>

                <button
                  onClick={() => setActiveTab('menu')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    activeTab === 'menu'
                      ? 'bg-[#3D8153] text-white shadow-sm'
                      : 'text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <UtensilsCrossed className="w-4 h-4" />
                    <span>Menu & Sold Out</span>
                  </span>
                  {soldOutItems > 0 && (
                    <span className="bg-[#C83B3B] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {soldOutItems} sold out
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('special')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    activeTab === 'special'
                      ? 'bg-[#3D8153] text-white shadow-sm'
                      : 'text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span>Today&apos;s Special</span>
                </button>

                <button
                  onClick={() => setActiveTab('celebrations')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    activeTab === 'celebrations'
                      ? 'bg-[#3D8153] text-white shadow-sm'
                      : 'text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <CalendarCheck2 className="w-4 h-4" />
                    <span>Celebration Bookings</span>
                  </span>
                  {pendingEnquiries > 0 && (
                    <span className="bg-amber-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {pendingEnquiries}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    activeTab === 'gallery'
                      ? 'bg-[#3D8153] text-white shadow-sm'
                      : 'text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  <Images className="w-4 h-4" />
                  <span>Photo Gallery</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    activeTab === 'settings'
                      ? 'bg-[#3D8153] text-white shadow-sm'
                      : 'text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Restaurant Settings</span>
                </button>
              </nav>
            </div>

            {/* Sidebar Bottom Actions */}
            <div className="p-4 border-t border-white/10 space-y-2">
              <button
                onClick={() => {
                  if (onGoToPublic) onGoToPublic();
                  else window.open('/', '_blank');
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-emerald-300 hover:bg-white/10 transition-colors border border-emerald-500/30 bg-emerald-950/40"
              >
                <span className="flex items-center gap-2">
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Public Website</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
              </button>

              <button
                onClick={() => {
                  if (confirm('Reset all restaurant data (menu, gallery, bookings) to original factory defaults?')) {
                    resetDataToDefaults();
                    showToast('All restaurant data reset to factory defaults.');
                  }
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[11px] text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Factory Data</span>
              </button>

              <button
                onClick={() => setIsAuthenticated(false)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-red-300 hover:bg-white/10 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto bg-neutral-50 flex flex-col justify-between">
            {/* Top Bar */}
            <header className="p-4 sm:p-6 bg-white border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-xl font-serif-heading font-bold text-[#242424] capitalize">
                    {activeTab === 'overview' && 'Dashboard Overview & Real-Time Stats'}
                    {activeTab === 'menu' && 'Food Menu Management & Sold Out Toggles'}
                    {activeTab === 'special' && "Today's Special Configuration"}
                    {activeTab === 'celebrations' && 'Celebration Booking Enquiries'}
                    {activeTab === 'gallery' && 'Restaurant Photo Gallery Management'}
                    {activeTab === 'settings' && 'Restaurant Business & Contact Settings'}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Real-Time Public Sync Active</span>
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-1">
                  ⚡ Changes saved in this management portal automatically reflect on the public customer website in real-time.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    if (onGoToPublic) onGoToPublic();
                    else window.open('/', '_blank');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#245C3B] hover:bg-[#1b462c] text-white text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Customer Site</span>
                  <ExternalLink className="w-3 h-3 text-emerald-200" />
                </button>
              </div>
            </header>

            {/* Tab Contents */}
            <div className="p-4 sm:p-6 space-y-6 flex-1">
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
                      <span className="text-xs text-neutral-500 font-semibold block">Total Menu Items</span>
                      <span className="text-3xl font-extrabold text-[#242424] font-mono mt-1 block">
                        {totalItems}
                      </span>
                      <span className="text-[11px] text-emerald-700 font-medium mt-1 block">
                        {availableItems} items currently available
                      </span>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
                      <span className="text-xs text-neutral-500 font-semibold block">Sold-Out Dishes</span>
                      <span className="text-3xl font-extrabold text-[#C83B3B] font-mono mt-1 block">
                        {soldOutItems}
                      </span>
                      <span className="text-[11px] text-neutral-500 mt-1 block">
                        Customers cannot order these
                      </span>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
                      <span className="text-xs text-neutral-500 font-semibold block">Today&apos;s Special</span>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-sm font-bold text-[#245C3B] truncate max-w-[150px]">
                          {todaysSpecial.dishName}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-700 mt-1 block">
                        {todaysSpecial.isPublished ? 'Live & Published (₹' + todaysSpecial.price + ')' : 'Unpublished'}
                      </span>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
                      <span className="text-xs text-neutral-500 font-semibold block">Celebration Enquiries</span>
                      <span className="text-3xl font-extrabold text-[#245C3B] font-mono mt-1 block">
                        {totalEnquiries}
                      </span>
                      <span className="text-[11px] font-bold text-amber-700 mt-1 block">
                        {pendingEnquiries} pending follow-up
                      </span>
                    </div>
                  </div>

                  {/* Quick Action shortcuts */}
                  <div className="bg-white p-6 rounded-2xl border border-neutral-200">
                    <h3 className="text-sm font-bold text-neutral-800 mb-3">Quick Actions</h3>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => {
                          setEditingMenuItem({
                            id: `menu-${Date.now()}`,
                            name: '',
                            category: 'Biryani',
                            description: '',
                            price: 200,
                            isVeg: false,
                            isSoldOut: false,
                            imageUrl: '/src/assets/images/aleef_dum_biryani_special_1793961674436.jpg',
                          });
                          setIsMenuModalOpen(true);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b] flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add New Menu Item</span>
                      </button>

                      <button
                        onClick={() => setActiveTab('special')}
                        className="px-4 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 flex items-center gap-2"
                      >
                        <Flame className="w-4 h-4" />
                        <span>Change Today&apos;s Special</span>
                      </button>

                      <button
                        onClick={() => setActiveTab('celebrations')}
                        className="px-4 py-2.5 rounded-xl bg-neutral-800 text-white text-xs font-bold hover:bg-neutral-900 flex items-center gap-2"
                      >
                        <CalendarCheck2 className="w-4 h-4" />
                        <span>Review Pending Enquiries ({pendingEnquiries})</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: MENU & SOLD OUT MANAGEMENT */}
              {activeTab === 'menu' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-neutral-600">
                      Toggle the <strong>Sold Out</strong> switch to immediately update customer ordering.
                    </p>
                    <button
                      onClick={() => {
                        setEditingMenuItem({
                          id: `menu-${Date.now()}`,
                          name: '',
                          category: 'Biryani',
                          description: '',
                          price: 220,
                          isVeg: false,
                          isSoldOut: false,
                          dietaryTags: [],
                          imageUrl: '/src/assets/images/aleef_dum_biryani_special_1793961674436.jpg',
                        });
                        setIsMenuModalOpen(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b] flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Menu Item</span>
                    </button>
                  </div>

                  <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 uppercase tracking-wider text-[10px]">
                            <th className="py-3 px-4">Item & Image</th>
                            <th className="py-3 px-3">Category</th>
                            <th className="py-3 px-3">Price</th>
                            <th className="py-3 px-3">Type</th>
                            <th className="py-3 px-3 text-center">Sold Out Status</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                          {menuItems.map((item) => (
                            <tr
                              key={item.id}
                              className={`hover:bg-neutral-50/80 transition-colors ${
                                item.isSoldOut ? 'bg-red-50/20' : ''
                              }`}
                            >
                              <td className="py-3 px-4 flex items-center gap-3">
                                <img
                                  src={item.imageUrl}
                                  alt={item.name}
                                  className={`w-10 h-10 rounded-lg object-cover ${
                                    item.isSoldOut ? 'grayscale' : ''
                                  }`}
                                  referrerPolicy="no-referrer"
                                />
                                <div>
                                  <span className="font-bold text-neutral-900 block">{item.name}</span>
                                  <span className="text-[11px] text-neutral-500 line-clamp-1 max-w-xs">
                                    {item.description}
                                  </span>
                                  {item.dietaryTags && item.dietaryTags.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-1 mt-1">
                                      {item.dietaryTags.map((tag) => (
                                        <span
                                          key={tag}
                                          className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                            tag === 'Spicy'
                                              ? 'bg-red-100 text-red-700'
                                              : tag === "Chef's Choice"
                                              ? 'bg-amber-100 text-amber-800'
                                              : 'bg-emerald-100 text-emerald-800'
                                          }`}
                                        >
                                          {tag === 'Spicy' && <Flame className="w-2.5 h-2.5 text-red-600" />}
                                          {tag === "Chef's Choice" && <Sparkles className="w-2.5 h-2.5 text-amber-600" />}
                                          {tag === 'Gluten-Free' && <Leaf className="w-2.5 h-2.5 text-emerald-600" />}
                                          <span>{tag}</span>
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </td>

                              <td className="py-3 px-3 text-neutral-700 font-medium">
                                {item.category}
                              </td>

                              <td className="py-3 px-3 font-extrabold text-[#245C3B] font-mono tabular-nums">
                                ₹{item.price}
                              </td>

                              <td className="py-3 px-3">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    item.isVeg
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-red-100 text-red-800'
                                  }`}
                                >
                                  {item.isVeg ? 'Veg' : 'Non-Veg'}
                                </span>
                              </td>

                              {/* 1-Click Sold Out Toggle Button */}
                              <td className="py-3 px-3 text-center">
                                <button
                                  onClick={() => handleToggleSoldOut(item.id, item.name)}
                                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 mx-auto ${
                                    item.isSoldOut
                                      ? 'bg-[#C83B3B] text-white hover:bg-red-700'
                                      : 'bg-emerald-100 text-[#245C3B] hover:bg-emerald-200'
                                  }`}
                                >
                                  {item.isSoldOut ? (
                                    <>
                                      <Ban className="w-3.5 h-3.5" />
                                      <span>SOLD OUT</span>
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      <span>Available</span>
                                    </>
                                  )}
                                </button>
                              </td>

                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => {
                                      setEditingMenuItem({ ...item });
                                      setIsMenuModalOpen(true);
                                    }}
                                    className="p-1.5 text-neutral-600 hover:text-[#245C3B] hover:bg-neutral-100 rounded-md"
                                    title="Edit item"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm(`Delete "${item.name}"?`)) {
                                        deleteMenuItem(item.id);
                                        showToast(`Deleted ${item.name}`);
                                      }
                                    }}
                                    className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md"
                                    title="Delete item"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: TODAY'S SPECIAL MANAGEMENT */}
              {activeTab === 'special' && (
                <div className="max-w-2xl bg-white p-6 rounded-2xl border border-neutral-200 shadow-xs">
                  <h3 className="text-base font-serif-heading font-bold text-[#242424] mb-4">
                    Update Today&apos;s Special Dish
                  </h3>
                  <form onSubmit={handleSaveSpecial} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                        Dish Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={specialForm.dishName}
                        onChange={(e) => setSpecialForm({ ...specialForm, dishName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                        Description *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={specialForm.description}
                        onChange={(e) => setSpecialForm({ ...specialForm, description: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                          Price in ₹ *
                        </label>
                        <input
                          type="number"
                          required
                          value={specialForm.price}
                          onChange={(e) => setSpecialForm({ ...specialForm, price: Number(e.target.value) })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                          Dietary Type
                        </label>
                        <select
                          value={specialForm.isVeg ? 'veg' : 'nonveg'}
                          onChange={(e) => setSpecialForm({ ...specialForm, isVeg: e.target.value === 'veg' })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153] bg-white"
                        >
                          <option value="nonveg">Non-Vegetarian</option>
                          <option value="veg">Vegetarian</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                        Image URL / Asset Path *
                      </label>
                      <input
                        type="text"
                        required
                        value={specialForm.imageUrl}
                        onChange={(e) => setSpecialForm({ ...specialForm, imageUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                        Chef Tagline (optional)
                      </label>
                      <input
                        type="text"
                        value={specialForm.tagline || ''}
                        onChange={(e) => setSpecialForm({ ...specialForm, tagline: e.target.value })}
                        placeholder="e.g. Chef's Secret Recipe · Made Fresh Daily"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                      />
                    </div>

                    <div className="pt-2 flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-neutral-800">
                        <input
                          type="checkbox"
                          checked={specialForm.isPublished}
                          onChange={(e) => setSpecialForm({ ...specialForm, isPublished: e.target.checked })}
                          className="w-4 h-4 text-[#245C3B] rounded"
                        />
                        <span>Publish on Website Front Page</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-neutral-800">
                        <input
                          type="checkbox"
                          checked={specialForm.isAvailable}
                          onChange={(e) => setSpecialForm({ ...specialForm, isAvailable: e.target.checked })}
                          className="w-4 h-4 text-[#245C3B] rounded"
                        />
                        <span>Currently Available (In Stock)</span>
                      </label>
                    </div>

                    <div className="pt-4 border-t border-neutral-200">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b] flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Today&apos;s Special</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* TAB 4: CELEBRATION BOOKING MANAGEMENT */}
              {activeTab === 'celebrations' && (
                <div className="space-y-4">
                  <p className="text-xs text-neutral-600">
                    Review incoming party enquiries from the website. Click WhatsApp to instantly chat with the guest.
                  </p>

                  <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 uppercase tracking-wider text-[10px]">
                            <th className="py-3 px-4">Ref ID</th>
                            <th className="py-3 px-3">Customer</th>
                            <th className="py-3 px-3">Celebration</th>
                            <th className="py-3 px-3">Date & Slot</th>
                            <th className="py-3 px-3">Guests</th>
                            <th className="py-3 px-3">Status</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                          {enquiries.map((enq) => (
                            <tr key={enq.id} className="hover:bg-neutral-50/80">
                              <td className="py-3 px-4 font-mono font-bold text-[#245C3B]">
                                {enq.id}
                              </td>

                              <td className="py-3 px-3">
                                <span className="font-bold text-neutral-900 block">{enq.customerName}</span>
                                <span className="text-[11px] text-neutral-500">{enq.mobileNumber}</span>
                              </td>

                              <td className="py-3 px-3 font-semibold text-neutral-800">
                                {enq.eventType}
                              </td>

                              <td className="py-3 px-3 text-neutral-600">
                                <div>{enq.eventDate}</div>
                                <span className="text-[11px] text-neutral-400">{enq.preferredTime}</span>
                              </td>

                              <td className="py-3 px-3 font-bold text-neutral-800">
                                {enq.guestCount}
                              </td>

                              {/* Status Dropdown */}
                              <td className="py-3 px-3">
                                <select
                                  value={enq.status}
                                  onChange={(e) =>
                                    updateCelebrationStatus(enq.id, e.target.value as EnquiryStatus)
                                  }
                                  className={`px-2 py-1 rounded text-xs font-bold border ${
                                    enq.status === 'Confirmed'
                                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                      : enq.status === 'Contacted'
                                      ? 'bg-blue-50 text-blue-800 border-blue-300'
                                      : enq.status === 'Cancelled'
                                      ? 'bg-red-50 text-red-800 border-red-300'
                                      : 'bg-amber-50 text-amber-800 border-amber-300'
                                  }`}
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="Contacted">Contacted</option>
                                  <option value="Confirmed">Confirmed</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </td>

                              {/* Direct WhatsApp CTA */}
                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <a
                                    href={buildWhatsAppLink(
                                      enq.whatsappNumber,
                                      `Hello ${enq.customerName}, this is Aleef Garden Restaurant contacting you regarding your booking enquiry (${enq.id}) for ${enq.eventType} on ${enq.eventDate}.`
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-md"
                                    title="WhatsApp Customer"
                                  >
                                    <MessageCircle className="w-4 h-4" />
                                  </a>
                                  <button
                                    onClick={() => {
                                      if (confirm(`Delete enquiry ${enq.id}?`)) {
                                        deleteCelebrationEnquiry(enq.id);
                                        showToast('Deleted enquiry');
                                      }
                                    }}
                                    className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md"
                                    title="Delete enquiry"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: GALLERY MANAGEMENT */}
              {activeTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-neutral-600">
                      Manage visual images displayed across the restaurant photo gallery.
                    </p>
                    <button
                      onClick={() => setIsGalleryModalOpen(true)}
                      className="px-4 py-2 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b] flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Photograph</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryImages.map((img) => (
                      <div
                        key={img.id}
                        className="bg-white rounded-xl overflow-hidden border border-neutral-200 shadow-xs flex flex-col justify-between"
                      >
                        <div className="relative h-40">
                          <img
                            src={img.imageUrl}
                            alt={img.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute top-2 left-2 bg-white/90 px-2 py-0.5 rounded text-[10px] font-bold text-[#245C3B]">
                            {img.category}
                          </span>
                        </div>
                        <div className="p-3 flex items-center justify-between">
                          <span className="text-xs font-bold text-neutral-800 truncate" title={img.title}>
                            {img.title}
                          </span>
                          <button
                            onClick={() => {
                              if (confirm(`Remove photo "${img.title}"?`)) {
                                deleteGalleryImage(img.id);
                                showToast('Photo removed from gallery');
                              }
                            }}
                            className="p-1 text-neutral-400 hover:text-red-600"
                            title="Delete photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: RESTAURANT SETTINGS */}
              {activeTab === 'settings' && (
                <div className="max-w-2xl bg-white p-6 rounded-2xl border border-neutral-200 shadow-xs">
                  <h3 className="text-base font-serif-heading font-bold text-[#242424] mb-4">
                    Restaurant Contact & Details Configuration
                  </h3>

                  <form onSubmit={handleSaveSettings} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="text"
                          required
                          value={settingsForm.phone}
                          onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                          WhatsApp Ordering Number *
                        </label>
                        <input
                          type="text"
                          required
                          value={settingsForm.whatsapp}
                          onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                        Email Address (Configurable)
                      </label>
                      <input
                        type="email"
                        required
                        value={settingsForm.email}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                          Address Line *
                        </label>
                        <input
                          type="text"
                          required
                          value={settingsForm.address}
                          onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                          Landmark
                        </label>
                        <input
                          type="text"
                          value={settingsForm.landmark}
                          onChange={(e) => setSettingsForm({ ...settingsForm, landmark: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                        Opening Hours *
                      </label>
                      <input
                        type="text"
                        required
                        value={settingsForm.openingHours}
                        onChange={(e) => setSettingsForm({ ...settingsForm, openingHours: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                        Google Maps URL
                      </label>
                      <input
                        type="text"
                        value={settingsForm.googleMapsUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, googleMapsUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                      />
                    </div>

                    <div className="pt-4 border-t border-neutral-200">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b] flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Restaurant Settings</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </main>
        </div>
      )}

      {/* MODAL: ADD / EDIT MENU ITEM */}
      {isMenuModalOpen && editingMenuItem && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-serif-heading font-bold text-[#242424]">
                {editingMenuItem.name ? 'Edit Menu Item' : 'Add New Menu Item'}
              </h3>
              <button
                onClick={() => setIsMenuModalOpen(false)}
                className="p-1 text-neutral-400 hover:text-neutral-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMenuItem} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Dish Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingMenuItem.name}
                  onChange={(e) => setEditingMenuItem({ ...editingMenuItem, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                    Category *
                  </label>
                  <select
                    value={editingMenuItem.category}
                    onChange={(e) =>
                      setEditingMenuItem({
                        ...editingMenuItem,
                        category: e.target.value as Exclude<MenuCategory, 'All'>,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153] bg-white"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={editingMenuItem.price}
                    onChange={(e) =>
                      setEditingMenuItem({ ...editingMenuItem, price: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingMenuItem.description}
                  onChange={(e) =>
                    setEditingMenuItem({ ...editingMenuItem, description: e.target.value })
                  }
                  className="w-full px-3 py-1.5 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Image URL / Asset Path *
                </label>
                <input
                  type="text"
                  required
                  value={editingMenuItem.imageUrl}
                  onChange={(e) =>
                    setEditingMenuItem({ ...editingMenuItem, imageUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={editingMenuItem.isVeg}
                    onChange={(e) =>
                      setEditingMenuItem({ ...editingMenuItem, isVeg: e.target.checked })
                    }
                    className="w-4 h-4 text-[#245C3B] rounded"
                  />
                  <span>Pure Vegetarian</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#C83B3B]">
                  <input
                    type="checkbox"
                    checked={editingMenuItem.isSoldOut}
                    onChange={(e) =>
                      setEditingMenuItem({ ...editingMenuItem, isSoldOut: e.target.checked })
                    }
                    className="w-4 h-4 text-[#C83B3B] rounded"
                  />
                  <span>Mark as SOLD OUT</span>
                </label>
              </div>

              {/* Dietary Tags Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1.5">
                  Dietary Tags (Visual Highlights)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Spicy', "Chef's Choice", 'Gluten-Free'] as DietaryTag[]).map((tag) => {
                    const isChecked = editingMenuItem.dietaryTags?.includes(tag) || false;
                    return (
                      <label
                        key={tag}
                        className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                          isChecked
                            ? tag === 'Spicy'
                              ? 'bg-red-50 text-red-700 border-red-300'
                              : tag === "Chef's Choice"
                              ? 'bg-amber-50 text-amber-800 border-amber-300'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            const currentTags = editingMenuItem.dietaryTags || [];
                            const updatedTags = e.target.checked
                              ? [...currentTags, tag]
                              : currentTags.filter((t) => t !== tag);
                            setEditingMenuItem({
                              ...editingMenuItem,
                              dietaryTags: updatedTags,
                            });
                          }}
                          className="w-3.5 h-3.5 rounded text-[#245C3B]"
                        />
                        <span className="flex items-center gap-1">
                          {tag === 'Spicy' && <Flame className="w-3 h-3 text-red-600" />}
                          {tag === "Chef's Choice" && <Sparkles className="w-3 h-3 text-amber-600" />}
                          {tag === 'Gluten-Free' && <Leaf className="w-3 h-3 text-emerald-600" />}
                          <span>{tag}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setIsMenuModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-300 text-xs text-neutral-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b]"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD GALLERY IMAGE */}
      {isGalleryModalOpen && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-serif-heading font-bold text-[#242424]">
                Add Photo to Gallery
              </h3>
              <button
                onClick={() => setIsGalleryModalOpen(false)}
                className="p-1 text-neutral-400 hover:text-neutral-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGalleryImage} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Photo Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Garden Pavilion Seating"
                  value={newImageForm.title}
                  onChange={(e) => setNewImageForm({ ...newImageForm, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Category *
                </label>
                <select
                  value={newImageForm.category}
                  onChange={(e) =>
                    setNewImageForm({
                      ...newImageForm,
                      category: e.target.value as Exclude<GalleryCategory, 'All'>,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153] bg-white"
                >
                  <option value="Restaurant Exterior">Restaurant Exterior</option>
                  <option value="Garden Dining">Garden Dining</option>
                  <option value="Rooftop Area">Rooftop Area</option>
                  <option value="Food">Food</option>
                  <option value="Celebrations">Celebrations</option>
                  <option value="Ambience">Ambience</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Image URL / Asset Path *
                </label>
                <input
                  type="text"
                  required
                  value={newImageForm.imageUrl}
                  onChange={(e) => setNewImageForm({ ...newImageForm, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Short note about this photograph"
                  value={newImageForm.description}
                  onChange={(e) => setNewImageForm({ ...newImageForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setIsGalleryModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-300 text-xs text-neutral-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b]"
                >
                  Add Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
