import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, ArrowRight, Layers, Tag } from 'lucide-react';
import { CATEGORIES, FEATURED_ITEMS } from '../data/storeData';
import { CollectionItem } from '../types';
import { QuickViewModal } from './QuickViewModal';

export const Collections: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItemModal, setActiveItemModal] = useState<CollectionItem | null>(null);

  const categoriesFilter = ['All', 'Sarees', 'Ethnic Wear', "Men's Wear", "Women's Wear"];

  const filteredItems = selectedCategory === 'All'
    ? FEATURED_ITEMS
    : FEATURED_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="collections" className="py-20 md:py-28 bg-[#FCFAF7] relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8C7851] block mb-2">
            Curated Showroom Display
          </span>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-bold text-[#2D2926]">
            Our Signature Collections
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base font-light">
            Explore handcrafted drapes, celebration lehengas, and regal groom wear curated for life's grandest moments.
          </p>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#8C7851] to-transparent mx-auto mt-4" />
        </div>

        {/* 4 Primary Category Display Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedCategory(cat.id)}
              className={`group relative overflow-hidden cursor-pointer transition-all duration-300 border ${
                selectedCategory === cat.id
                  ? 'border-[#8C7851] ring-2 ring-[#8C7851]/20 shadow-md scale-[1.01]'
                  : 'border-stone-200 hover:border-[#8C7851]/60 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-stone-100">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/85 via-[#2D2926]/30 to-transparent" />

                {/* Top Badge */}
                <span className="absolute top-4 left-4 bg-[#2D2926] text-[#E5D5C0] text-[10px] font-semibold px-3 py-1 uppercase tracking-widest">
                  {cat.itemCount}
                </span>

                {/* Card Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-1.5">
                  <span className="text-xs text-[#E5D5C0] font-medium tracking-widest uppercase block">
                    {cat.tagline}
                  </span>
                  <h3 className="font-serif-royal text-2xl font-bold group-hover:text-[#E5D5C0] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-stone-200 line-clamp-2 leading-relaxed font-light opacity-90">
                    {cat.description}
                  </p>

                  <div className="pt-3 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#E5D5C0] group-hover:translate-x-1 transition-transform">
                    <span>Explore Category</span>
                    <ArrowRight className="w-4 h-4 text-[#8C7851]" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-10">
          <span className="text-xs text-stone-500 font-semibold uppercase tracking-wider mr-2 hidden sm:inline">
            Filter View:
          </span>
          {categoriesFilter.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#2D2926] text-white shadow-xs'
                  : 'bg-white text-[#2D2926] hover:bg-[#F2EDE7] border border-stone-200 hover:border-[#8C7851]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Detailed Collection Items Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white overflow-hidden border border-stone-200/80 hover:border-[#8C7851]/60 shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Hover Overlay */}
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => setActiveItemModal(item)}
                        className="px-5 py-2.5 bg-white text-[#2D2926] text-xs font-bold uppercase tracking-widest shadow-md flex items-center gap-2 hover:bg-[#F2EDE7] transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4 text-[#8C7851]" />
                        <span>Quick Showcase</span>
                      </button>
                    </div>

                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-[#2D2926] text-[#E5D5C0] text-[10px] font-semibold px-2.5 py-1 uppercase tracking-widest">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Text Details */}
                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#8C7851] block mb-1">
                      {item.category} • {item.fabric}
                    </span>
                    <h4 className="font-serif-royal text-xl font-bold text-[#2D2926] group-hover:text-[#8C7851] transition-colors leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs text-stone-600 line-clamp-2 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-6 pb-6 pt-2 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-[11px] text-stone-500 font-medium italic">
                    {item.weave}
                  </span>
                  <button
                    onClick={() => setActiveItemModal(item)}
                    className="text-xs font-bold uppercase tracking-wider text-[#8C7851] hover:text-[#2D2926] flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Banner for Custom Consultation */}
        <div className="mt-16 bg-[#F2EDE7] p-8 border border-[#8C7851]/30 text-center max-w-4xl mx-auto shadow-xs">
          <Sparkles className="w-6 h-6 text-[#8C7851] mx-auto mb-2" />
          <h3 className="font-serif-royal text-2xl font-bold text-[#2D2926]">
            Looking for Custom Bridal or Trousseau Customization?
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-xl mx-auto font-light">
            Visit our retail showroom for personalized shade matching, custom blouse stitching, and private family trousseau viewing rooms.
          </p>
          <a
            href="#contact"
            className="inline-block mt-5 px-6 py-3 text-xs font-bold uppercase tracking-widest bg-[#2D2926] text-white hover:bg-[#8C7851] shadow-xs transition-colors"
          >
            Visit Store or Call Us
          </a>
        </div>
      </div>

      {/* Item Quick View Modal */}
      <QuickViewModal item={activeItemModal} onClose={() => setActiveItemModal(null)} />
    </section>
  );
};
