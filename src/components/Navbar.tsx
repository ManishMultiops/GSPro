"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onRequestQuote: () => void;
}

export default function Navbar({ onRequestQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Work", href: "#projects" },
    { name: "Equipment", href: "#equipment" },
    { name: "Why Us", href: "#why-us" },
    { name: "Process", href: "#process" },
    { name: "Gallery", href: "#gallery" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "glass-nav py-4 shadow-lg shadow-black/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col">
            <span className="font-display text-xl md:text-2xl font-black uppercase tracking-wider text-white">
              GS <span className="text-[#D4AF37]">Professional</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-white/50 -mt-1 font-semibold">
              & Events Production
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-display text-xs font-semibold uppercase tracking-widest text-white/70 hover:text-[#D4AF37] transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[#D4AF37] after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Trigger */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onRequestQuote}
              className="hidden sm:inline-flex rounded-full border border-[#D4AF37] bg-transparent hover:bg-[#D4AF37] hover:text-[#031435] text-[#D4AF37] px-6 py-2.5 font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[#D4AF37]/20"
            >
              Request a Quote
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden rounded-full border border-white/10 p-2.5 text-white hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all duration-300"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-35 bg-[#031435]/95 backdrop-blur-xl lg:hidden flex flex-col justify-center px-12"
          >
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-2xl font-bold uppercase tracking-wider text-white hover:text-[#D4AF37] transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="mt-6 w-full max-w-xs text-center rounded-full bg-[#D4AF37] hover:bg-[#C5A030] text-[#031435] py-4 font-display text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-lg"
              >
                Request a Quote
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
