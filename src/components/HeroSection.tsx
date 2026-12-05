import React from 'react';
import { AleefLogo } from './AleefLogo';
import { Utensils, PartyPopper, PhoneCall, MapPin, Clock, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { RestaurantSettings } from '../types';

interface HeroSectionProps {
  settings: RestaurantSettings;
  onBookCelebration: () => void;
  onOpenMenu?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  settings,
  onBookCelebration,
  onOpenMenu,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center bg-[#13261a] overflow-hidden"
    >
      {/* Background Image: Authentic Aleef Garden Restaurant photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/aistudio/unnamed__1__3084011f.webp"
          alt="Aleef Garden Restaurant authentic exterior and entrance in Panruti"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Measured dark gradient overlay ensuring 4.5:1 text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-[#245C3B]/25 mix-blend-multiply" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white flex flex-col items-center">
        {/* Trust badge kicker */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-200 text-xs sm:text-sm font-medium mb-6"
        >
          <Award className="w-4 h-4 text-emerald-300" />
          <span>Panruti&apos;s Signature Rooftop Garden Dining · Est. {settings.establishedYear}</span>
        </motion.div>

        {/* Original Signboard Brand Logo in large hero scale */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 bg-black/40 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/10 shadow-2xl"
        >
          <AleefLogo size="xl" variant="signboard" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-3xl sm:text-5xl md:text-6xl font-serif-heading font-bold text-white tracking-tight leading-tight max-w-4xl mb-4"
          style={{ textWrap: 'balance' }}
        >
          Welcome to <span className="text-[#eaf2e8]">ALEEF GARDEN RESTAURANT</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-xl sm:text-2xl md:text-3xl font-light text-emerald-100 italic font-serif-heading mb-4"
        >
          &ldquo;Where Great Food Meets Beautiful Garden Dining&rdquo;
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-sm sm:text-base md:text-lg text-neutral-200 max-w-2xl font-normal leading-relaxed mb-8"
        >
          Experience delicious food, refreshing garden ambience and unforgettable celebrations at one destination.
        </motion.p>

        {/* 3 Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
        >
          {onOpenMenu ? (
            <button
              onClick={onOpenMenu}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#3D8153] hover:bg-[#326a44] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-emerald-900/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Utensils className="w-4 h-4" />
              <span>Explore Our Menu</span>
            </button>
          ) : (
            <a
              href="#menu-launch"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#3D8153] hover:bg-[#326a44] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-emerald-900/40 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Utensils className="w-4 h-4" />
              <span>Explore Our Menu</span>
            </a>
          )}

          <button
            onClick={onBookCelebration}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#C83B3B] hover:bg-[#b02f2f] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-red-950/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <PartyPopper className="w-4 h-4" />
            <span>Book a Celebration</span>
          </button>

          <a
            href="#contact"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/25 font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Contact Us</span>
          </a>
        </motion.div>

        {/* Bottom Quick Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-12 pt-6 border-t border-white/15 w-full flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-neutral-200"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{settings.address} ({settings.landmark})</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Open Everyday: {settings.openingHours}</span>
          </div>
          <div className="flex items-center gap-2">
            <Utensils className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Dine-In, Rooftop Terrace & WhatsApp Takeaway</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
