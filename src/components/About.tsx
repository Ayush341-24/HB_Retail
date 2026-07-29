import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Sparkles, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { HERITAGE_PILLARS, STORE_INFO } from '../data/storeData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#FCFAF7] relative overflow-hidden scroll-mt-20">
      {/* Background Subtle Watermark Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E5D5C0]/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D6C5B0]/20 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8C7851] block mb-2">
            Our Story & Heritage
          </span>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-bold text-[#2D2926]">
            A Legacy of Pure Threads & Unmatched Grace
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#8C7851] to-transparent mx-auto mt-4" />
        </div>

        {/* Story Grid - Left Imagery, Right Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden shadow-sm border border-[#8C7851]/20 group">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200"
                alt="Hanuman Prasad Bihari Lal Retail Boutique Heritage"
                className="w-full h-[380px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#E5D5C0] block">
                  Heritage Storefront
                </span>
                <p className="font-serif-royal text-2xl font-bold mt-1">
                  Serving Cherished Families Since {STORE_INFO.sinceYear}
                </p>
              </div>
            </div>

            {/* Overlapping Small Heritage Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="hidden sm:block absolute -bottom-6 -right-6 bg-[#FCFAF7] p-6 border border-[#8C7851]/40 shadow-lg max-w-xs"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-full bg-[#F2EDE7] text-[#8C7851]">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold font-serif-royal text-[#2D2926]">55+ Years</div>
                  <div className="text-xs text-stone-600 font-medium">Trusted Retail Legacy</div>
                </div>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Direct partnerships with weaver societies in Varanasi, Kanchipuram & Chanderi.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Key Narrative Blocks */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="font-serif-royal text-2xl sm:text-3xl font-bold text-[#8C7851]">
                Preserving Indian Textile Artistry with Contemporary Elegance
              </h3>
              <p className="text-stone-700 leading-relaxed text-sm sm:text-base font-light">
                At <strong className="text-[#2D2926] font-semibold">Hanuman Prasad Bihari Lal</strong>, clothing is not merely attire—it is a sacred heirloom passed from mother to daughter, father to son. Founded over five decades ago, our boutique has earned a reputation for housing India's finest handwoven sarees and traditional celebratory garments.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-[#F2EDE7]/60 border border-stone-200/80 hover:border-[#8C7851]/60 transition-colors">
                <div className="flex items-center gap-2 mb-2 text-[#2D2926] font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#8C7851]" />
                  <span>Heritage & Tradition</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  Authentic weavers' weaves maintaining timeless motifs, real zari borders, and legacy dye recipes.
                </p>
              </div>

              <div className="p-4 bg-[#F2EDE7]/60 border border-stone-200/80 hover:border-[#8C7851]/60 transition-colors">
                <div className="flex items-center gap-2 mb-2 text-[#2D2926] font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#8C7851]" />
                  <span>Quality Craftsmanship</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  Every saree and sherwani undergoes strict quality evaluation for thread purity, weave density & finish.
                </p>
              </div>

              <div className="p-4 bg-[#F2EDE7]/60 border border-stone-200/80 hover:border-[#8C7851]/60 transition-colors">
                <div className="flex items-center gap-2 mb-2 text-[#2D2926] font-semibold text-sm">
                  <HeartHandshake className="w-4 h-4 text-[#8C7851]" />
                  <span>Customer-First Approach</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  Warm, personalized in-store drapes, custom stitching options, and dedicated bridal assistance.
                </p>
              </div>

              <div className="p-4 bg-[#F2EDE7]/60 border border-stone-200/80 hover:border-[#8C7851]/60 transition-colors">
                <div className="flex items-center gap-2 mb-2 text-[#2D2926] font-semibold text-sm">
                  <Sparkles className="w-4 h-4 text-[#8C7851]" />
                  <span>Ethical Sourcing</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  Supporting artisan families directly with fair wages, safeguarding rare traditional loom techniques.
                </p>
              </div>
            </div>

            {/* In-store experience callout */}
            <div className="p-4 bg-[#F2EDE7] border border-[#8C7851]/30 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7851] block">
                  Planning a Bridal or Festive Visit?
                </span>
                <p className="text-xs text-stone-700 mt-0.5 font-light">
                  Walk in or contact our store to reserve a private saree draping consultation.
                </p>
              </div>
              <a
                href="#contact"
                className="px-4 py-2 text-xs font-bold uppercase tracking-widest bg-[#2D2926] text-white hover:bg-[#8C7851] whitespace-nowrap transition-colors"
              >
                Find Store
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
