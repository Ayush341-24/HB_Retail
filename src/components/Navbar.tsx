import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Sparkles } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection based on scroll position
      const sections = ['home', 'about', 'collections', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Banner Notice - Heritage Boutique */}
      <div className="bg-[#2D2926] text-[#FCFAF7] text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#8C7851] animate-pulse" />
        <span>Welcome to Hanuman Prasad Bihari Lal • Heritage Handloom & Bridal Destination Since {STORE_INFO.sinceYear}</span>
        <Sparkles className="w-3.5 h-3.5 text-[#8C7851] animate-pulse hidden sm:inline" />
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FCFAF7]/95 backdrop-blur-md shadow-sm border-b border-[#8C7851]/20 py-3'
            : 'bg-[#FCFAF7] py-5 border-b border-stone-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Store Branding */}
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="group flex flex-col">
              <span className="font-serif-royal text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#2D2926] group-hover:text-[#8C7851] transition-colors leading-tight">
                Hanuman Prasad Bihari Lal
              </span>
              <span className="text-[10px] sm:text-xs text-[#8C7851] uppercase tracking-[0.25em] font-medium">
                Traditional Clothing Retail
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`text-xs uppercase tracking-widest font-semibold transition-all duration-200 relative py-1 ${
                      isActive ? 'text-[#8C7851]' : 'text-[#2D2926]/80 hover:text-[#8C7851]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#8C7851] rounded-full" />
                    )}
                  </a>
                );
              })}

              {/* Direct Store Call Button */}
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-widest text-[#2D2926] bg-[#F2EDE7] hover:bg-[#E5D5C0] border border-[#8C7851]/30 transition-all shadow-xs"
              >
                <Phone className="w-3.5 h-3.5 text-[#8C7851]" />
                <span>Inquire Store</span>
              </a>
            </nav>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-[#2D2926] hover:text-[#8C7851] hover:bg-[#F2EDE7] focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#FCFAF7] border-b border-[#8C7851]/30 px-4 pt-3 pb-6 space-y-3 shadow-lg animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider text-[#2D2926] hover:text-[#8C7851] hover:bg-[#F2EDE7] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-md text-xs font-bold uppercase tracking-widest text-white bg-[#2D2926] hover:bg-[#8C7851] transition-colors shadow-xs"
              >
                <Phone className="w-4 h-4 text-[#E5D5C0]" />
                <span>Call Store ({STORE_INFO.phone})</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-md text-xs font-semibold uppercase tracking-widest text-[#2D2926] bg-[#F2EDE7] border border-[#8C7851]/30"
              >
                <MapPin className="w-4 h-4 text-[#8C7851]" />
                <span>View Store Location</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
