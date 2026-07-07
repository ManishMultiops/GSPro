"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, ArrowDown } from "lucide-react";

interface HeroProps {
  onRequestQuote: () => void;
}

export default function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#031435] flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover scale-[1.02] filter brightness-45 contrast-105"
        poster="/images/concert_stage.png"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-concert-stage-with-neon-lights-and-smoke-42621-large.mp4"
          type="video/mp4"
        />
        {/* Fallback image is loaded via poster attribute */}
      </video>

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#031435] via-[#031435]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#031435]/80 via-transparent to-[#031435]/30" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Gold Badge */}
          <span className="inline-block rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37] mb-6 backdrop-blur-sm">
            Elite Indian Event Production
          </span>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight max-w-5xl mb-6">
            Crafting Experiences <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#D4AF37]">
              Beyond Expectations.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-white/80 font-sans text-sm md:text-lg max-w-3xl leading-relaxed tracking-wider mb-10 font-light">
            Luxury Event Production <span className="text-[#D4AF37] mx-1">•</span> 
            Wedding Experiences <span className="text-[#D4AF37] mx-1">•</span> 
            Corporate Events <span className="text-[#D4AF37] mx-1">•</span> 
            Concerts <span className="text-[#D4AF37] mx-1">•</span> 
            Sound <span className="text-[#D4AF37] mx-1">•</span> 
            Lighting <span className="text-[#D4AF37] mx-1">•</span> 
            LED Walls <span className="text-[#D4AF37] mx-1">•</span> 
            Artist Management
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
            <button
              onClick={onRequestQuote}
              className="w-full sm:w-auto rounded-full bg-[#D4AF37] hover:bg-[#C5A030] text-[#031435] font-display text-sm font-bold uppercase tracking-wider px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/20"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#projects"
              className="w-full sm:w-auto rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white font-display text-sm font-bold uppercase tracking-wider px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
            >
              Explore Our Work
              <Play className="h-3.5 w-3.5 fill-white text-white" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-display text-[9px] uppercase tracking-[0.4em] text-white/50">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="rounded-full border border-[#D4AF37]/40 p-2 text-[#D4AF37] bg-[#031435]/40 backdrop-blur-sm cursor-pointer hover:border-[#D4AF37] transition-all"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
