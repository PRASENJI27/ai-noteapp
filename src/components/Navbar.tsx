import React from "react";
import Link from "next/link"; // Next.js ka built-in navigation Link

export default function Navbar() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pt-6">
      <nav className="flex justify-between items-center px-6 py-3 bg-white rounded-full shadow-sm border border-gray-100">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-lg">
            F
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">NoteNexus</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-black transition">Home</Link>
          <Link href="/features" className="hover:text-black transition">Features</Link>
          <Link href="/pricing" className="hover:text-black transition">Pricing</Link>
        </div>

        {/* Action Buttons with Routing */}
        <div className="flex items-center gap-3">
          {/* Log in Button redirected to dashboard */}
          <Link href="/dashboard">
            <button className="text-sm font-semibold px-4 py-2 text-gray-700 hover:text-black transition cursor-pointer">
              Log in
            </button>
          </Link>

          {/* LETS GO Button redirected to dashboard */}
          <Link href="/dashboard">
            <button className="text-sm font-semibold bg-[#1e1e24] text-white px-5 py-2.5 rounded-full hover:bg-black transition shadow-sm cursor-pointer">
              LETS GO
            </button>
          </Link>
        </div>
      </nav>
    </div>
  );
}