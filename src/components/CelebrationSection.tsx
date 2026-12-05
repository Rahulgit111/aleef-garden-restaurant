import React from 'react';
import { EventType } from '../types';
import { PartyPopper, Briefcase, Heart, Users, Sparkles, GlassWater } from 'lucide-react';
import { motion } from 'framer-motion';

interface CelebrationSectionProps {
  onBookEvent: (eventType: EventType) => void;
}

export const CelebrationSection: React.FC<CelebrationSectionProps> = ({
  onBookEvent,
}) => {
  const celebrationTypes: Array<{
    type: EventType;
    title: string;
    description: string;
    capacity: string;
    highlight: string;
    icon: React.ElementType;
    imageUrl: string;
  }> = [
    {
      type: 'Birthday Celebrations',
      title: 'Birthday Celebrations',
      description: 'Magical rooftop birthday setups with customized fairy lights, celebration table and personalized banquet service.',
      capacity: 'Up to 60 Guests',
      highlight: 'Cake table & garden lights setup',
      icon: PartyPopper,
      imageUrl: '/assets/aistudio/unnamed__2__bad659ee.webp',
    },
    {
      type: 'Office Dinners',
      title: 'Office Dinners & Team Outings',
      description: 'Host team achievements, corporate dinners and client gatherings in a breezy open-air executive terrace setting.',
      capacity: '10 to 80 Colleagues',
      highlight: 'Buffet & group grill packages',
      icon: Briefcase,
      imageUrl: '/assets/aistudio/unnamed__1__3084011f.webp',
    },
    {
      type: 'Anniversary Celebrations',
      title: 'Anniversary Celebrations',
      description: 'Romantic garden cabanas with candlelit dining, soothing breeze, and customized chef specials for couples & families.',
      capacity: '2 to 30 Guests',
      highlight: 'Candlelight & floral arrangements',
      icon: Heart,
      imageUrl: '/assets/aistudio/unnamed__2__bad659ee.webp',
    },
    {
      type: 'Family Get-Togethers',
      title: 'Family Get-Togethers',
      description: 'Spacious long tables, gentle kid-friendly atmosphere, and authentic biryani feasts for large joint families.',
      capacity: '15 to 70 Family Members',
      highlight: 'Multi-course family feasts',
      icon: Users,
      imageUrl: '/assets/aistudio/unnamed__3__8f7bcf74.webp',
    },
    {
      type: 'Private Parties',
      title: 'Private Garden Parties',
      description: 'Exclusive terrace corner reservations with dedicated hospitality team for intimate celebrations and milestones.',
      capacity: '20 to 50 Guests',
      highlight: 'Dedicated terrace section',
      icon: Sparkles,
      imageUrl: '/assets/aistudio/unnamed_2bcd000f.webp',
    },
    {
      type: 'Special Group Events',
      title: 'Special Group Events & Reunions',
      description: 'School/college reunions, club meets, and farewell dinners with customized music playlist and feast menus.',
      capacity: 'Up to 100 Guests',
      highlight: 'Customized menu planning',
      icon: GlassWater,
      imageUrl: '/assets/aistudio/unnamed__1__3084011f.webp',
    },
  ];

  return (
    <section id="celebrations" className="py-20 bg-white border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[#C83B3B] text-xs font-semibold uppercase tracking-wider mb-3">
            <PartyPopper className="w-3.5 h-3.5" />
            <span>Memorable Events & Parties</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-heading font-bold text-[#242424] mb-4">
            Make Every Celebration <span className="text-[#C83B3B]">Special at Aleef</span>
          </h2>
          <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
            From birthday parties to office dinners, celebrate your special moments in our beautiful garden space.
          </p>
        </motion.div>

        {/* 6 Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {celebrationTypes.map((event, idx) => {
            const Icon = event.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group bg-white rounded-3xl overflow-hidden border border-neutral-200 hover:border-[#3D8153]/50 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Event Photo */}
                <div className="relative h-52 w-full overflow-hidden bg-neutral-100">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[#245C3B] text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{event.capacity}</span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-xs font-semibold text-emerald-300">{event.highlight}</p>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-serif-heading font-bold text-[#242424] mb-2 group-hover:text-[#245C3B] transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-xs text-[#777777] leading-relaxed mb-6">
                      {event.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-neutral-500">Garden Setup Available</span>
                    <button
                      onClick={() => onBookEvent(event.type)}
                      className="px-4 py-2 rounded-xl bg-[#245C3B] hover:bg-[#1a442b] text-white text-xs font-bold transition-all shadow-xs active:scale-95 flex items-center gap-1.5"
                    >
                      <span>Book Now</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Booking Guarantee Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-14 bg-[#fbfdfa] rounded-2xl p-6 border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div>
            <h4 className="text-base font-bold text-[#245C3B]">Customized Celebration Packages</h4>
            <p className="text-xs text-neutral-600 mt-0.5">
              Have a custom guest count or need special catering menus? Contact our event manager directly on WhatsApp.
            </p>
          </div>
          <button
            onClick={() => onBookEvent('Special Group Events')}
            className="px-5 py-2.5 rounded-xl bg-[#C83B3B] hover:bg-[#ad2f2f] text-white text-xs font-bold transition-all shadow-sm shrink-0"
          >
            Enquire for Custom Event
          </button>
        </motion.div>
      </div>
    </section>
  );
};
