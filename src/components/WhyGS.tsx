"use client";

import { motion } from "framer-motion";
import { Award, Users, CheckCircle2, Clock, Sparkles, ShieldCheck } from "lucide-react";

export default function WhyGS() {
  const points = [
    {
      icon: <Award className="h-6 w-6 text-[#D4AF37]" />,
      title: "10+ Years of Excellence",
      desc: "Over a decade of handling complex, high-pressure setups across India under the direct supervision of Manish Kumar.",
    },
    {
      icon: <Users className="h-6 w-6 text-[#D4AF37]" />,
      title: "Professional Engineers",
      desc: "Our team consists of certified line array sound modelers, DMX lighting console programmers, and certified structural crew.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-[#D4AF37]" />,
      title: "Premium Tour-Grade Gear",
      desc: "We do not compromise. We only own and operate industry-standard brands like L-Acoustics, JBL VTX, DiGiCo, and Novastar.",
    },
    {
      icon: <Clock className="h-6 w-6 text-[#D4AF37]" />,
      title: "Guaranteed On-Time Delivery",
      desc: "We engineer strict delivery timelines. Stage fabrication, sound checks, and light maps are completed hours before showtime.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-[#D4AF37]" />,
      title: "Asymmetrical Creative Execution",
      desc: "We reject template stage designs. Every layout is custom-designed to match the event's architectural space and visual theme.",
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-[#D4AF37]" />,
      title: "Single-Point Production Hub",
      desc: "No sub-contracting. We own all audio, LED, lights, and truss inventory, saving you middleman markups and technical misalignments.",
    },
  ];

  return (
    <section id="why-us" className="relative py-24 md:py-36 bg-gray-50 text-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#0B3D91] mb-4 block">
              THE GS DIFFERENCE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-[#031435] leading-none mb-6">
              Why Elite Clients Trust Us.
            </h2>
            <p className="text-black/60 font-light text-base leading-relaxed mb-8">
              Executing events worth ₹5 lakh to ₹5 crore requires massive technical responsibility. We provide absolute confidence to wedding planners, event managers, corporate leaders, and artists.
            </p>
            <div className="inline-flex items-center gap-4 bg-white border border-gray-200 px-6 py-4 rounded-xl shadow-sm">
              <span className="font-display text-3xl font-black text-[#0B3D91]">
                100%
              </span>
              <div className="text-xs text-black/50 leading-snug font-semibold uppercase tracking-wider">
                Execution Reliability & <br />
                Flawless Power Backups
              </div>
            </div>
          </div>

          {/* Right Grid of Points */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 2) * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#D4AF37]/30 hover:shadow-xl hover:shadow-black/5 transition-all duration-500"
                >
                  <div className="bg-[#031435]/5 border border-black/5 w-12 h-12 flex items-center justify-center rounded-xl mb-6">
                    {point.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#031435] mb-2">
                    {point.title}
                  </h3>
                  <p className="text-xs text-black/50 leading-relaxed font-light">
                    {point.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
