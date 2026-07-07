"use client";

import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    {
      number: "500+",
      label: "Events Delivered",
      sub: "Concerts, weddings, & political rallies",
    },
    {
      number: "1000+",
      label: "Happy Clients",
      sub: "Corporate brands & families across India",
    },
    {
      number: "50+",
      label: "Corporate Partners",
      sub: "Elite brands & large enterprises",
    },
    {
      number: "10+",
      label: "Years of Excellence",
      sub: "Led by Manish Kumar's direction",
    },
  ];

  return (
    <section className="relative py-20 bg-black text-white overflow-hidden border-t border-b border-white/5">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[150px] bg-[#0B3D91]/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-6 border-r last:border-r-0 border-white/5 md:border-r"
            >
              <span className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-[#D4AF37] mb-2 tracking-tight">
                {stat.number}
              </span>
              <span className="font-display text-xs md:text-sm font-bold uppercase tracking-widest text-white mb-1">
                {stat.label}
              </span>
              <span className="text-[10px] md:text-xs text-white/40 font-light">
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
