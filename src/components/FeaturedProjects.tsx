"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedProjects() {
  const projects = [
    {
      title: "Royal Rajpath Wedding Experience",
      category: "Luxury Wedding",
      image: "/images/luxury_wedding.png",
      scale: "₹1.5 Crore Production",
      details: [
        "120ft wide custom engineered imperial palace arch stage",
        "4K high-density indoor/outdoor LED screens with pixel-perfect mapping",
        "Chandelier light mapping & architectural wash programming",
        "Concert-grade acoustic alignment for 2,000+ guest setup",
      ],
      link: "#",
      cols: "lg:col-span-8",
    },
    {
      title: "The Sound & Light Arena Concert",
      category: "Live Concert",
      image: "/images/concert_stage.png",
      scale: "₹3 Crore Production",
      details: [
        "JBL VTX / L-Acoustics heavy line array suspension rig",
        "120 programmable moving lights & 6 multi-color outdoor lasers",
        "Heavy-duty load-rated aluminum roof truss system",
        "Integrated live multi-camera broadcast feeding 800sqft screen",
      ],
      link: "#",
      cols: "lg:col-span-4",
    },
    {
      title: "Global Leadership Summit",
      category: "Corporate Experience",
      image: "/images/corporate_stage.png",
      scale: "₹80 Lakh Production",
      details: [
        "Ultra-fine pitch P2 LED panels displaying data dashboards",
        "Intelligent lighting arrays mapping the podium & presenter path",
        "Acoustic feedback protection and digital mixer distributions",
        "Full hybrid integration streaming live feeds to 10k viewers",
      ],
      link: "#",
      cols: "lg:col-span-12",
    },
  ];

  return (
    <section id="projects" className="relative py-24 md:py-36 bg-white text-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#0B3D91] mb-4 block">
              PORTFOLIO OF SCALE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-[#031435] leading-none">
              Featured Productions.
            </h2>
          </div>
          <p className="text-black/60 max-w-md font-light text-sm md:text-base">
            We deliver flawless, premium execution at scale. These select projects represent the technical and design standards GS Professional implements across India.
          </p>
        </div>

        {/* Magazine Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`group flex flex-col justify-between ${project.cols}`}
            >
              {/* Image Box */}
              <div className="relative overflow-hidden rounded-2xl bg-[#031435] shadow-lg aspect-[16/10] mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-90"
                  sizes="(max-width: 1024px) 100vw, 800px"
                  priority={idx < 2}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8" />
                
                {/* Overlay Text Details on Hover */}
                <div className="absolute bottom-6 left-6 right-6 z-10 hidden md:block opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <div className="grid grid-cols-2 gap-4 text-white/90">
                    {project.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex gap-2 items-start text-[11px] font-light">
                        <span className="text-[#D4AF37] mt-0.5">•</span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Text Info */}
              <div className="flex justify-between items-start pt-2 border-t border-gray-100">
                <div className="max-w-2xl pr-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                      {project.category}
                    </span>
                    <span className="h-1 w-1 bg-black/20 rounded-full" />
                    <span className="text-xs font-semibold text-black/50">
                      {project.scale}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#031435] group-hover:text-[#0B3D91] transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>
                
                <button
                  className="rounded-full border border-gray-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#031435] p-3 text-black transition-all duration-300"
                  aria-label={`View details of ${project.title}`}
                >
                  <ArrowUpRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
