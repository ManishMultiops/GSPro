"use client";

import { motion } from "framer-motion";
import { MessageSquareText } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "+917905427739";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi%20GS%20Professional%20%26%20Events%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20an%20event.`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center bg-[#D4AF37] hover:bg-[#C5A030] text-[#031435] p-4 rounded-full shadow-2xl hover:shadow-[#D4AF37]/35 border border-[#031435]/15 transition-colors cursor-pointer group"
      aria-label="Contact Manish Kumar on WhatsApp"
    >
      {/* Tooltip */}
      <span className="absolute right-16 bg-[#031435] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg border border-[#D4AF37]/20 shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        Contact Manish Kumar
      </span>
      <MessageSquareText className="h-6 w-6" />
    </motion.a>
  );
}
