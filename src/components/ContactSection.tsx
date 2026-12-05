import React from 'react';
import { RestaurantSettings } from '../types';
import { Phone, MessageCircle, Navigation, MapPin, Clock, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { buildWhatsAppLink } from '../utils/restaurantLogic';

interface ContactSectionProps {
  settings: RestaurantSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings }) => {
  const directWhatsAppUrl = buildWhatsAppLink(
    settings.whatsapp,
    `Hello ${settings.name}, I would like to inquire about table booking / food order.`
  );

  return (
    <section id="contact" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2E8] text-[#245C3B] text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us in Panruti</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-heading font-bold text-[#242424] mb-4">
            Contact & Location
          </h2>
          <p className="text-sm sm:text-base text-[#777777]">
            We look forward to welcoming you and your family for an extraordinary rooftop garden dining experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Cards & Quick Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Primary Address Card */}
            <div className="p-6 rounded-2xl bg-[#fbfdfa] border border-neutral-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2E8] text-[#245C3B] flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#242424]">Restaurant Address</h3>
                  <p className="text-sm font-semibold text-neutral-800 mt-1">
                    {settings.name}
                  </p>
                  <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">
                    {settings.address}
                  </p>
                  <p className="text-xs text-[#777777]">{settings.landmark}</p>
                  <p className="text-xs font-semibold text-[#245C3B] mt-1">{settings.cityStatePin}</p>
                </div>
              </div>
            </div>

            {/* Timings & Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#fbfdfa] border border-neutral-200">
                <div className="flex items-center gap-2.5 text-[#245C3B] mb-2">
                  <Clock className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Opening Hours</h4>
                </div>
                <p className="text-xs font-bold text-neutral-800">{settings.openingHours}</p>
                <p className="text-[11px] text-neutral-500 mt-1">Open all 7 days for lunch & dinner</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#fbfdfa] border border-neutral-200">
                <div className="flex items-center gap-2.5 text-[#245C3B] mb-2">
                  <Mail className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Email Us</h4>
                </div>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-xs font-bold text-neutral-800 hover:text-[#245C3B] break-all"
                >
                  {settings.email}
                </a>
                <p className="text-[11px] text-neutral-500 mt-1">For corporate banquet bookings</p>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="space-y-3 pt-2">
              <a
                href={`tel:${settings.phone}`}
                className="w-full py-3.5 px-6 rounded-xl bg-[#245C3B] hover:bg-[#1a442b] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-3 active:scale-98"
              >
                <Phone className="w-4 h-4" />
                <span>Call Restaurant: {settings.phone}</span>
              </a>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#1fb355] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-3 active:scale-98"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp: {settings.whatsapp}</span>
              </a>

              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-neutral-50 text-[#245C3B] border border-neutral-300 font-bold text-sm transition-all shadow-xs flex items-center justify-center gap-3"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Google Maps Directions</span>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Map & Landmark Guide */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl overflow-hidden border border-neutral-200 shadow-xl bg-neutral-100 flex flex-col h-full">
              {/* Map Embed or Visual Card */}
              <div className="relative h-[320px] sm:h-[380px] w-full bg-neutral-200">
                <iframe
                  title="Aleef Garden Restaurant Location in Panruti"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15629.839077977464!2d79.5441589!3d11.7679803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54a7f05b9f76a5%3A0xc39f997cb6ffc4a!2sPanruti%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* Floating location pin card overlay */}
                <div className="absolute top-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-neutral-200 max-w-sm">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#245C3B]">
                    <MapPin className="w-4 h-4 text-[#C83B3B]" />
                    <span>{settings.name}</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 mt-1">
                    {settings.address}, {settings.landmark}, Panruti. Ample two-wheeler & four-wheeler parking available.
                  </p>
                </div>
              </div>

              {/* Landmark notes */}
              <div className="p-4 bg-white border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-600 gap-2">
                <span>Nearby Landmark: {settings.landmark}</span>
                <span className="font-semibold text-[#245C3B]">Parking Available on Premises</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
