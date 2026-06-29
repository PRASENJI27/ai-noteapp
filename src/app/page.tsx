import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f6f9] text-gray-900 overflow-x-hidden relative">
      {/* Background soft purple layout matching LK.jpg */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-purple-200/40 via-purple-100/10 to-transparent pointer-events-none z-0" />
      
      {/* Matrix Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <TrustedBy />
        <Reviews />
        <FAQ />
        <Footer />
      </div>
    </main>
  );
}