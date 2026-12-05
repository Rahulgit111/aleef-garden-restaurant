import React from 'react';
import { Calendar, Trees, Users, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { RestaurantSettings } from '../types';

interface AboutSectionProps {
  settings: RestaurantSettings;
  onExploreMenu: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  settings,
  onExploreMenu,
}) => {
  const highlights = [
    {
      icon: Calendar,
      title: 'Established in 2020',
      description: 'Serving authentic culinary flavours with hospitality excellence since 2020.',
    },
    {
      icon: Sparkles,
      title: "Cuddalore's 1st Rooftop Garden Restaurant",
      description: "Pioneering the open-sky botanical dining experience in Cuddalore district.",
    },
    {
      icon: Trees,
      title: 'Enchanting Garden Dining Experience',
      description: 'Dine surrounded by real tropical plants, soothing fresh breeze, and fairy lights.',
    },
    {
      icon: Users,
      title: '100% Family-Friendly Atmosphere',
      description: 'Spacious seating curated for multi-generational families, kids, and elders.',
    },
    {
      icon: HeartHandshake,
      title: 'Celebration-Friendly Space',
      description: 'Tailored event areas for birthdays, anniversaries, team dinners, and parties.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#fbfdfa] border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="/assets/aistudio/unnamed__2__bad659ee.webp"
                alt="Aleef Garden Restaurant Rooftop Dining and Aleef Cafe"
                className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest font-semibold text-emerald-300">
                  Panruti, Tamil Nadu
                </span>
                <p className="font-serif-heading text-xl font-bold mt-1">
                  Nature meets culinary artistry under the open sky
                </p>
              </div>
            </div>

            {/* Floating Established Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35, type: 'spring', stiffness: 200 }}
              className="absolute -bottom-6 -right-4 sm:right-6 bg-white rounded-xl shadow-xl p-4 border border-emerald-100 flex items-center gap-3"
            >
              <div className="w-12 h-12 rounded-lg bg-[#EAF2E8] flex items-center justify-center text-[#245C3B] font-serif-heading font-black text-xl">
                2020
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider">Established</p>
                <p className="text-sm font-bold text-[#245C3B]">Over 5 Years of Joy</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Story & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2E8] text-[#245C3B] text-xs font-semibold mb-3">
              <Trees className="w-3.5 h-3.5" />
              <span>Our Story & Hospitality Philosophy</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-serif-heading font-bold text-[#242424] leading-snug mb-5">
              More Than a Restaurant, <br />
              <span className="text-[#245C3B]">It&apos;s an Experience.</span>
            </h2>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-8">
              {settings.aboutStory}
            </p>

            {/* 5 Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + idx * 0.08, ease: 'easeOut' }}
                  className="p-3.5 rounded-xl bg-white border border-neutral-200/80 hover:border-[#3D8153]/40 shadow-xs hover:shadow-md transition-all duration-200 flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg bg-[#EAF2E8] text-[#245C3B] shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#242424] mb-1">{item.title}</h3>
                    <p className="text-xs text-[#777777] leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onExploreMenu}
                className="px-6 py-3 rounded-xl bg-[#245C3B] text-white hover:bg-[#1b462c] text-sm font-semibold transition-all shadow-md active:scale-95"
              >
                View Our Complete Menu
              </button>
              <div className="flex items-center gap-2 text-xs text-neutral-600 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#3D8153]" />
                <span>100% Halal Certified Meats & Fresh Ingredients</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
