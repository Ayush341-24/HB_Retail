import React, { useEffect } from 'react';
import { X, Check, Phone, MessageCircle } from 'lucide-react';
import { CollectionItem } from '../types';
import { STORE_INFO } from '../data/storeData';

interface QuickViewModalProps {
  item: CollectionItem | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello Hanuman Prasad Bihari Lal Store, I am interested in inquiring about the "${item.title}" (${item.category}). Could you please share available colors and store availability?`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FCFAF7] shadow-2xl overflow-hidden border border-[#8C7851]/40 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white text-stone-700 hover:text-black shadow-md transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Side */}
          <div className="relative h-72 md:h-full min-h-[320px] bg-stone-100">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {item.badge && (
              <span className="absolute top-4 left-4 bg-[#2D2926] text-[#E5D5C0] text-xs font-semibold px-3 py-1 uppercase tracking-widest shadow-sm">
                {item.badge}
              </span>
            )}
          </div>

          {/* Details Side */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#8C7851] block mb-1">
                {item.category}
              </span>
              <h3 className="font-serif-royal text-2xl font-bold text-[#2D2926] leading-tight">
                {item.title}
              </h3>

              <div className="mt-4 space-y-2 text-xs sm:text-sm text-stone-700 border-y border-stone-200 py-3">
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Fabric Pureness:</span>
                  <span className="font-semibold text-[#2D2926]">{item.fabric}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500 font-medium">Weave Technique:</span>
                  <span className="font-semibold text-[#2D2926]">{item.weave}</span>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                {item.description}
              </p>

              {/* Highlights */}
              <div className="mt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2D2926] block mb-2">
                  Craft Highlights:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-600 font-light">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#8C7851] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 border-t border-stone-200 space-y-2">
              <a
                href={`https://wa.me/${STORE_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 text-xs font-bold uppercase tracking-widest bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Inquire on WhatsApp</span>
              </a>

              <a
                href={`tel:${STORE_INFO.phone}`}
                className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-widest bg-[#F2EDE7] hover:bg-[#E5D5C0] text-[#2D2926] border border-[#8C7851]/30 flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#8C7851]" />
                <span>Call Store Representative</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
