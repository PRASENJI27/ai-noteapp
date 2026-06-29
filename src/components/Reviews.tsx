import React from "react";

const testimonials = [
  {
    quote: "NoteNexus completely changed how I document my code. The markdown editor is insanely fast.",
    name: "Alex Rivera",
    role: "Senior Dev, Vercel",
    avatar: "👨‍💻"
  },
  {
    quote: "I used to lose my project ideas in chaotic nested folders. The clean tagging system here fixed that instantly.",
    name: "Sarah Chen",
    role: "UI Designer",
    avatar: "👩‍🎨"
  },
  {
    quote: "The clean layout keeps me focused. No corporate bloat, just pure performance.",
    name: "Vikram Malhotra",
    role: "Indie Hacker",
    avatar: "🚀"
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="max-w-6xl mx-auto px-6 py-20 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-semibold tracking-tight text-[#1e1e24] mb-4">
          Loved by Builders Worldwide
        </h2>
        <p className="text-gray-500 max-w-md mx-auto">
          See how other developers and creators are expanding their minds with NoteNexus.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-xs hover:shadow-md transition duration-300">
            <div className="text-purple-500 text-2xl mb-4">“</div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {t.quote}
            </p>
            <div className="flex items-center gap-3 border-t border-gray-50 pt-4">
              <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center text-lg">
                {t.avatar}
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">{t.name}</h4>
                <p className="text-[11px] text-gray-400">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}