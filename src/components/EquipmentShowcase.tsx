"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";

export default function EquipmentShowcase() {
  const [activeTab, setActiveTab] = useState("audio");

  const tabs = [
    { id: "audio", label: "Acoustic Arrays" },
    { id: "lighting", label: "Intelligent Light" },
    { id: "visuals", label: "LED Screens" },
    { id: "infrastructure", label: "FX & Rigging" },
  ];

  const details: Record<
    string,
    {
      title: string;
      desc: string;
      specs: string[];
      highlight: string;
    }
  > = {
    audio: {
      title: "Stadium Scale Sound Systems",
      desc: "We deploy international touring-grade Line Array systems engineered to deliver absolute acoustic clarity across stadium scales. Every setup is modeled using 3D acoustic mapping software before installation.",
      specs: [
        "JBL VTX & L-Acoustics heavy line array speaker boxes",
        "Dual 18-inch concert subwoofers for deep-end low-frequency extension",
        "DiGiCo & Soundcraft digital mixing consoles with dual redundancies",
        "Sennheiser & Shure Axient Digital wireless microphones with RF spectrum management",
      ],
      highlight: "200,000+ Watts of Pure Concert Power",
    },
    lighting: {
      title: "Intelligent Lighting & Laser Arrays",
      desc: "Our lighting systems bring stages to life with dynamic programming and high-power lasers. We design visual moods that sync frame-by-frame with audio cues and artist performances.",
      specs: [
        "Intelligent moving head spots, beam washers, and hybrid profiles",
        "Multi-color high-power animation lasers with Pangolin software controls",
        "GrandMA & Avolites dmx lighting desks with double consoles",
        "Architectural LED wash arrays to paint grand palace stages in gold",
      ],
      highlight: "150+ Programmable Intelligent Fixtures",
    },
    visuals: {
      title: "High-Pitch Pixel LED Walls",
      desc: "Stunning outdoor and indoor LED screen layouts that remain crystal clear under bright sunlight. Featuring ultra-high refresh rates for smooth video playback and flicker-free live broadcasting.",
      specs: [
        "P2.5 & P3.9 high-refresh-rate outdoor and indoor LED panels",
        "Novastar processing systems with dual fiber-optic signal loops",
        "Custom curved and portrait screen modular setups",
        "Elite media servers for seamless mapping, live PIP overlays, and camera feeds",
      ],
      highlight: "1,500+ Sq Ft of Ultra-Bright LED Screen Canvas",
    },
    infrastructure: {
      title: "Elite Stage Infrastructure & FX",
      desc: "The structural foundation that makes large-scale events possible. We supply load-tested aluminum trusses, heavy-duty mobile staging, silent backup power, and stadium special effects.",
      specs: [
        "Certified load-rated aluminum truss systems (box, circle, Goalpost)",
        "Premium special effects: Cold Pyro, CO2 jets, dry-ice fog machines, and bubble arrays",
        "Silent heavy-duty diesel generator backups with ATS switching",
        "Heavy-duty crowd barricades, premium carpets, and complete stage layouts",
      ],
      highlight: "Fully Certified Load-Tested Structural Safety",
    },
  };

  return (
    <section id="equipment" className="relative py-24 md:py-36 bg-black text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-40">
        <Image
          src="/images/equipment_truss.png"
          alt="Truss Background"
          fill
          className="object-cover filter brightness-25 blur-sm"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-black" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left info column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
              INFRASTRUCTURE CAPABILITIES
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none mb-8">
              Tour-Grade <br />
              Equipment.
            </h2>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-10 border-b border-white/10 pb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 rounded-lg font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#D4AF37] text-[#031435]"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <span className="inline-block text-[#D4AF37] border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                    {details[activeTab].highlight}
                  </span>
                  
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white">
                    {details[activeTab].title}
                  </h3>
                  
                  <p className="text-white/60 font-light text-base leading-relaxed">
                    {details[activeTab].desc}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {details[activeTab].specs.map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-3 text-sm text-white/80 font-light">
                        <span className="flex-shrink-0 mt-1 rounded-full bg-[#D4AF37]/10 p-0.5 text-[#D4AF37]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right visual showcase column */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-gray-900 group shadow-2xl">
              <Image
                src="/images/equipment_truss.png"
                alt="Concert stage rigging truss setup"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-display text-[9px] uppercase tracking-[0.3em] text-[#D4AF37] block mb-1">
                  LIVE SETUP
                </span>
                <p className="text-white font-bold text-lg">
                  L-Acoustics Arrays Suspended from certified Aluminum Box Truss
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
