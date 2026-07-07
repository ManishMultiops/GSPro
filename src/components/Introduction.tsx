"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Sparkles } from "lucide-react";

export default function Introduction() {
  const stats = [
    {
      icon: <Zap className="h-6 w-6 text-[#D4AF37]" />,
      title: "Massive Infrastructure",
      desc: "Top-tier trussing, professional staging, high-density LED walls, and complete event structural fabrication.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-[#D4AF37]" />,
      title: "Unwavering Precision",
      desc: "Flawless engineering backed by double redundancies on power, signal, and audio distributions.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-[#D4AF37]" />,
      title: "Artistic Direction",
      desc: "Custom stage, sound modeling, and light designs tailored for concerts, weddings, and political assemblies.",
    },
  ];

  return (
    <section id="introduction" className="relative py-24 md:py-36 bg-white text-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Asymmetric Left side - Statement */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#0B3D91] mb-4">
              ABOUT GS PROFESSIONAL & EVENTS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#031435] leading-[1.1] mb-8">
              We don&apos;t simply organize events. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#D4AF37]">
                We engineer unforgettable experiences.
              </span>
            </h2>
            <div className="border-l-2 border-[#D4AF37] pl-6 md:pl-8 space-y-6">
              <p className="text-lg text-black/70 leading-relaxed font-light">
                Founded and directed by **Manish Kumar**, GS Professional & Events has established itself as the leading name in high-end event production, sound reinforcement, and large-scale staging in India. From intimate luxury weddings to multi-thousand capacity concerts, we deliver the structural, sonic, and visual backbone.
              </p>
              <p className="text-base text-black/60 leading-relaxed font-light">
                We manage complete event logistics and high-end tech execution under one roof. Our inventory is stocked with international standard line arrays, programmable moving heads, heavy-duty lighting structures, and massive high-pitch LED screens. We build confidence, trust, and absolute scale.
              </p>
            </div>
          </div>

          {/* Right side - Unique points */}
          <div className="lg:col-span-5 lg:pl-8 flex flex-col justify-center h-full">
            <div className="space-y-8 mt-6 lg:mt-16">
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex gap-4 p-6 rounded-xl bg-gray-50 border border-gray-100 hover:border-[#D4AF37]/35 transition-all duration-300 shadow-sm"
                >
                  <div className="flex-shrink-0 bg-white shadow-sm p-3 rounded-lg border border-gray-100">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#031435] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-black/50 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
