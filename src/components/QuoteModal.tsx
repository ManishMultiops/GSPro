"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    budget: "",
    date: "",
    details: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: "",
          phone: "",
          email: "",
          eventType: "",
          budget: "",
          date: "",
          details: "",
        });
        onClose();
      }, 2500);
    }, 1500);
  };

  const eventTypes = [
    "Luxury Wedding Experience",
    "Live Concert / Celebrity Show",
    "Corporate Event / Experience",
    "Political Event / Infrastructure",
    "Religious / Spiritual Gathering",
    "College Festival",
    "Complete Event Infrastructure & Sound",
  ];

  const budgetBrackets = [
    "₹5 Lakh - ₹15 Lakh",
    "₹15 Lakh - ₹50 Lakh",
    "₹50 Lakh - ₹1 Crore",
    "₹1 Crore - ₹5 Crore",
    "₹5 Crore+",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#031435]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#031435] p-8 md:p-10 shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-6 top-6 rounded-full border border-white/10 p-2 text-white/70 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-all duration-300"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="mb-6 rounded-full bg-[#D4AF37]/10 p-4 text-[#D4AF37]">
                  <CheckCircle2 className="h-16 w-16" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  Proposal Request Received
                </h3>
                <p className="text-white/60 max-w-md">
                  Thank you. Manish Kumar and the GS Professional & Events execution team will review your requirements and reach out within 24 hours.
                </p>
              </motion.div>
            ) : (
              <div>
                <span className="font-display text-xs font-semibold uppercase tracking-widest text-[#D4AF37] mb-2 block">
                  Get in Touch
                </span>
                <h2 className="font-display text-3xl font-extrabold text-white mb-6">
                  Initiate Your Production
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/20 focus:border-[#D4AF37]/50 focus:outline-none transition-all duration-300"
                        placeholder="Manish Kumar"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/20 focus:border-[#D4AF37]/50 focus:outline-none transition-all duration-300"
                        placeholder="+91 7905427739"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/20 focus:border-[#D4AF37]/50 focus:outline-none transition-all duration-300"
                        placeholder="contact@gspro.in"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Execution Date
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#D4AF37]/50 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Event Category
                      </label>
                      <select
                        required
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#D4AF37]/50 focus:outline-none transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="" disabled className="bg-[#031435]">Select Category</option>
                        {eventTypes.map((type) => (
                          <option key={type} value={type} className="bg-[#031435]">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Target Budget Bracket
                      </label>
                      <select
                        required
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#D4AF37]/50 focus:outline-none transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="" disabled className="bg-[#031435]">Select Scale</option>
                        {budgetBrackets.map((bracket) => (
                          <option key={bracket} value={bracket} className="bg-[#031435]">
                            {bracket}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                      Brief Production Specs / Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/20 focus:border-[#D4AF37]/50 focus:outline-none transition-all duration-300 resize-none"
                      placeholder="Share details about LED wall size, sound systems (Line Array), lighting trusses, artists, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full overflow-hidden rounded-lg bg-[#D4AF37] px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-[#031435] transition-all hover:bg-[#C5A030] active:scale-98 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#D4AF37]/15 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#031435] border-t-transparent" />
                    ) : (
                      <>
                        Request Proposal Details
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
