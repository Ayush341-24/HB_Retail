import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageCircle, Mail, Clock, Send, CheckCircle, Sparkles, Navigation } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const Contact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: 'Bridal Saree',
    visitDate: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', phone: '', interest: 'Bridal Saree', visitDate: '', message: '' });
    }, 4000);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Hanuman Prasad Bihari Lal! I would like to inquire about store visit hours and current bridal saree collections.`
  );

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FCFAF7] relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8C7851] block mb-2">
            Visit Our Showroom
          </span>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-bold text-[#2D2926]">
            Connect & Visit Store
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base font-light">
            We look forward to welcoming you to our traditional clothing retail store.
          </p>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#8C7851] to-transparent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Store Details Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-6">
              <h3 className="font-serif-royal text-2xl font-bold text-[#8C7851] border-b border-stone-100 pb-4">
                Store Information
              </h3>

              {/* Address Placeholder */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F2EDE7] text-[#8C7851] shrink-0 border border-[#8C7851]/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block mb-0.5">
                    Store Address
                  </span>
                  <p className="text-sm font-semibold text-[#2D2926]">
                    {STORE_INFO.address.line1}
                  </p>
                  <p className="text-xs text-stone-600 mt-0.5 font-light">
                    {STORE_INFO.address.line2}, {STORE_INFO.address.city}
                  </p>
                  <p className="text-xs text-[#8C7851] font-medium mt-1">
                    Landmark: {STORE_INFO.address.landmark} • Pin: {STORE_INFO.address.pincode}
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp Placeholders */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F2EDE7] text-[#8C7851] shrink-0 border border-[#8C7851]/30">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block mb-0.5">
                    Phone & WhatsApp Inquiries
                  </span>
                  <a href={`tel:${STORE_INFO.phone}`} className="text-sm font-semibold text-[#2D2926] hover:text-[#8C7851] transition-colors block">
                    Phone: {STORE_INFO.phone}
                  </a>
                  <a
                    href={`https://wa.me/${STORE_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#25D366] font-semibold hover:underline mt-0.5 inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-[#25D366]" />
                    <span>WhatsApp: {STORE_INFO.whatsapp}</span>
                  </a>
                </div>
              </div>

              {/* Email Placeholder */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F2EDE7] text-[#8C7851] shrink-0 border border-[#8C7851]/30">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block mb-0.5">
                    Email Address
                  </span>
                  <a href={`mailto:${STORE_INFO.email}`} className="text-sm font-semibold text-[#2D2926] hover:text-[#8C7851] transition-colors">
                    {STORE_INFO.email}
                  </a>
                </div>
              </div>

              {/* Business Hours Placeholder */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F2EDE7] text-[#8C7851] shrink-0 border border-[#8C7851]/30">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block mb-0.5">
                    Store Business Hours
                  </span>
                  <p className="text-xs text-stone-800 font-medium">
                    {STORE_INFO.businessHours.weekdays}
                  </p>
                  <p className="text-xs text-stone-500 mt-1 font-light">
                    {STORE_INFO.businessHours.sunday}
                  </p>
                </div>
              </div>

              {/* Quick WhatsApp Direct CTA */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${STORE_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-xs font-bold uppercase tracking-widest bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Instant WhatsApp Direct Chat</span>
                </a>
              </div>
            </div>

            {/* Note callout */}
            <p className="text-[11px] text-stone-500 italic text-center font-light">
              * Note: Phone numbers and address shown above are structured placeholders ready for store customization.
            </p>
          </div>

          {/* Right Column: Interactive Consultation & Appointment Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 border border-stone-200/80 shadow-xs relative">
              <div className="flex items-center justify-between border-b border-stone-100 pb-4 mb-6">
                <div>
                  <h3 className="font-serif-royal text-2xl font-bold text-[#2D2926]">
                    Request a Store Visit Consultation
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5 font-light">
                    Reserve dedicated time with our saree drapers or bridal stylists.
                  </p>
                </div>
                <Sparkles className="w-6 h-6 text-[#8C7851]" />
              </div>

              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 text-center bg-[#F2EDE7] border border-[#8C7851]/40 my-6 space-y-3"
                >
                  <CheckCircle className="w-12 h-12 text-[#25D366] mx-auto" />
                  <h4 className="font-serif-royal text-2xl font-bold text-[#2D2926]">
                    Visit Consultation Received
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto font-light">
                    Thank you! Our retail representative will call you at <strong className="text-[#2D2926] font-semibold">{formData.phone || 'your phone number'}</strong> to confirm your store appointment.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ananya Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-[#8C7851] focus:ring-1 focus:ring-[#8C7851] bg-[#FCFAF7]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                        Contact Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-[#8C7851] focus:ring-1 focus:ring-[#8C7851] bg-[#FCFAF7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                        Category of Interest
                      </label>
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full px-4 py-2.5 border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-[#8C7851] focus:ring-1 focus:ring-[#8C7851] bg-[#FCFAF7] text-stone-800"
                      >
                        <option value="Bridal Saree">Bridal Sarees (Banarasi / Kanjeevaram)</option>
                        <option value="Bridal Lehenga">Bridal & Festal Lehengas</option>
                        <option value="Groom Sherwani">Groom Sherwanis & Men's Wear</option>
                        <option value="Casual Silk Wear">Lightweight Silk & Organza Sarees</option>
                        <option value="General Visit">General Showroom Browsing</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                        Preferred Visit Date
                      </label>
                      <input
                        type="date"
                        value={formData.visitDate}
                        onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                        className="w-full px-4 py-2.5 border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-[#8C7851] focus:ring-1 focus:ring-[#8C7851] bg-[#FCFAF7] text-stone-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Additional Notes or Specific Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Looking for maroon Banarasi silk with gold zari border for wedding ceremony..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 border border-stone-300 text-xs sm:text-sm focus:outline-none focus:border-[#8C7851] focus:ring-1 focus:ring-[#8C7851] bg-[#FCFAF7] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-xs font-bold uppercase tracking-widest bg-[#2D2926] hover:bg-[#8C7851] text-white shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#E5D5C0]" />
                    <span>Submit Visit Request</span>
                  </button>
                </form>
              )}

              {/* Map Placeholder Card */}
              <div className="mt-8 p-4 bg-[#F2EDE7] border border-stone-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Navigation className="w-5 h-5 text-[#8C7851]" />
                  <div>
                    <p className="text-xs font-semibold text-[#2D2926]">Store Directions Placeholder</p>
                    <p className="text-[11px] text-stone-500 font-light">Located in the central heritage textile quarter</p>
                  </div>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    `${STORE_INFO.name} ${STORE_INFO.address.line1} ${STORE_INFO.address.city}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-white border border-stone-300 text-[11px] font-bold uppercase tracking-wider text-[#2D2926] hover:text-[#8C7851] transition-colors"
                >
                  Open Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
