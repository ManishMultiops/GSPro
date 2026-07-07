"use client";

import { MessageSquare, Phone, Mail, MapPin } from "lucide-react";

interface FooterProps {
  onRequestQuote: () => void;
}

export default function Footer({ onRequestQuote }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white pt-20 pb-12 border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0B3D91]/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/5">
          
          {/* Logo and Statement */}
          <div className="lg:col-span-5 flex flex-col items-start justify-between">
            <div>
              <span className="font-display text-2xl font-black uppercase tracking-wider text-white">
                GS <span className="text-[#D4AF37]">Professional</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-white/40 block mt-1 font-semibold">
                & Events Production
              </span>
              <p className="text-white/50 text-xs md:text-sm font-light mt-6 leading-relaxed max-w-sm">
                Engineering world-class sound systems, LED wall displays, special effects, and elite stage infrastructure. We deliver confidence at scale.
              </p>
            </div>
            
            <div className="mt-8 flex gap-4">
              <a
                href="tel:+917905427739"
                className="rounded-full border border-white/10 p-2.5 text-white/70 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all"
                aria-label="Call Owner Manish Kumar"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/+917905427739"
                className="rounded-full border border-white/10 p-2.5 text-white/70 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all"
                aria-label="Message on WhatsApp"
              >
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-3 flex flex-col">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-6">
              Navigation
            </span>
            <ul className="space-y-4">
              {[
                { name: "Production Services", href: "#services" },
                { name: "Featured Projects", href: "#projects" },
                { name: "Equipment & Gear", href: "#equipment" },
                { name: "Why GS Professional", href: "#why-us" },
                { name: "Execution Process", href: "#process" },
                { name: "Cinematic Gallery", href: "#gallery" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#D4AF37] transition-colors text-xs uppercase tracking-widest font-semibold"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 flex flex-col">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-6">
              Contact Details
            </span>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-1">
                    Headquarters
                  </span>
                  <span className="text-white/80 text-sm font-light">
                    Uttar Pradesh / NCR, India
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-1">
                    Director / Owner
                  </span>
                  <span className="text-white/80 text-sm font-light">
                    Manish Kumar
                  </span>
                  <a href="tel:+917905427739" className="block text-[#D4AF37] text-sm hover:underline font-semibold mt-1">
                    +91 7905427739
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-white/40 font-bold uppercase tracking-widest mb-1">
                    Inquiries
                  </span>
                  <a href="mailto:inquiries@gspro.in" className="text-white/80 text-sm hover:text-[#D4AF37] font-light">
                    inquiries@gspro.in
                  </a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-white/40 text-xs font-light">
          <p>
            &copy; {currentYear} GS Professional & Events. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
