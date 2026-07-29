import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Collections } from './components/Collections';
import { CraftSpotlight } from './components/CraftSpotlight';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#2D2926] flex flex-col font-sans selection:bg-[#8C7851]/20 selection:text-[#2D2926]">
      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        {/* Full-Screen Hero Section with Saree Animation */}
        <Hero />

        {/* Concise About Section */}
        <About />

        {/* Featured Clothing Categories & Collections */}
        <Collections />

        {/* Artisan Craft & Handloom Spotlight */}
        <CraftSpotlight />

        {/* Contact Information & Consultation Request */}
        <Contact />
      </main>

      {/* Clean Modern Footer */}
      <Footer />
    </div>
  );
}
