import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      quote: "Manish and the GS Professional crew engineered a massive 120ft palace stage for our destination wedding in Bangalore. The gold lighting alignment and audio clarity were spectacular. Simply the best event infrastructure in India.",
      author: "Aditi Rao",
      role: "Founder, Elysian Wedding Planners",
      event: "Destination Royal Wedding",
    },
    {
      quote: "We hosted an arena-capacity concert for 8,000 fans. GS Professional handled the complete L-Acoustics audio rigs, truss rigging, and programmable laser systems. Flawless execution without a single delay or technical issue.",
      author: "Rahul Mehta",
      role: "Director of Operations, Live Nation India",
      event: "Arena Concert Tour",
    },
    {
      quote: "For our annual Leadership Summit, we required fine-pitch LED backdrops and live broadcast streaming controls. The crew operated the consoles with absolute precision. A world-class corporate event setup.",
      author: "Sanjay Sen",
      role: "VP Marketing, Tech Mahindra",
      event: "Corporate Summit & Live Stream",
    },
  ];

  return (
    <section className="relative py-24 md:py-36 bg-[#031435] text-white overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0B3D91]/15 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <span className="font-display text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4 block">
            CLIENT SUCCESS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none mb-6">
            Words of Trust.
          </h2>
          <p className="text-white/60 font-light text-base leading-relaxed">
            What wedding directors, live show promoters, and enterprise clients say about our execution precision.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="flex flex-col justify-between p-8 rounded-2xl glass-card border border-white/5 hover:border-[#D4AF37]/35 transition-all duration-500"
            >
              <div>
                {/* Quotation icon & Stars */}
                <div className="flex justify-between items-center mb-6">
                  <Quote className="h-8 w-8 text-[#D4AF37]/30" />
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                </div>

                <p className="text-white/80 text-sm leading-relaxed mb-8 font-light italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="border-t border-white/5 pt-4">
                <div className="font-display font-bold text-white text-base">
                  {review.author}
                </div>
                <div className="text-xs text-white/50 mb-1">
                  {review.role}
                </div>
                <div className="inline-block text-[9px] uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 rounded font-semibold">
                  {review.event}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
