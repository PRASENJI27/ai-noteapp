import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f9] text-gray-900 relative">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1e1e24] mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-gray-500 max-w-sm mx-auto">
            Start for free, upgrade only when you need team collaboration or cloud backups.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Local Core</h3>
              <p className="text-gray-400 text-xs mb-6">Perfect for solo builders.</p>
              <div className="text-4xl font-bold mb-6">₹1.<span className="text-xs text-gray-400 font-normal">/ forever</span></div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li>✓ Unlimited local notes</li>
                <li>✓ Full Markdown support</li>
                <li>✓ Local backups</li>
              </ul>
            </div>
            <button className="w-full bg-gray-100 text-gray-800 font-semibold py-3 rounded-xl hover:bg-gray-200 transition">Get Started</button>
          </div>

          {/* Pro Plan */}
          <div className="bg-white p-8 rounded-3xl border-2 border-purple-600 shadow-md flex flex-col justify-between relative">
            <span className="absolute -top-3 right-6 bg-purple-600 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">Popular</span>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Cloud Sync</h3>
              <p className="text-gray-400 text-xs mb-6">For power users across devices.</p>
              <div className="text-4xl font-bold mb-6"> ₹1.<span className="text-xs text-gray-400 font-normal">/ month</span></div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li>✓ Everything in Free</li>
                <li>✓ End-to-End Encrypted Cloud Sync</li>
                <li>✓ Web & Mobile App access</li>
                <li>✓ Priority Support</li>
              </ul>
            </div>
            <button className="w-full bg-purple-600 text-white font-semibold py-3 rounded-xl hover:bg-purple-700 transition shadow-sm">Upgrade to Pro</button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}