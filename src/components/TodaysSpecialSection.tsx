import React from 'react';
import { TodaysSpecial } from '../types';
import { Flame, ShoppingBag, CheckCircle2, XCircle, Sparkles, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface TodaysSpecialSectionProps {
  special: TodaysSpecial;
  onAddToCart: () => void;
  onQuickOrderWhatsApp: () => void;
}

export const TodaysSpecialSection: React.FC<TodaysSpecialSectionProps> = ({
  special,
  onAddToCart,
  onQuickOrderWhatsApp,
}) => {
  if (!special.isPublished) {
    return null;
  }

  return (
    <section
      id="todays-special"
      className="py-16 relative overflow-hidden bg-gradient-to-b from-amber-50/80 via-white to-emerald-50/50 border-y-2 border-amber-300/80 shadow-inner"
    >
      {/* Decorative ambient glowing circles for highlight effect */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Highlight Colour Announcement Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8"
        >
          {/* Highlight Badge with Glowing Gold/Amber styling */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-500 via-red-500 to-amber-600 text-white text-xs sm:text-sm font-extrabold tracking-widest uppercase shadow-lg shadow-amber-500/30 border border-amber-200 animate-pulse">
            <Flame className="w-4 h-4 fill-white" />
            <span>★ TODAY&apos;S SPECIAL HIGHLIGHT ★</span>
            <Sparkles className="w-4 h-4 text-amber-200" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif-heading font-extrabold text-[#242424] mt-3 tracking-tight">
            Chef&apos;s Signature Daily Feature
          </h2>
          <p className="text-xs sm:text-sm text-neutral-700 font-medium mt-1.5 max-w-lg mx-auto">
            Directly from the kitchen — freshly cooked in limited quantities for today&apos;s garden diners.
          </p>
        </motion.div>

        {/* Highlight Feature Card with Vibrant Golden & Emerald Borders */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-400 ring-4 ring-amber-100/80 grid grid-cols-1 md:grid-cols-12 transition-all hover:shadow-amber-200/50"
        >
          {/* Dish Image */}
          <div className="md:col-span-6 relative h-64 md:h-auto min-h-[320px]">
            <img
              src={special.imageUrl}
              alt={special.dishName}
              className={`w-full h-full object-cover transition-all duration-500 ${
                !special.isAvailable ? 'grayscale contrast-75 opacity-75' : 'hover:scale-105'
              }`}
              referrerPolicy="no-referrer"
            />

            {/* Availability status overlay if sold out */}
            {!special.isAvailable && (
              <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-[#C83B3B] text-white px-4 py-2 rounded-xl font-bold text-sm tracking-wide shadow-lg uppercase flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  <span>Sold Out For Today</span>
                </div>
              </div>
            )}

            {/* Special Highlight Ribbon Tag */}
            <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3.5 py-1.5 rounded-xl text-xs font-extrabold shadow-md flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>{special.tagline || "Today's Special"}</span>
            </div>
          </div>

          {/* Dish Details */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-white via-white to-amber-50/30">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                {/* Veg / Non-Veg Indicator */}
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 border-2 rounded-xs shadow-xs ${
                      special.isVeg ? 'border-emerald-600' : 'border-red-600'
                    }`}
                    title={special.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        special.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                      }`}
                    />
                  </span>
                  <span className="text-xs font-bold text-neutral-700">
                    {special.isVeg ? 'Pure Veg Special' : 'Chef Special Non-Veg'}
                  </span>
                </div>

                {/* Availability status pill */}
                {special.isAvailable ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Available Now
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-bold text-neutral-500 bg-neutral-200 px-3 py-1 rounded-full">
                    Sold Out
                  </span>
                )}
              </div>

              {/* Dish Name */}
              <h3 className="text-2xl sm:text-3xl font-serif-heading font-extrabold text-[#242424] mb-3 leading-snug">
                {special.dishName}
              </h3>

              {/* Description */}
              <p className="text-sm text-neutral-600 leading-relaxed mb-6 font-normal">
                {special.description}
              </p>
            </div>

            {/* Highlight Price & Actions */}
            <div className="pt-4 border-t border-amber-200/80">
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-xs text-amber-900 uppercase font-bold tracking-wider">
                  Highlight Price:
                </span>
                <span className="text-3xl sm:text-4xl font-extrabold text-[#245C3B] font-mono tabular-nums">
                  ₹{special.price}
                </span>
                <span className="text-xs text-neutral-500 font-medium">inclusive of taxes</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onAddToCart}
                  disabled={!special.isAvailable}
                  className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md ${
                    special.isAvailable
                      ? 'bg-[#245C3B] hover:bg-[#1b462c] text-white active:scale-98'
                      : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                  }`}
                  aria-label={special.isAvailable ? `Add ${special.dishName} to cart` : 'Item sold out'}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{special.isAvailable ? 'Add to Cart' : 'Currently Unavailable'}</span>
                </button>

                {special.isAvailable && (
                  <button
                    onClick={onQuickOrderWhatsApp}
                    className="py-3.5 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Quick WhatsApp Order</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
