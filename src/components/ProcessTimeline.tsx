"use client";

import { motion } from "framer-motion";
import { Search, Compass, Palette, Wrench, PlayCircle, HeartHandshake } from "lucide-react";

export default function ProcessTimeline() {
  const steps = [
    {
      icon: <Search className="h-5 w-5 text-[#D4AF37]" />,
      step: "01",
      title: "Discovery & Budget Mapping",
      desc: "We analyze client requirements, explore the venue's physical architecture, and establish budget frameworks (from ₹5L to ₹5Cr+).",
    },
    {
      icon: <Compass className="h-5 w-5 text-[#D4AF37]" />,
      step: "02",
      title: "Technical Planning",
      desc: "Our audio engineers model the acoustics in 3D, and the structural team drafts load calculations for hanging line arrays and trusses.",
    },
    {
      icon: <Palette className="h-5 w-5 text-[#D4AF37]" />,
      step: "03",
      title: "Creative Stage Design",
      desc: "We render high-end 3D visual concepts of the stage, programming the dmx moving heads and customizing LED background graphics.",
    },
    {
      icon: <Wrench className="h-5 w-5 text-[#D4AF37]" />,
      step: "04",
      title: "Production & Prep",
      desc: "Equipment undergoes diagnostic checks at our warehouse. We prep audio consoles, test fiber optic LED panels, and organize backup power.",
    },
    {
      icon: <PlayCircle className="h-5 w-5 text-[#D4AF37]" />,
      step: "05",
      title: "On-Site Execution",
      desc: "Our crew executes rigging, sound checks, and light maps. During the live show, certified console directors manage the mix and screens.",
    },
    {
      icon: <HeartHandshake className="h-5 w-5 text-[#D4AF37]" />,
      step: "06",
      title: "Teardown & Support",
      desc: "Safe structural dismantling and rapid power clearance. We package raw media footage and ensure the venue is handed back cleanly.",
    },
  ];

  return (
    <section id="process" className="relative py-24 md:py-36 bg-[#031435] text-white overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#0B3D91]/15 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4 block">
            HOW WE DELIVER
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none mb-6">
            Execution Process.
          </h2>
          <p className="text-white/60 font-light text-base leading-relaxed">
            A methodical, engineering-first workflow that eliminates live event failures. No guesswork, just absolute precision.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative mt-16 md:mt-24">
          {/* Vertical line in center (desktop only) */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 transform md:-translate-x-1/2 pointer-events-none" />

          <div className="space-y-12 md:space-y-20">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-start relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 top-1.5 w-4 h-4 rounded-full bg-[#D4AF37] border-4 border-[#031435] transform -translate-x-1.5 md:-translate-x-2 z-10" />

                  {/* Card Content Column */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className={`p-8 rounded-2xl glass-card transition-all duration-300 border-l-2 border-l-[#D4AF37] ${
                        isEven ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      {/* Step Badge */}
                      <div
                        className={`flex items-center gap-3 mb-4 ${
                          isEven
                            ? "justify-start"
                            : "justify-start md:justify-end"
                        }`}
                      >
                        <span className="font-display text-2xl font-black text-[#D4AF37]/45">
                          {step.step}
                        </span>
                        <div className="bg-[#051C45] p-2.5 rounded-lg border border-white/5">
                          {step.icon}
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mb-2">
                        {step.title}
                      </h3>

                      <p className="text-white/50 text-xs sm:text-sm leading-relaxed font-light">
                        {step.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Spacing spacer for empty desktop side */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
