import React from 'react';
import { AleefLogo } from './AleefLogo';
import { RestaurantSettings } from '../types';
import { Phone, MessageCircle, MapPin, Clock, Heart } from 'lucide-react';

interface FooterProps {
  settings: RestaurantSettings;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer className="bg-[#172b1d] text-white pt-16 pb-10 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info & Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-block bg-black/30 p-3 rounded-2xl border border-white/10">
              <AleefLogo size="md" variant="signboard" />
            </div>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm">
              Panruti&apos;s premier rooftop garden restaurant. Renowned for authentic dum biryani, Arabian grilled specialities, and memorable celebrations under the open sky.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`tel:${settings.phone}`}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center transition-colors text-white"
                aria-label="Call restaurant"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center transition-colors text-white"
                aria-label="WhatsApp restaurant"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center transition-colors text-white"
                aria-label="Google Maps directions"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
              <li>
                <a href="#home" className="hover:text-emerald-200 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-emerald-200 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-emerald-200 transition-colors">Food Menu & Takeaway</a>
              </li>
              <li>
                <a href="#todays-special" className="hover:text-emerald-200 transition-colors">Today&apos;s Special</a>
              </li>
              <li>
                <a href="#garden" className="hover:text-emerald-200 transition-colors">Garden Experience</a>
              </li>
              <li>
                <a href="#celebrations" className="hover:text-emerald-200 transition-colors">Celebration Booking</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-emerald-200 transition-colors">Photo Gallery</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-200 transition-colors">Contact & Directions</a>
              </li>
            </ul>
          </div>

          {/* Timings & Address */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              Opening Hours & Address
            </h4>
            <div className="space-y-2 text-xs text-neutral-300">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{settings.openingHours}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {settings.address}, {settings.landmark}, {settings.cityStatePin}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Phone / WhatsApp: {settings.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© {new Date().getFullYear()} {settings.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-[#C83B3B] fill-[#C83B3B]" />
            <span>for food lovers in Panruti</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
