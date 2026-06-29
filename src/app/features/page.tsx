import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f9] text-gray-900 relative">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1e1e24] mb-4">
            Everything you need to think clearly
          </h1>
          <p className="text-gray-500 max-w-md mx-auto">
            NoteNexus comes packed with lightning-fast tools designed for power users.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs">
            <span className="text-3xl mb-4 block">📝</span>
            <h3 className="text-xl font-bold mb-2">Rich Markdown Editor</h3>
            <p className="text-gray-500 text-sm">Write effortlessly with full markdown support. Code blocks, tables, and shortcuts included.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs">
            <span className="text-3xl mb-4 block">⚡</span>
            <h3 className="text-xl font-bold mb-2">Instant Local Sync</h3>
            <p className="text-gray-500 text-sm">Your data never leaves your device unless you want it to. Blazing fast load times.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs">
            <span className="text-3xl mb-4 block">🏷️</span>
            <h3 className="text-xl font-bold mb-2">Deep Tagging System</h3>
            <p className="text-gray-500 text-sm">Organize your thoughts with nested tags. Find any note in less than a second.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs">
            <span className="text-3xl mb-4 block">🔮</span>
            <h3 className="text-xl font-bold mb-2">Command Palette</h3>
            <p className="text-gray-500 text-sm">Press CMD+K to navigate, search, and trigger actions without your hands leaving the keyboard.</p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}