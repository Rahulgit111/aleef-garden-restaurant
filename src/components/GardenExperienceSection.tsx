import React from 'react';
import { Trees, Sun, Sparkles, Coffee, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import { RestaurantSettings } from '../types';

interface GardenExperienceSectionProps {
  settings: RestaurantSettings;
  onOpenGallery: () => void;
}

export const GardenExperienceSection: React.FC<GardenExperienceSectionProps> = ({
  settings,
  onOpenGallery,
}) => {
  const gardenFeatures = [
    {
      title: 'Open-Air Rooftop Breeze',
      description: 'Dine under the starry sky surrounded by naturally cooling tropical plant foliage.',
      icon: Trees,
    },
    {
      title: 'Enchanting Fairy Lights',
      description: 'Warm evening bistro lighting that creates an intimate, fairy-tale dining atmosphere.',
      icon: Sparkles,
    },
    {
      title: 'Lush Botanical Seating',
      description: 'Every table is framed by live palms, potted greenery, and private garden corners.',
      icon: Sun,
    },
    {
      title: 'Family & Group Pavilions',
      description: 'Dedicated spacious zones for peaceful family dinners, reunions, and celebrations.',
      icon: Coffee,
    },
  ];

  return (
    <section id="garden" className="py-20 bg-[#EAF2E8]/40 border-b border-emerald-100/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2E8] text-[#245C3B] text-xs font-semibold uppercase tracking-wider mb-3">
            <Trees className="w-3.5 h-3.5" />
            <span>Panruti&apos;s First Rooftop Haven</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-heading font-bold text-[#242424] mb-4">
            Experience the Beauty of <span className="text-[#245C3B]">Garden Dining</span>
          </h2>
          <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
            Escape the busy street into a refreshing green sanctuary. Aleef Garden Restaurant pairs authentic culinary artistry with the tranquil breeze of our open-air rooftop garden.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {gardenFeatures.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EAF2E8] text-[#245C3B] flex items-center justify-center mb-4">
                <feat.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#242424] mb-2">{feat.title}</h3>
              <p className="text-xs text-[#777777] leading-relaxed">{feat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual Dual Showcase Banner */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch mb-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 rounded-3xl overflow-hidden shadow-xl relative min-h-[340px] group border-2 border-white"
          >
            <img
              src="/assets/aistudio/unnamed__2__bad659ee.webp"
              alt="Aleef Garden dining rooftop terrace at dusk with Aleef Cafe"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Atmospheric Evening Dining
              </span>
              <p className="font-serif-heading text-xl sm:text-2xl font-bold mt-1">
                Warm lights, cool breeze, unforgettable family dinners
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 rounded-3xl overflow-hidden shadow-xl relative min-h-[340px] group border-2 border-white"
          >
            <img
              src="/assets/aistudio/unnamed__3__8f7bcf74.webp"
              alt="Aleef Garden Restaurant daytime facade and original signboard"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Iconic Destination
              </span>
              <p className="font-serif-heading text-xl sm:text-2xl font-bold mt-1">
                Located conveniently on Link Road, Panruti
              </p>
            </div>
          </motion.div>
        </div>

        {/* Call to action strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <a
            href={settings.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#245C3B] hover:bg-[#1a442b] text-white font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Navigation className="w-4 h-4" />
            <span>Visit Our Restaurant (Get Directions)</span>
          </a>

          <button
            onClick={onOpenGallery}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-neutral-50 text-[#245C3B] border border-emerald-300 font-semibold text-sm transition-all shadow-xs flex items-center justify-center gap-2"
          >
            <span>Browse Full Photo Gallery</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
