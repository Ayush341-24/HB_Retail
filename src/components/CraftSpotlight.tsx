import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Scissors, ShieldCheck, Heart } from 'lucide-react';

export const CraftSpotlight: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FCFAF7] relative overflow-hidden border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8C7851] block">
              The Artisan's Loom
            </span>
            <h2 className="font-serif-royal text-3xl sm:text-5xl font-bold text-[#2D2926] leading-tight">
              Where Pure Gold Zari & Organic Silk Threads Weave History
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base font-light">
              Behind every saree at <strong className="text-[#2D2926] font-semibold">Hanuman Prasad Bihari Lal</strong> lie hundreds of hours of patient handloom labor. From selecting raw mulberry silk yarns to hand-punching Jacquard cards for complex floral jaals, we ensure that every drape holds authenticity and enduring value.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-[#F2EDE7] border border-[#8C7851]/30">
                <Scissors className="w-5 h-5 text-[#8C7851] mb-2" />
                <h4 className="font-serif-royal text-lg font-bold text-[#2D2926]">Custom Fitting</h4>
                <p className="text-xs text-stone-600 mt-1 font-light">
                  In-house master tailors for perfect blouse padding & fall-pico edging.
                </p>
              </div>

              <div className="p-4 bg-[#F2EDE7] border border-[#8C7851]/30">
                <ShieldCheck className="w-5 h-5 text-[#8C7851] mb-2" />
                <h4 className="font-serif-royal text-lg font-bold text-[#2D2926]">Silk Mark Guarantee</h4>
                <p className="text-xs text-stone-600 mt-1 font-light">
                  Government-backed certification verifying 100% genuine natural silk.
                </p>
              </div>

              <div className="p-4 bg-[#F2EDE7] border border-[#8C7851]/30">
                <Heart className="w-5 h-5 text-[#8C7851] mb-2" />
                <h4 className="font-serif-royal text-lg font-bold text-[#2D2926]">Trousseau Styling</h4>
                <p className="text-xs text-stone-600 mt-1 font-light">
                  Specialized family bridal consulting for matching wedding ensembles.
                </p>
              </div>
            </div>
          </div>

          {/* Right Image Feature */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden shadow-sm border border-[#8C7851]/30 p-2 bg-[#F2EDE7]">
              <img
                src="https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?auto=format&fit=crop&q=80&w=800"
                alt="Indian Handloom Weaver Craftsmanship"
                className="w-full h-80 sm:h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-6 bottom-6 p-4 bg-white/95 border border-stone-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-[#8C7851] shrink-0" />
                  <div>
                    <p className="font-serif-royal font-bold text-[#2D2926] text-base">
                      Preserving Master Handloom Weavers
                    </p>
                    <p className="text-xs text-stone-600 font-light">
                      Supporting 400+ weaver artisan families across India.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
