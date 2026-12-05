import React, { useState } from 'react';
import { EventType, CelebrationEnquiry } from '../types';
import { validateCelebrationForm, formatCelebrationWhatsAppMessage, buildWhatsAppLink } from '../utils/restaurantLogic';
import { addCelebrationEnquiry } from '../services/dataService';
import { X, Calendar, Users, Clock, MessageSquare, CheckCircle2, Send, AlertCircle } from 'lucide-react';

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultEventType?: EventType;
  restaurantPhone: string;
  restaurantName: string;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  isOpen,
  onClose,
  defaultEventType = 'Birthday Celebrations',
  restaurantPhone,
  restaurantName,
}) => {
  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    whatsappNumber: '',
    email: '',
    eventType: defaultEventType,
    eventDate: '',
    preferredTime: '7:30 PM',
    guestCount: 15,
    specialRequirements: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<CelebrationEnquiry | null>(null);

  if (!isOpen) return null;

  const eventTypes: EventType[] = [
    'Birthday Celebrations',
    'Office Dinners',
    'Anniversary Celebrations',
    'Family Get-Togethers',
    'Private Parties',
    'Special Group Events',
  ];

  const timeSlots = [
    '12:30 PM (Lunch)',
    '1:30 PM (Lunch)',
    '2:30 PM (Lunch)',
    '6:30 PM (Dinner)',
    '7:30 PM (Dinner)',
    '8:30 PM (Dinner)',
    '9:30 PM (Late Dinner)',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCelebrationForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    // Save to persistent storage
    const newEnquiry = addCelebrationEnquiry({
      customerName: formData.customerName,
      mobileNumber: formData.mobileNumber,
      whatsappNumber: formData.whatsappNumber,
      email: formData.email || undefined,
      eventType: formData.eventType,
      eventDate: formData.eventDate,
      preferredTime: formData.preferredTime,
      guestCount: Number(formData.guestCount),
      specialRequirements: formData.specialRequirements || undefined,
    });

    setSubmittedEnquiry(newEnquiry);

    // Prepare WhatsApp message & launch
    const message = formatCelebrationWhatsAppMessage(newEnquiry, restaurantName);
    const waUrl = buildWhatsAppLink(restaurantPhone, message);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleResetAndClose = () => {
    setSubmittedEnquiry(null);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-100 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedEnquiry ? (
          /* Success Submission Screen */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-[#EAF2E8] text-[#245C3B] mx-auto flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="text-2xl font-serif-heading font-bold text-[#242424] mb-2">
              Enquiry Submitted Successfully!
            </h3>

            <p className="text-sm text-neutral-600 mb-6 leading-relaxed">
              Thank you, <span className="font-semibold">{submittedEnquiry.customerName}</span>. Your celebration booking enquiry has been recorded with reference:
            </p>

            <div className="bg-[#fbfdfa] p-4 rounded-2xl border border-emerald-200 mb-6 text-left space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">Enquiry ID:</span>
                <span className="font-bold text-[#245C3B] font-mono">{submittedEnquiry.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Initial Status:</span>
                <span className="font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-xs border border-amber-200">
                  Pending Review
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Event:</span>
                <span className="font-semibold text-neutral-800">{submittedEnquiry.eventType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Date & Time:</span>
                <span className="font-semibold text-neutral-800">
                  {submittedEnquiry.eventDate} ({submittedEnquiry.preferredTime})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Guests:</span>
                <span className="font-semibold text-neutral-800">{submittedEnquiry.guestCount} People</span>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl text-left flex gap-2 text-xs text-amber-900 mb-6">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>
                <strong>Note:</strong> Table & garden availability is currently <em>Pending</em>. We have opened WhatsApp with your details. Our restaurant manager will confirm within 1-2 hours!
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  const message = formatCelebrationWhatsAppMessage(submittedEnquiry, restaurantName);
                  window.open(buildWhatsAppLink(restaurantPhone, message), '_blank', 'noopener,noreferrer');
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-[#245C3B] text-white font-semibold text-sm hover:bg-[#1a442b] transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Re-open WhatsApp Message</span>
              </button>
              <button
                onClick={handleResetAndClose}
                className="py-3 px-5 rounded-xl border border-neutral-300 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Booking Form */
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF2E8] text-[#245C3B] text-xs font-semibold uppercase mb-2">
                <span>Rooftop Garden Booking</span>
              </div>
              <h3 className="text-2xl font-serif-heading font-bold text-[#242424]">
                Plan Your Celebration at Aleef
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Fill this quick enquiry form. We will verify table setup and contact you promptly via WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Event Type */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Celebration Type *
                </label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value as EventType })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153] bg-white"
                >
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.eventType && <p className="text-xs text-red-600 mt-1">{errors.eventType}</p>}
              </div>

              {/* Name & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Karthik Rajan"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                  />
                  {errors.customerName && <p className="text-xs text-red-600 mt-1">{errors.customerName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                    <span>Number of Guests *</span>
                    <Users className="w-3.5 h-3.5 text-neutral-400" />
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="150"
                    required
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                  />
                  {errors.guestCount && <p className="text-xs text-red-600 mt-1">{errors.guestCount}</p>}
                </div>
              </div>

              {/* Mobile & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile"
                    value={formData.mobileNumber}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData({
                        ...formData,
                        mobileNumber: val,
                        // Auto copy to whatsapp if empty
                        whatsappNumber: formData.whatsappNumber ? formData.whatsappNumber : val,
                      });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                  />
                  {errors.mobileNumber && <p className="text-xs text-red-600 mt-1">{errors.mobileNumber}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit WhatsApp"
                    value={formData.whatsappNumber}
                    onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                  />
                  {errors.whatsappNumber && <p className="text-xs text-red-600 mt-1">{errors.whatsappNumber}</p>}
                </div>
              </div>

              {/* Email (optional) */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              {/* Date & Preferred Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                    <span>Event Date *</span>
                    <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153] bg-white"
                  />
                  {errors.eventDate && <p className="text-xs text-red-600 mt-1">{errors.eventDate}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                    <span>Preferred Time Slot *</span>
                    <Clock className="w-3.5 h-3.5 text-neutral-400" />
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153] bg-white"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.preferredTime && <p className="text-xs text-red-600 mt-1">{errors.preferredTime}</p>}
                </div>
              </div>

              {/* Special Requirements */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Special Requirements (Decor, Cake Table, Dietary Preferences)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Balloon decor for birthday, cake table on the rooftop terrace, non-spicy food for kids..."
                  value={formData.specialRequirements}
                  onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#245C3B] hover:bg-[#1a442b] text-white font-bold text-sm transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Booking Enquiry (Opens WhatsApp)</span>
                </button>
                <p className="text-[11px] text-neutral-400 text-center mt-2">
                  Initial enquiry status will be recorded as <strong>Pending</strong>. No instant confirmation.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
