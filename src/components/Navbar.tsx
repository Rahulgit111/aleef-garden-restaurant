import React, { useState, useEffect } from 'react';
import { AleefLogo } from './AleefLogo';
import { ShoppingBag, Phone, Menu as MenuIcon, X, Sparkles, Utensils, History } from 'lucide-react';
import { RestaurantSettings } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  onOpenThreeDash: () => void;
  orderHistoryCount?: number;
  settings: RestaurantSettings;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenMenu,
  onOpenThreeDash,
  orderHistoryCount = 0,
  settings,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const landingNavLinks = [
    { label: 'Home', href: '#home', isAction: false },
    { label: 'Menu', href: '#menu', isAction: true },
    { label: "Today's Special", href: '#todays-special', isAction: false },
    { label: 'About', href: '#about', isAction: false },
    { label: 'Visit Restaurant', href: '#visit-restaurant', isAction: false },
    { label: 'Contact', href: '#contact', isAction: false },
  ];

  return (
    <>
      {/* Top subtle announcement strip for Panruti / Opening hours */}
      <div className="bg-[#245C3B] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px] sm:text-xs">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#eaf2e8]" />
              Rooftop Garden Dining in Panruti · Established {settings.establishedYear}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-emerald-100">
              Open Daily: {settings.openingHours}
            </span>
            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-1.5 hover:underline font-semibold text-emerald-100"
            >
              <Phone className="w-3 h-3" />
              <span>{settings.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-[#245C3B]/10'
            : 'bg-white py-3.5 border-b border-neutral-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Zone 1: Brand Logo */}
          <a
            href="#home"
            className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3D8153]"
            aria-label="Aleef Garden Restaurant Home"
          >
            <AleefLogo size="sm" variant="dark" />
          </a>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold text-[#242424]">
            {landingNavLinks.map((link) => {
              if (link.isAction) {
                return (
                  <button
                    key={link.label}
                    onClick={onOpenMenu}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF2E8] text-[#245C3B] hover:bg-emerald-100 font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Food Menu (Popup)</span>
                  </button>
                );
              }
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="whitespace-nowrap hover:text-[#3D8153] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#3D8153] hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions (Three-Dash Button & Cart) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* The Dedicated Three-Dash Button (☰ Dashboard Drawer) */}
            <button
              onClick={onOpenThreeDash}
              className="relative px-3 sm:px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-black text-white transition-all duration-200 flex items-center gap-2 text-xs sm:text-sm font-bold shadow-sm active:scale-95 group cursor-pointer"
              title="Open Dashboard (Order History, Garden Experience & Celebrations)"
              aria-label="Open Three Dash Dashboard"
            >
              {/* Three Dash Icon Bars */}
              <div className="flex flex-col gap-1 w-4 justify-center items-center">
                <span className="h-0.5 w-full bg-emerald-400 rounded-full group-hover:bg-emerald-300 transition-colors" />
                <span className="h-0.5 w-full bg-white rounded-full" />
                <span className="h-0.5 w-full bg-emerald-400 rounded-full group-hover:bg-emerald-300 transition-colors" />
              </div>
              <span className="hidden sm:inline">Dashboard</span>
              {orderHistoryCount > 0 && (
                <span className="bg-[#C83B3B] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full min-w-4 text-center leading-none">
                  {orderHistoryCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative px-3 sm:px-3.5 py-2 rounded-xl bg-[#245C3B] text-white hover:bg-[#1a442b] transition-all duration-200 flex items-center gap-2 text-xs sm:text-sm font-semibold shadow-sm active:scale-95"
              aria-label={`Shopping Cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="bg-[#C83B3B] text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-5 text-center leading-none animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-neutral-200 px-4 pt-3 pb-5 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenThreeDash();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold bg-neutral-900 text-white flex items-center justify-between shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <div className="flex flex-col gap-0.5 w-3.5">
                    <span className="h-0.5 w-full bg-emerald-400" />
                    <span className="h-0.5 w-full bg-white" />
                    <span className="h-0.5 w-full bg-emerald-400" />
                  </div>
                  <span>☰ Open Dashboard & Order History</span>
                </div>
                {orderHistoryCount > 0 && (
                  <span className="bg-[#C83B3B] text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                    {orderHistoryCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMenu();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold bg-[#EAF2E8] text-[#245C3B] flex items-center gap-2"
              >
                <Utensils className="w-4 h-4" />
                <span>Open Food Menu (Popup)</span>
              </button>

              {landingNavLinks
                .filter((l) => !l.isAction)
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-md text-sm font-medium text-neutral-800 hover:bg-[#EAF2E8] hover:text-[#245C3B] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}

              <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-2 text-xs font-semibold text-[#245C3B] py-1 px-3"
                >
                  <Phone className="w-4 h-4" />
                  Call: {settings.phone}
                </a>
                <span className="text-xs text-neutral-500 font-medium py-1 px-3">
                  {settings.cityStatePin.split(',')[0]}
                </span>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
