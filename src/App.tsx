import { useState, useEffect } from 'react';
import {
  getMenuItems,
  getTodaysSpecial,
  getCelebrationEnquiries,
  getGalleryImages,
  getRestaurantSettings,
  getOrderHistory,
  clearOrderHistory,
  subscribeToDataChanges,
} from './services/dataService';
import { MenuItem, CartItem, EventType, CustomerOrder } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TodaysSpecialSection } from './components/TodaysSpecialSection';
import { MenuModal } from './components/MenuModal';
import { ThreeDashDrawer } from './components/ThreeDashDrawer';
import { CelebrationModal } from './components/CelebrationModal';
import { CartDrawer } from './components/CartDrawer';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { CheckCircle2, MessageCircle, Utensils, Sparkles, ChevronRight, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { buildWhatsAppLink } from './utils/restaurantLogic';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

// Premium reveal-on-scroll fade-in wrapper using framer-motion
function ScrollReveal({
  children,
  delay = 0,
  yOffset = 36,
  className = '',
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: '0px 0px -40px 0px' }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  // Route state: Separate Public Customer Website vs Separate Admin Management Website
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search + window.location.hash;
    }
    return '/';
  });

  // Live restaurant shared database states
  const [menuItems, setMenuItems] = useState(getMenuItems);
  const [todaysSpecial, setTodaysSpecial] = useState(getTodaysSpecial);
  const [enquiries, setEnquiries] = useState(getCelebrationEnquiries);
  const [galleryImages, setGalleryImages] = useState(getGalleryImages);
  const [settings, setSettings] = useState(getRestaurantSettings);
  const [orderHistory, setOrderHistory] = useState<CustomerOrder[]>(getOrderHistory);

  // Cart state (Customer website only)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('aleef_cart_items_v1');
        return saved ? JSON.parse(saved) : [];
      } catch (e) {
        console.error(e);
      }
    }
    return [];
  });

  // Modal and Drawer states for customer website
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [isThreeDashOpen, setIsThreeDashOpen] = useState(false);
  const [isCelebrationModalOpen, setIsCelebrationModalOpen] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<EventType>('Birthday Celebrations');

  // Quick toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Listen for browser navigation (back/forward or pushState)
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname + window.location.search + window.location.hash);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo(0, 0);
    }
  };

  // Determine whether user is on the dedicated Admin Management website
  const isAdminRoute =
    currentPath.startsWith('/admin') ||
    currentPath.startsWith('/management') ||
    currentPath.includes('admin=true') ||
    currentPath.includes('admin=1') ||
    currentPath.startsWith('#/admin');

  // Set document title accordingly
  useEffect(() => {
    if (isAdminRoute) {
      document.title = 'ALEEF Garden Restaurant · Management Portal';
    } else {
      document.title = 'ALEEF GARDEN RESTAURANT - Premium Garden Dining & Celebrations';
    }
  }, [isAdminRoute]);

  // Subscribe to real-time 2-way cross-tab and cross-window sync
  useEffect(() => {
    const reloadData = () => {
      setMenuItems(getMenuItems());
      setTodaysSpecial(getTodaysSpecial());
      setEnquiries(getCelebrationEnquiries());
      setGalleryImages(getGalleryImages());
      setSettings(getRestaurantSettings());
      setOrderHistory(getOrderHistory());
    };

    const unsubscribe = subscribeToDataChanges(reloadData);
    return () => unsubscribe();
  }, []);

  // Save cart changes to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('aleef_cart_items_v1', JSON.stringify(cartItems));
    }
  }, [cartItems]);

  // Keep cart items updated with menu status (e.g., if item is marked SOLD OUT by admin)
  useEffect(() => {
    setCartItems((prevCart) => {
      return prevCart.map((cartItem) => {
        const freshItem = menuItems.find((m) => m.id === cartItem.item.id);
        if (freshItem) {
          return { ...cartItem, item: freshItem };
        }
        return cartItem;
      });
    });
  }, [menuItems]);

  // Add item to cart
  const handleAddToCart = (item: MenuItem) => {
    if (item.isSoldOut) {
      triggerToast(`Sorry, "${item.name}" is currently sold out!`);
      return;
    }

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { item, quantity: 1 }];
    });

    triggerToast(`Added "${item.name}" to cart`);
  };

  // Add Today's Special to cart
  const handleAddSpecialToCart = () => {
    if (!todaysSpecial.isAvailable) {
      triggerToast("Today's Special is currently sold out!");
      return;
    }

    const specialAsMenuItem: MenuItem = {
      id: todaysSpecial.id,
      name: todaysSpecial.dishName,
      category: 'Main Course',
      description: todaysSpecial.description,
      price: todaysSpecial.price,
      isVeg: todaysSpecial.isVeg,
      isSoldOut: !todaysSpecial.isAvailable,
      imageUrl: todaysSpecial.imageUrl,
      isBestseller: true,
    };

    handleAddToCart(specialAsMenuItem);
  };

  // Quick Order Today's Special directly on WhatsApp
  const handleQuickOrderSpecialWhatsApp = () => {
    const message = `*QUICK ORDER - TODAY'S SPECIAL*\nRestaurant: ${settings.name}\nDish: ${todaysSpecial.dishName} (₹${todaysSpecial.price})\nQuantity: 1\nPlease let me know when this can be ready for pickup / delivery. Thank you!`;
    const waUrl = buildWhatsAppLink(settings.whatsapp, message);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Update quantity
  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((ci) => (ci.item.id === itemId ? { ...ci, quantity: newQuantity } : ci))
    );
  };

  // Remove item
  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
    triggerToast('Item removed from cart');
  };

  // Clear cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Re-Order items from Order History directly into Cart
  const handleReOrder = (itemsToReorder: CartItem[]) => {
    setCartItems((prev) => {
      const merged = [...prev];
      itemsToReorder.forEach((reItem) => {
        const existing = merged.find((ci) => ci.item.id === reItem.item.id);
        if (existing) {
          existing.quantity += reItem.quantity;
        } else {
          merged.push({ ...reItem });
        }
      });
      return merged;
    });
    setIsCartOpen(true);
    triggerToast('Past order items added to cart!');
  };

  // Clear Order History
  const handleClearOrderHistory = () => {
    clearOrderHistory();
    setOrderHistory([]);
    triggerToast('Order history cleared');
  };

  // Open celebration booking
  const handleOpenBookingModal = (eventType: EventType = 'Birthday Celebrations') => {
    setSelectedEventType(eventType);
    setIsCelebrationModalOpen(true);
  };

  // Calculate cart count & map
  const totalCartCount = cartItems.reduce((acc, ci) => acc + ci.quantity, 0);
  const cartItemIds: Record<string, number> = {};
  cartItems.forEach((ci) => {
    cartItemIds[ci.item.id] = ci.quantity;
  });

  // =========================================================================
  // SEPARATE SITE 1: DEDICATED RESTAURANT MANAGEMENT PORTAL (/admin)
  // Completely isolated from the public website, with real-time shared database
  // =========================================================================
  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-[#f8faf9]">
        <AdminDashboard
          menuItems={menuItems}
          todaysSpecial={todaysSpecial}
          enquiries={enquiries}
          galleryImages={galleryImages}
          settings={settings}
          onGoToPublic={() => navigateTo('/')}
        />
      </div>
    );
  }

  // =========================================================================
  // SEPARATE SITE 2: PUBLIC CUSTOMER WEBSITE (/)
  // Pure customer experience with strictly:
  // Home -> Menu Pop-up Button -> Today's Special (Highlight Colour) -> About -> Visit Restaurant -> Contact
  // All other features (Garden Experience, Celebrations with Photos & Videos, Order History) in Three-Dash Dashboard!
  // =========================================================================
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 z-60 bg-[#245C3B] text-white px-4 py-3 rounded-2xl shadow-2xl text-xs sm:text-sm font-bold flex items-center gap-2 border border-emerald-400/30"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Quick Action Button on mobile */}
      <a
        href={buildWhatsAppLink(settings.whatsapp, `Hello ${settings.name}, I would like to place an order.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:scale-108 transition-transform flex items-center justify-center sm:hidden border-2 border-white"
        aria-label="Direct WhatsApp Order"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
      </a>

      {/* Sticky Header & Navbar with Three-Dash Button */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMenu={() => setIsMenuModalOpen(true)}
        onOpenThreeDash={() => setIsThreeDashOpen(true)}
        orderHistoryCount={orderHistory.length}
        settings={settings}
      />

      {/* 1. Hero Landing Section (Home) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <HeroSection
          settings={settings}
          onBookCelebration={() => handleOpenBookingModal('Birthday Celebrations')}
          onOpenMenu={() => setIsMenuModalOpen(true)}
        />
      </motion.div>

      {/* 2. Menu Pop-up Launch Banner (Clicking the button lists the menu in a popup) */}
      <section id="menu-launch" className="py-12 bg-white border-b border-neutral-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#245C3B] to-[#3D8153] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-emerald-400/30">
            <div className="text-center md:text-left space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-100 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                <span>Explore 27+ Delicious Dishes</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-white">
                Discover Our Complete Food Menu
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                Slow-cooked Dum Biryanis, Arabian Charcoal Grills, Crispy Starters, Indo-Chinese & Fresh Desserts.
              </p>
            </div>

            {/* Menu Button - Opens the Menu Popup Modal */}
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
              <button
                onClick={() => setIsMenuModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-[#245C3B] hover:bg-emerald-50 font-bold text-sm sm:text-base shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 hover:scale-103 active:scale-97 cursor-pointer"
              >
                <Utensils className="w-5 h-5 text-[#245C3B]" />
                <span>View & Order Food Menu</span>
                <ChevronRight className="w-4 h-4 text-[#245C3B]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Today's Special Dynamic Section (Directly under Menu button with Highlight Colour) */}
      <ScrollReveal yOffset={40}>
        <TodaysSpecialSection
          special={todaysSpecial}
          onAddToCart={handleAddSpecialToCart}
          onQuickOrderWhatsApp={handleQuickOrderSpecialWhatsApp}
        />
      </ScrollReveal>

      {/* 4. About Us Section */}
      <ScrollReveal yOffset={45}>
        <AboutSection
          settings={settings}
          onExploreMenu={() => setIsMenuModalOpen(true)}
        />
      </ScrollReveal>

      {/* 5. Visit Restaurant Section (Renamed from Gallery with authentic photos & map directions) */}
      <ScrollReveal yOffset={45}>
        <GallerySection images={galleryImages} />
      </ScrollReveal>

      {/* 6. Contact & Location Section */}
      <ScrollReveal yOffset={45}>
        <ContactSection settings={settings} />
      </ScrollReveal>

      {/* 7. Footer */}
      <ScrollReveal yOffset={25}>
        <Footer settings={settings} />
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* MODALS & DRAWERS */}
      {/* ========================================================================= */}

      {/* Pop-up Food Menu Modal (Triggered by Menu Button) */}
      <MenuModal
        isOpen={isMenuModalOpen}
        onClose={() => setIsMenuModalOpen(false)}
        items={menuItems}
        onAddToCart={handleAddToCart}
        cartItemIds={cartItemIds}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartCount}
      />

      {/* Three-Dash Dashboard Drawer (Order History, Garden Experience, Celebrations Photos & Videos) */}
      <ThreeDashDrawer
        isOpen={isThreeDashOpen}
        onClose={() => setIsThreeDashOpen(false)}
        orderHistory={orderHistory}
        onClearOrderHistory={handleClearOrderHistory}
        onReOrder={handleReOrder}
        onOpenMenu={() => setIsMenuModalOpen(true)}
        onBookCelebration={(type) => handleOpenBookingModal(type)}
        settings={settings}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        settings={settings}
      />

      {/* Celebration Booking Modal */}
      <CelebrationModal
        isOpen={isCelebrationModalOpen}
        onClose={() => setIsCelebrationModalOpen(false)}
        defaultEventType={selectedEventType}
        restaurantPhone={settings.whatsapp}
        restaurantName={settings.name}
      />
    </div>
  );
}
