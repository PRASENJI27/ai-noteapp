import React from "react";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center relative">
      
      {/* Left Column: Text & Badges */}
      <div className="flex flex-col items-start text-left z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 rounded-full px-3 py-1 text-xs font-medium text-purple-700 mb-6">
          <span className="bg-purple-600 text-white text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-full">New</span>
          <span>Version Available Now</span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#1e1e24] leading-[1.15] mb-6">
          Manage Your Notes <br />
          with Confidence
        </h1>

        {/* Subtitle */}
        <p className="text-gray-500 text-base md:text-lg max-w-md leading-relaxed mb-8">
          Track thoughts, organize tasks, tag ideas, and manage markdown notes effortlessly—all in one beautifully designed workspace.
        </p>

        {/* App Store / Play Store Mock Buttons */}
        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-xl px-4 py-2 hover:bg-gray-50 transition shadow-xs">
            <span className="text-xl">🍏</span>
            <div className="text-left">
              <p className="text-[10px] text-gray-400 uppercase leading-none">Download on the</p>
              <p className="text-sm font-bold text-gray-800 font-sans leading-tight">App Store</p>
            </div>
          </button>
          <button className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-xl px-4 py-2 hover:bg-gray-50 transition shadow-xs">
            <span className="text-xl">🤖</span>
            <div className="text-left">
              <p className="text-[10px] text-gray-400 uppercase leading-none">GET IT ON</p>
              <p className="text-sm font-bold text-gray-800 font-sans leading-tight">Google Play</p>
            </div>
          </button>
        </div>
      </div>

      {/* Right Column: Floating Mockup Phone */}
      <div className="flex justify-center md:justify-end relative">
        <div className="w-[300px] h-[600px] bg-[#1a1a1a] rounded-[50px] p-3 shadow-2xl border-4 border-gray-800 relative ring-1 ring-black/10 transform md:rotate-3 hover:rotate-0 transition-transform duration-500">
          
          {/* Dynamic Island */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-black rounded-full z-30 flex items-center justify-between px-4">
            <div className="w-1.5 h-1.5 bg-gray-900 rounded-full"></div>
            <div className="w-3 h-1 bg-gray-900 rounded-full"></div>
          </div>

          {/* Screen Content */}
          <div className="w-full h-full bg-white rounded-[38px] overflow-hidden pt-10 px-4 flex flex-col relative font-sans">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-[10px] text-gray-400 font-medium">Welcome back,</p>
                <p className="text-xs font-bold text-gray-800">Charlie Herwitz</p>
              </div>
              <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-xs">🔔</div>
            </div>

            {/* Note Card */}
            <div className="bg-purple-600 text-white rounded-2xl p-4 shadow-md mb-4 relative overflow-hidden">
              <p className="text-[11px] opacity-80 uppercase tracking-wider mb-1">Recent Draft</p>
              <h3 className="text-lg font-bold leading-tight mb-4">Project NoteNexus Architecture Plan</h3>
              <div className="flex justify-between items-center text-[10px] opacity-90 border-t border-white/20 pt-3">
                <span>Updated 2 mins ago</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-full">Markdown</span>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-2 text-center">
                <span className="block text-sm mb-0.5">📝</span>
                <span className="text-[10px] font-medium text-gray-600">New</span>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-2 text-center">
                <span className="block text-sm mb-0.5">📂</span>
                <span className="text-[10px] font-medium text-gray-600">Folders</span>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-2 text-center">
                <span className="block text-sm mb-0.5">⚙️</span>
                <span className="text-[10px] font-medium text-gray-600">Config</span>
              </div>
            </div>

            {/* Notes List */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-gray-800">Pinned Notes</span>
                <span className="text-[10px] text-purple-600 font-semibold">View all</span>
              </div>
              
              <div className="space-y-2">
                {[
                  { title: "Shopping List for Hackathon", category: "Personal", icon: "🛒" },
                  { title: "Next.js Deployment Pipeline", category: "Work", icon: "🚀" }
                ].map((note, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <span className="text-base">{note.icon}</span>
                      <div>
                        <p className="text-xs font-semibold text-gray-800 line-clamp-1">{note.title}</p>
                        <p className="text-[9px] text-gray-400">{note.category}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t py-3 flex justify-around text-gray-400 text-sm bg-white mt-auto">
              <span>🏠</span>
              <span className="text-purple-600">📝</span>
              <span>🔍</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}