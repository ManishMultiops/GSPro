"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import Services from "@/components/Services";
import FeaturedProjects from "@/components/FeaturedProjects";
import EquipmentShowcase from "@/components/EquipmentShowcase";
import WhyGS from "@/components/WhyGS";
import ProcessTimeline from "@/components/ProcessTimeline";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowRight, Phone, MessageSquare } from "lucide-react";

export default function Home() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const handleOpenQuote = () => setIsQuoteOpen(true);
  const handleCloseQuote = () => setIsQuoteOpen(false);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Navigation */}
      <Navbar onRequestQuote={handleOpenQuote} />

      {/* Hero Section */}
      <Hero onRequestQuote={handleOpenQuote} />

      {/* Stats Section (Atmospheric Numbers) */}
      <Stats />

      {/* Company Introduction */}
      <Introduction />

      {/* Services Showcase */}
      <Services />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Production Equipment Capabilities */}
      <EquipmentShowcase />

      {/* Why Choose GS Professional */}
      <WhyGS />

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* Cinematic Masonry Gallery */}
      <Gallery />

      {/* Testimonials */}
      <Testimonials />

      {/* Final Action CTA Section */}
      <section className="relative py-24 md:py-36 bg-black text-white overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0B3D91]/20 rounded-full filter blur-[150px] pointer-events-none" />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-6 block">
            WORK WITH US
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-none mb-8">
            Let&apos;s Build Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#D4AF37]">
              Extraordinary Together.
            </span>
          </h2>
          <p className="text-white/60 font-light text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            From heavy infrastructure staging and stadium line arrays to elite destination weddings. Partner with Manish Kumar and the GS Professional crew for flawless execution.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <button
              onClick={handleOpenQuote}
              className="w-full sm:w-auto rounded-full bg-[#D4AF37] hover:bg-[#C5A030] text-[#031435] font-display text-sm font-bold uppercase tracking-wider px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/20"
            >
              Request custom proposal
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="tel:+917905427739"
              className="w-full sm:w-auto rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white font-display text-sm font-bold uppercase tracking-wider px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="h-4 w-4" />
              Call +91 7905427739
            </a>
          </div>

          <div className="mt-12 flex justify-center gap-6 text-white/40 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Booking open for 2026 / 2027 season</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onRequestQuote={handleOpenQuote} />

      {/* Floating Action Triggers */}
      <WhatsAppButton />
      <QuoteModal isOpen={isQuoteOpen} onClose={handleCloseQuote} />
    </div>
  );
}
