import React, { useState } from 'react';
import {
  CustomerOrder,
  RestaurantSettings,
  EventType,
  CartItem,
} from '../types';
import {
  X,
  History,
  Trees,
  PartyPopper,
  Compass,
  Repeat,
  Trash2,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronRight,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ThreeDashDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  orderHistory: CustomerOrder[];
  onClearOrderHistory: () => void;
  onReOrder: (items: CartItem[]) => void;
  onOpenMenu: () => void;
  onBookCelebration: (type?: EventType) => void;
  settings: RestaurantSettings;
}

export const ThreeDashDrawer: React.FC<ThreeDashDrawerProps> = ({
  isOpen,
  onClose,
  orderHistory,
  onClearOrderHistory,
  onReOrder,
  onOpenMenu,
  onBookCelebration,
  settings,
}) => {
  type DashboardTab = 'orders' | 'garden' | 'celebrations' | 'quick-nav';
  const [activeTab, setActiveTab] = useState<DashboardTab>('orders');

  // Video player controls state for celebrations
  const [isPlayingVideo1, setIsPlayingVideo1] = useState(true);
  const [isMutedVideo1, setIsMutedVideo1] = useState(true);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  if (!isOpen) return null;

  // Curated video clips showcasing dining atmosphere, rooftop lights, and celebrations
  const celebrationVideos = [
    {
      title: 'Rooftop Garden Evening Ambience & Fairy Lights',
      subtitle: 'Tranquil open-air breeze and gentle lighting in Panruti',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-top-shot-of-a-table-with-people-enjoying-their-meals-41584-large.mp4',
      poster: '/assets/aistudio/unnamed__2__bad659ee.webp',
      badge: 'Garden Terrace',
    },
    {
      title: 'Celebration Feast & Live Kitchen Sizzle',
      subtitle: 'Slow cooked biryani and charcoal tandoor grilling',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-people-toasting-with-glasses-of-wine-and-beer-41582-large.mp4',
      poster: '/assets/aistudio/unnamed__1__3084011f.webp',
      badge: 'Group Celebration',
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 260 }}
          className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-neutral-100 bg-[#245C3B] text-white flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
                {/* Visual 3-dash icon */}
                <div className="flex flex-col gap-1 w-5">
                  <span className="h-0.5 w-full bg-emerald-200 rounded-full" />
                  <span className="h-0.5 w-full bg-white rounded-full" />
                  <span className="h-0.5 w-full bg-emerald-200 rounded-full" />
                </div>
              </div>
              <div>
                <h2 className="text-lg font-serif-heading font-bold text-white leading-tight">
                  Restaurant Dashboard
                </h2>
                <p className="text-xs text-emerald-100">
                  Order History, Garden Experience & Celebrations
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close dashboard"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs Bar */}
          <div className="px-4 py-2 border-b border-neutral-200 bg-[#fbfdfa] flex items-center gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                activeTab === 'orders'
                  ? 'bg-[#245C3B] text-white shadow-xs'
                  : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Order History</span>
              {orderHistory.length > 0 && (
                <span className="bg-[#C83B3B] text-white text-[10px] font-mono px-1.5 py-0.2 rounded-full">
                  {orderHistory.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('garden')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                activeTab === 'garden'
                  ? 'bg-[#245C3B] text-white shadow-xs'
                  : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              <Trees className="w-3.5 h-3.5" />
              <span>Garden Experience</span>
            </button>

            <button
              onClick={() => setActiveTab('celebrations')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                activeTab === 'celebrations'
                  ? 'bg-[#245C3B] text-white shadow-xs'
                  : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              <PartyPopper className="w-3.5 h-3.5" />
              <span>Celebration Showcase</span>
            </button>

            <button
              onClick={() => setActiveTab('quick-nav')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                activeTab === 'quick-nav'
                  ? 'bg-[#245C3B] text-white shadow-xs'
                  : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Quick Links</span>
            </button>
          </div>

          {/* Tab Content Body (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* ================= TAB 1: ORDER HISTORY ================= */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-serif-heading font-bold text-[#242424]">
                      Past WhatsApp Orders
                    </h3>
                    <p className="text-xs text-neutral-500">
                      View items from your recent food orders and re-order with one click.
                    </p>
                  </div>

                  {orderHistory.length > 0 && (
                    <button
                      onClick={onClearOrderHistory}
                      className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear History</span>
                    </button>
                  )}
                </div>

                {orderHistory.length === 0 ? (
                  <div className="p-8 text-center bg-[#fbfdfa] rounded-2xl border border-dashed border-neutral-200">
                    <div className="w-12 h-12 rounded-full bg-[#EAF2E8] text-[#245C3B] flex items-center justify-center mx-auto mb-3">
                      <History className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-bold text-neutral-700 mb-1">No Orders Recorded Yet</h4>
                    <p className="text-xs text-neutral-500 max-w-xs mx-auto mb-4">
                      When you order via our WhatsApp cart checkout, your order receipt will appear here for easy re-ordering.
                    </p>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenMenu();
                      }}
                      className="px-4 py-2 rounded-xl bg-[#245C3B] text-white text-xs font-bold hover:bg-[#1a442b] transition-all"
                    >
                      Browse Menu Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orderHistory.map((order) => {
                      const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      });

                      return (
                        <div
                          key={order.id}
                          className="p-4 rounded-2xl border border-neutral-200 bg-[#fbfdfa] shadow-xs hover:border-[#3D8153]/40 transition-all space-y-3"
                        >
                          <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-[#245C3B] font-mono">
                                  {order.id}
                                </span>
                                <span className="text-[10px] bg-emerald-100 text-[#245C3B] px-2 py-0.5 rounded-full font-semibold">
                                  {order.orderType}
                                </span>
                              </div>
                              <span className="text-[11px] text-neutral-400 block mt-0.5">
                                {formattedDate}
                              </span>
                            </div>

                            <span className="text-base font-extrabold text-[#245C3B] font-mono">
                              ₹{order.subtotal}
                            </span>
                          </div>

                          {/* Ordered Items List */}
                          <div className="space-y-1.5 text-xs">
                            {order.items.map((cartItem, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between text-neutral-700"
                              >
                                <div className="flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#245C3B]" />
                                  <span className="font-medium">{cartItem.item.name}</span>
                                  <span className="text-neutral-400 font-mono">
                                    x{cartItem.quantity}
                                  </span>
                                </div>
                                <span className="font-mono text-neutral-500">
                                  ₹{cartItem.item.price * cartItem.quantity}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Re-Order Button */}
                          <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                            <span className="text-[11px] text-neutral-500">
                              {order.totalItems} {order.totalItems === 1 ? 'item' : 'items'}
                            </span>
                            <button
                              onClick={() => {
                                onReOrder(order.items);
                                onClose();
                              }}
                              className="px-3.5 py-1.5 rounded-xl bg-[#245C3B] hover:bg-[#1a442b] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
                            >
                              <Repeat className="w-3.5 h-3.5" />
                              <span>Re-Order Items</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ================= TAB 2: GARDEN EXPERIENCE ================= */}
            {activeTab === 'garden' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF2E8] text-[#245C3B] text-[11px] font-bold uppercase mb-2">
                    <Trees className="w-3.5 h-3.5" />
                    <span>Rooftop Atmosphere</span>
                  </div>
                  <h3 className="text-xl font-serif-heading font-bold text-[#242424]">
                    Experience the Beauty of Garden Dining
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    Escape the bustling streets of Panruti into a naturally cooled green oasis. Surrounded by fresh tropical palms, peaceful evening lighting, and breezy seating, Aleef Garden Restaurant is crafted for memorable dining.
                  </p>
                </div>

                {/* Garden Highlights Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[#fbfdfa] border border-neutral-200">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF2E8] text-[#245C3B] flex items-center justify-center mb-2">
                      <Trees className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-800">Open-Air Breeze</h4>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Rooftop dining under the night sky.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#fbfdfa] border border-neutral-200">
                    <div className="w-8 h-8 rounded-lg bg-[#EAF2E8] text-[#245C3B] flex items-center justify-center mb-2">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-800">Fairy Lights</h4>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Magical evening bistro lights.
                    </p>
                  </div>
                </div>

                {/* Actual Restaurant Photographs */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase text-neutral-500 tracking-wider">
                    Actual Restaurant Photos
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl overflow-hidden h-36 relative border border-neutral-200">
                      <img
                        src="/assets/aistudio/unnamed__2__bad659ee.webp"
                        alt="Aleef Garden dining rooftop"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        Rooftop Dining
                      </span>
                    </div>

                    <div className="rounded-2xl overflow-hidden h-36 relative border border-neutral-200">
                      <img
                        src="/assets/aistudio/unnamed_2bcd000f.webp"
                        alt="Aleef Restaurant night entrance"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        Night Ambience
                      </span>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="p-4 rounded-2xl bg-[#EAF2E8] border border-emerald-200 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-[#245C3B]">Visit Us in Panruti</h4>
                    <p className="text-[11px] text-emerald-900 mt-0.5">
                      Open daily from {settings.openingHours}
                    </p>
                  </div>
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#245C3B] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            )}

            {/* ================= TAB 3: CELEBRATION SHOWCASE & VIDEOS ================= */}
            {activeTab === 'celebrations' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-[#C83B3B] text-[11px] font-bold uppercase mb-2">
                    <PartyPopper className="w-3.5 h-3.5" />
                    <span>Celebration Hub</span>
                  </div>
                  <h3 className="text-xl font-serif-heading font-bold text-[#242424]">
                    Celebrate Special Moments at ALEEF
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    From birthdays and anniversary dinners to family reunions and office gatherings, our dedicated garden terrace creates extraordinary memories.
                  </p>
                </div>

                {/* Example Atmosphere Video Showcase */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase text-neutral-500 tracking-wider">
                      Atmosphere Video Player
                    </h4>
                    <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">
                      Live Ambiance
                    </span>
                  </div>

                  {/* Video Player Card */}
                  <div className="relative rounded-2xl overflow-hidden bg-black shadow-lg border border-neutral-300">
                    <video
                      key={activeVideoIndex}
                      src={celebrationVideos[activeVideoIndex].videoUrl}
                      poster={celebrationVideos[activeVideoIndex].poster}
                      autoPlay={isPlayingVideo1}
                      loop
                      muted={isMutedVideo1}
                      playsInline
                      className="w-full h-52 sm:h-64 object-cover"
                    />

                    {/* Gradient Overlay for Controls */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                    {/* Top Video Badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[#245C3B] text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                      {celebrationVideos[activeVideoIndex].badge}
                    </div>

                    {/* Controls Bar */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <div>
                        <h5 className="text-xs font-bold leading-tight">
                          {celebrationVideos[activeVideoIndex].title}
                        </h5>
                        <p className="text-[10px] text-neutral-300">
                          {celebrationVideos[activeVideoIndex].subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => setIsMutedVideo1(!isMutedVideo1)}
                          className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-colors"
                          aria-label={isMutedVideo1 ? 'Unmute video' : 'Mute video'}
                        >
                          {isMutedVideo1 ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          onClick={() => setIsPlayingVideo1(!isPlayingVideo1)}
                          className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-colors"
                          aria-label={isPlayingVideo1 ? 'Pause video' : 'Play video'}
                        >
                          {isPlayingVideo1 ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Video Selector Thumbnails */}
                  <div className="grid grid-cols-2 gap-2">
                    {celebrationVideos.map((vid, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveVideoIndex(idx)}
                        className={`p-2 rounded-xl text-left border transition-all flex items-center gap-2 ${
                          activeVideoIndex === idx
                            ? 'bg-[#EAF2E8] border-[#245C3B] shadow-xs'
                            : 'bg-white border-neutral-200 hover:bg-neutral-50'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-neutral-200 shrink-0 overflow-hidden">
                          <img src={vid.poster} alt={vid.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-neutral-800 truncate">{vid.title}</p>
                          <span className="text-[9px] text-[#245C3B] font-semibold">{vid.badge}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Celebration Categories */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase text-neutral-500 tracking-wider">
                    Celebration Packages Available
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { name: '🎂 Birthday Parties', type: 'Birthday Celebrations' },
                      { name: '💼 Office Dinners', type: 'Office Dinners' },
                      { name: '❤️ Anniversaries', type: 'Anniversary Celebrations' },
                      { name: '👨‍👩‍👧 Family Feasts', type: 'Family Get-Togethers' },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          onClose();
                          onBookCelebration(item.type as EventType);
                        }}
                        className="p-2.5 rounded-xl bg-white border border-neutral-200 hover:border-[#245C3B] text-neutral-700 hover:text-[#245C3B] font-bold text-left flex items-center justify-between transition-colors shadow-xs"
                      >
                        <span>{item.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Booking Call to action button */}
                <button
                  onClick={() => {
                    onClose();
                    onBookCelebration('Birthday Celebrations');
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#C83B3B] hover:bg-[#b02f2f] text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
                >
                  <PartyPopper className="w-4 h-4" />
                  <span>Send Celebration Booking Enquiry</span>
                </button>
              </div>
            )}

            {/* ================= TAB 4: QUICK LINKS ================= */}
            {activeTab === 'quick-nav' && (
              <div className="space-y-4">
                <h3 className="text-base font-serif-heading font-bold text-[#242424]">
                  Quick Navigation
                </h3>

                <div className="space-y-2">
                  {[
                    { label: 'Home (Landing)', href: '#home' },
                    { label: "Today's Special Highlight", href: '#todays-special' },
                    { label: 'About Aleef Garden', href: '#about' },
                    { label: 'Visit Restaurant & Photos', href: '#visit-restaurant' },
                    { label: 'Contact & Location', href: '#contact' },
                  ].map((link, idx) => (
                    <a
                      key={idx}
                      href={link.href}
                      onClick={onClose}
                      className="p-3 rounded-xl bg-white border border-neutral-200 hover:bg-[#EAF2E8] hover:text-[#245C3B] font-semibold text-xs text-neutral-800 flex items-center justify-between transition-colors shadow-xs"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-neutral-400" />
                    </a>
                  ))}

                  <button
                    onClick={() => {
                      onClose();
                      onOpenMenu();
                    }}
                    className="w-full p-3 rounded-xl bg-[#245C3B] text-white font-bold text-xs flex items-center justify-between shadow-xs hover:bg-[#1a442b] transition-colors"
                  >
                    <span>Open Food Menu Popup</span>
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>

                {/* Direct Contact Bar */}
                <div className="p-4 rounded-2xl bg-neutral-100 space-y-2 text-xs text-neutral-600 mt-4">
                  <div className="flex items-center gap-2 font-bold text-neutral-800">
                    <Phone className="w-4 h-4 text-[#245C3B]" />
                    <span>Call Us: {settings.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#245C3B]" />
                    <span>Hours: {settings.openingHours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#245C3B]" />
                    <span>{settings.address}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-neutral-200 bg-[#fbfdfa] flex items-center justify-between shrink-0">
            <span className="text-xs text-neutral-500 font-medium">
              ALEEF GARDEN RESTAURANT · Panruti
            </span>
            <button
              onClick={onClose}
              className="text-xs font-bold text-[#245C3B] hover:underline"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
