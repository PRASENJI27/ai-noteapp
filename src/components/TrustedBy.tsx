import React from "react";

const logos = [
  "Vercel",
  "Supabase",
  "Stripe",
  "GitHub",
  "TailwindCSS",
  "Next.js",
  "Prisma",
  "PostgreSQL"
];

export default function TrustedBy() {
  return (
    <section className="py-10 bg-white/40 border-y border-gray-100/80 relative z-10 max-w-6xl mx-auto rounded-3xl mb-16 overflow-hidden">
      {/* Injecting raw CSS keyframes directly into the document HTML */}
      <style>{`
        @keyframes customMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .run-marquee {
          display: flex;
          width: max-content;
          animation: customMarquee 25s linear infinite;
        }
        .run-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
        Trusted by elite builders worldwide
      </p>

      {/* Animation Container */}
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Left & Right Blur Faders */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#f7f6f9] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#f7f6f9] to-transparent z-20 pointer-events-none" />

        {/* The Infinite Scrolling Track */}
        <div className="run-marquee gap-16 items-center whitespace-nowrap">
          
          {/* Original Logos */}
          {logos.map((logo, idx) => (
            <span
              key={`orig-${idx}`}
              className="text-xl font-bold text-gray-400/70 hover:text-purple-600 transition-colors duration-300 cursor-default tracking-tight select-none"
            >
              {logo}
            </span>
          ))}

          {/* Cloned Logos */}
          {logos.map((logo, idx) => (
            <span
              key={`clone-${idx}`}
              className="text-xl font-bold text-gray-400/70 hover:text-purple-600 transition-colors duration-300 cursor-default tracking-tight select-none"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}