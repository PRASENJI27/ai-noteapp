import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white/40 mt-12 relative z-10">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo Left */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-600 rounded-md flex items-center justify-center text-white font-black text-xs">
            F
          </div>
          <span className="text-sm font-bold text-gray-900 tracking-tight">NoteNexus</span>
        </div>

        {/* Copyright Center */}
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} NoteNexus. All rights reserved. Built with confidence.
        </p>

        {/* Links Right */}
        <div className="flex gap-6 text-xs text-gray-500">
          <a href="#" className="hover:text-black transition">Privacy Policy</a>
          <a href="#" className="hover:text-black transition">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}