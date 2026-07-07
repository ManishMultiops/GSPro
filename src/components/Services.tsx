"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Building,
  Music,
  Volume2,
  Lightbulb,
  Tv,
  Layers,
  Users,
  Flag,
  Calendar,
  Sparkles,
  Camera,
  Radio,
  Gamepad,
  Disc,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Luxury Wedding Production",
      icon: <Heart className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Spectacular royal stage layouts, architectural lighting design, and crystal clear sound for high-profile luxury weddings.",
      tag: "Wedding Experiences",
      size: "lg", // span columns/rows
    },
    {
      title: "Live Concerts & Festivals",
      icon: <Music className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Massive trussing, arena staging, touring line array systems, laser integration, and complete technical logistics.",
      tag: "Celebrity Shows",
      size: "lg",
    },
    {
      title: "Corporate Events",
      icon: <Building className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Sleek, low-profile stage design, clear presentation acoustics, premium LED backdrops, and seamless visual switching.",
      tag: "Enterprise",
      size: "md",
    },
    {
      title: "Sound Systems (Line Arrays)",
      icon: <Volume2 className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Concert-grade sound systems, digital audio mixing, and wireless microphone packages for clear acoustic coverage.",
      tag: "Audio Infrastructure",
      size: "md",
    },
    {
      title: "Lighting Design & Lasers",
      icon: <Lightbulb className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Intelligent moving head arrays, lasers, stage washes, strobe arrays, and custom light console programming.",
      tag: "Illumination",
      size: "md",
    },
    {
      title: "LED Wall Solutions",
      icon: <Tv className="h-6 w-6 text-[#D4AF37]" />,
      desc: "High refresh-rate outdoor/indoor LED panels, pixel mapping, media servers, and multi-feed visual controllers.",
      tag: "Visual Displays",
      size: "md",
    },
    {
      title: "Stage Fabrication & Trussing",
      icon: <Layers className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Elite heavy-duty staging, customizable structural setups, and load-rated aluminum roof truss setups.",
      tag: "Staging",
      size: "md",
    },
    {
      title: "Artist Management",
      icon: <Users className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Booking, hospitality, rider management, and backline configurations for celebrity performers.",
      tag: "Talent Logistics",
      size: "md",
    },
    {
      title: "Political Assemblies",
      icon: <Flag className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Extremely reliable crowd sound, tall trusses, public address systems, and massive security support stages.",
      tag: "Large Scale Assemblies",
      size: "md",
    },
    {
      title: "Religious Gatherings",
      icon: <Calendar className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Sanskrit/Bhajan stage setups, wide-area sound reinforcement, and high-brightness LED walls for thousands.",
      tag: "Spiritual Events",
      size: "md",
    },
    {
      title: "College Festivals",
      icon: <Sparkles className="h-6 w-6 text-[#D4AF37]" />,
      desc: "High energy staging, EDM sound rigs, dynamic light shows, and robust security barricades.",
      tag: "Youth Shows",
      size: "md",
    },
    {
      title: "Brand Activations",
      icon: <Gamepad className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Engaging custom-built booths, interactive lighting displays, and high-impact sound setups.",
      tag: "Activations",
      size: "md",
    },
    {
      title: "Photography & Videography",
      icon: <Camera className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Cinematic drone shots, multi-cam capture, and commercial post-production for events.",
      tag: "Media Capture",
      size: "md",
    },
    {
      title: "Live Streaming & Broadcast",
      icon: <Radio className="h-6 w-6 text-[#D4AF37]" />,
      desc: "High-definition multi-camera live streaming to YouTube, Facebook, and custom broadcast channels.",
      tag: "Streaming",
      size: "md",
    },
    {
      title: "DJ Production & Sound",
      icon: <Disc className="h-6 w-6 text-[#D4AF37]" />,
      desc: "Top-tier DJ consoles, heavy-bass subwoofers, visual booths, and custom stage setups for night dance floors.",
      tag: "Club & Dance",
      size: "md",
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-36 bg-[#031435] text-white overflow-hidden">
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#0B3D91]/25 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-24 flex flex-col items-start max-w-3xl">
          <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
            OUR CAPABILITIES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none mb-6">
            Production Redefined.
          </h2>
          <p className="text-white/60 font-light text-base md:text-lg leading-relaxed">
            From heavy structural staging and stadium-filling line arrays to pixel-perfect LED walls and elegant lighting design, we provide complete, industry-standard equipment and operational expertise.
          </p>
        </div>

        {/* Services Grid - Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (idx % 3) * 0.08, duration: 0.6 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`group relative flex flex-col justify-between p-8 rounded-2xl glass-card glass-card-hover transition-all duration-500 cursor-pointer ${
                service.size === "lg"
                  ? "md:col-span-2 lg:col-span-2 border-l-2 border-l-[#D4AF37]"
                  : ""
              }`}
            >
              <div>
                {/* Badge & Icon */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#D4AF37] opacity-80 group-hover:opacity-100 transition-opacity">
                    {service.tag}
                  </span>
                  <div className="bg-[#051C45] border border-white/5 p-3 rounded-xl group-hover:border-[#D4AF37]/30 group-hover:bg-[#0B3D91]/20 transition-all duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed font-light group-hover:text-white/70 transition-colors duration-300">
                  {service.desc}
                </p>
              </div>

              {/* Gold arrow hover line */}
              <div className="mt-8 h-[1px] w-0 bg-gradient-to-r from-transparent to-[#D4AF37] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
