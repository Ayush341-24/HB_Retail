import React from 'react';
import { ArrowUp, Instagram, Facebook, Youtube, Heart, MapPin, Phone, Mail, Sparkles } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D2926] text-stone-300 pt-16 pb-12 border-t border-[#8C7851]/40 relative overflow-hidden">
      {/* Decorative Natural Accent Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#8C7851] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          {/* Col 1: Store Brand & Story */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#home" className="inline-block">
              <span className="font-serif-royal text-2xl sm:text-3xl font-bold tracking-tight text-white block">
                Hanuman Prasad Bihari Lal
              </span>
              <span className="text-[10px] sm:text-xs text-[#E5D5C0] uppercase tracking-[0.25em] font-medium block mt-0.5">
                Traditional Clothing Retail Boutique
              </span>
            </a>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-md font-light">
              A trusted heritage name in Indian traditional textiles since {STORE_INFO.sinceYear}. Celebrating pure Banarasi sarees, Kanjeevarams, bridal lehengas, and groom's sherwanis.
            </p>

            {/* Social Media Icon Placeholders */}
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-3">
                Follow Store Updates
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href={STORE_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-stone-800 text-stone-300 hover:text-[#E5D5C0] hover:bg-stone-700 transition-colors"
                  aria-label="Instagram placeholder"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={STORE_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-stone-800 text-stone-300 hover:text-[#E5D5C0] hover:bg-stone-700 transition-colors"
                  aria-label="Facebook placeholder"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={STORE_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-stone-800 text-stone-300 hover:text-[#E5D5C0] hover:bg-stone-700 transition-colors"
                  aria-label="YouTube placeholder"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-royal text-lg font-bold text-white tracking-wide">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400 font-light">
              <li>
                <a href="#home" className="hover:text-[#E5D5C0] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E5D5C0] transition-colors">
                  About Our Heritage
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#E5D5C0] transition-colors">
                  Royal Collections
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E5D5C0] transition-colors">
                  Contact & Store Hours
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info Summary */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif-royal text-lg font-bold text-white tracking-wide">
              Contact Placeholders
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C7851] shrink-0 mt-0.5" />
                <span>{STORE_INFO.address.line1}, {STORE_INFO.address.city} ({STORE_INFO.address.pincode})</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C7851] shrink-0" />
                <span>{STORE_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C7851] shrink-0" />
                <span>{STORE_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-light">
          <p>
            © {new Date().getFullYear()} <strong className="text-stone-300 font-medium">Hanuman Prasad Bihari Lal</strong>. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#8C7851]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
