import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowDown, ShoppingBag, MapPin, Award } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const Hero: React.FC = () => {
  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#FCFAF7] scroll-mt-20">
      {/* Background Image with Light Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1920"
          alt="Traditional Indian Silk Saree Background"
          className="w-full h-full object-cover object-center opacity-15 filter contrast-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FCFAF7]/90 via-[#FCFAF7]/70 to-[#FCFAF7]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        {/* Subtle Heritage Crest / Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2EDE7] border border-[#8C7851]/40 shadow-xs mb-6 text-xs sm:text-sm text-[#2D2926] font-medium"
        >
          <Award className="w-4 h-4 text-[#8C7851]" />
          <span>Established {STORE_INFO.sinceYear} • Certified Pure Handloom Destination</span>
        </motion.div>

        {/* Store Title with Directional Floating Text */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="max-w-5xl mx-auto my-2 py-4 sm:py-8"
        >
          <h1 className="font-serif-royal text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#2D2926] leading-[1.25]">
            <span className="inline-block">
              {/* Hanuman -> Left-Right Float */}
              <motion.span
                animate={{
                  x: [-8, 8, -8],
                }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="inline-block mr-2 sm:mr-4"
              >
                Hanuman
              </motion.span>
              {/* Prasad -> Left-Right Float */}
              <motion.span
                animate={{
                  x: [-8, 8, -8],
                }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.25,
                }}
                className="inline-block"
              >
                Prasad
              </motion.span>
            </span>
            <br className="hidden sm:inline" />{" "}
            <span className="text-[#8C7851] italic relative inline-block mt-2 sm:mt-0">
              {/* Bihari -> Right-Left Float */}
              <motion.span
                animate={{
                  x: [8, -8, 8],
                }}
                transition={{
                  duration: 5.0,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.4,
                }}
                className="inline-block mr-2 sm:mr-4"
              >
                Bihari
              </motion.span>
              {/* Lal -> Right-Left Float */}
              <motion.span
                animate={{
                  x: [8, -8, 8],
                }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6,
                }}
                className="inline-block"
              >
                Lal
              </motion.span>
              <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#8C7851] to-transparent" />
            </span>
          </h1>
        </motion.div>

        {/* Short, Elegant Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-stone-600 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Where timeless Indian tradition meets refined luxury. Draping generations of families in pure Banarasi silks, Kanjeevarams, and hand-embroidered bridal couture.
        </motion.p>

        {/* Two Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {/* CTA 1: Explore Collections */}
          <button
            onClick={() => handleScrollTo('collections')}
            className="w-full sm:w-auto px-8 py-4 rounded-none text-xs font-bold tracking-widest uppercase text-white bg-[#2D2926] hover:bg-[#8C7851] shadow-md transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#E5D5C0] group-hover:scale-110 transition-transform" />
            <span>Explore Collections</span>
          </button>

          {/* CTA 2: Contact Us */}
          <button
            onClick={() => handleScrollTo('contact')}
            className="w-full sm:w-auto px-8 py-4 rounded-none text-xs font-bold tracking-widest uppercase text-[#2D2926] bg-white hover:bg-[#F2EDE7] border border-stone-300 hover:border-[#8C7851] shadow-xs transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#8C7851]" />
            <span>Contact Us</span>
          </button>
        </motion.div>

        {/* Quick Highlights Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-[#8C7851]/20 text-stone-600 text-xs sm:text-sm font-medium"
        >
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8C7851]" />
            <span>100% Pure Silk Mark</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8C7851]" />
            <span>Bridal Specialists</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8C7851]" />
            <span>Master Weaver Handlooms</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8C7851]" />
            <span>Personalized Fitting</span>
          </div>
        </motion.div>

        {/* Scroll Down Indicator */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => handleScrollTo('about')}
            className="p-2.5 rounded-full text-stone-400 hover:text-[#8C7851] hover:bg-[#F2EDE7] transition-colors cursor-pointer animate-bounce"
            aria-label="Scroll down to About section"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
