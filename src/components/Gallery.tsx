"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const items = [
    {
      title: "Stadium Live Concert Setup",
      location: "Indira Gandhi Stadium, New Delhi",
      image: "/images/concert_stage.png",
      span: "lg:col-span-8 lg:row-span-2",
      aspect: "aspect-[16/10]",
    },
    {
      title: "Royal Palace Wedding Stage",
      location: "Palace Grounds, Bengaluru",
      image: "/images/luxury_wedding.png",
      span: "lg:col-span-4 lg:row-span-1",
      aspect: "aspect-[4/3] lg:aspect-square",
    },
    {
      title: "Luxury Royal Walkway Entrance",
      location: "Palace Grounds, Bengaluru",
      image: "/images/wedding_entry.png",
      span: "lg:col-span-4 lg:row-span-1",
      aspect: "aspect-[4/3] lg:aspect-square",
    },
    {
      title: "Audio Rigging & Line Arrays",
      location: "Live Arena Rigging",
      image: "/images/equipment_truss.png",
      span: "lg:col-span-4 lg:row-span-2",
      aspect: "aspect-[3/4] lg:aspect-auto",
    },
    {
      title: "Elite Enterprise Assembly",
      location: "Convention Center, Mumbai",
      image: "/images/corporate_stage.png",
      span: "lg:col-span-8 lg:row-span-1",
      aspect: "aspect-[16/6] lg:aspect-auto",
    },
    {
      title: "College Rock Night Fest",
      location: "IIT Delhi Campus Arena",
      image: "/images/college_fest.png",
      span: "lg:col-span-6 lg:row-span-1",
      aspect: "aspect-[4/3] lg:aspect-video",
    },
    {
      title: "Spiritual Discourse Gathering",
      location: "Grand Ground, Prayagraj",
      image: "/images/spiritual_assembly.png",
      span: "lg:col-span-6 lg:row-span-1",
      aspect: "aspect-[4/3] lg:aspect-video",
    },
    {
      title: "VVIP National Assembly Stage",
      location: "Public Grounds, Lucknow",
      image: "/images/national_assembly.png",
      span: "lg:col-span-12 lg:row-span-1",
      aspect: "aspect-[21/9] lg:aspect-auto",
    },
  ];

  return (
    <section id="gallery" className="relative py-24 md:py-36 bg-white text-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#0B3D91] mb-4 block">
              VISUAL CAPABILITY
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-[#031435] leading-none">
              Cinematic Gallery.
            </h2>
          </div>
          <p className="text-black/60 max-w-md font-light text-sm md:text-base">
            Click on any image to view the details and check the scale of operations that GS Professional maintains.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 auto-rows-[minmax(250px,auto)]">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImage(item.image)}
              className={`group relative overflow-hidden rounded-2xl bg-[#031435] shadow-md transition-all duration-500 cursor-pointer ${item.span} ${item.aspect}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-103 group-hover:opacity-85"
                sizes="(max-width: 1024px) 100vw, 800px"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8" />
              
              <div className="absolute bottom-6 left-6 right-6 z-10 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
                <span className="font-display text-[9px] uppercase tracking-[0.3em] text-[#D4AF37] block mb-1">
                  {item.location}
                </span>
                <h3 className="text-white font-bold text-lg leading-snug">
                  {item.title}
                </h3>
              </div>

              {/* Maximize Icon */}
              <div className="absolute top-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#031435]/50 border border-white/20 p-2.5 rounded-full text-white hover:text-[#D4AF37] hover:border-[#D4AF37]">
                <Maximize2 className="h-4 w-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-[16/10] rounded-xl overflow-hidden border border-white/10 z-10"
            >
              <Image
                src={selectedImage}
                alt="Selected Gallery Event"
                fill
                className="object-contain"
                sizes="90vw"
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-6 top-6 rounded-full bg-black/50 border border-white/10 p-2.5 text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
