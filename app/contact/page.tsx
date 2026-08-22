"use client";
import { useState } from "react";
import Image from "next/image";

export default function Contact() {
    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#121212] text-[#f4f4f5]">

      <nav className="w-full border-b border-white/[0.08] bg-[#121212]/95 backdrop-blur-md">
                    <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between">
                      {/* LEFT: Logo + Title */}
                      <a href="/" className="flex items-center gap-2.5">
                        <Image
                          src="/AClogo.png"
                          alt="Logo"
                          width={800}
                          height={500}
                          className="h-15 sm:h-11 md:h-12 w-auto object-contain"
                          priority
                        />
            
                        <span className="font-bold text-xl sm:text-xl tracking-tight">
                          Andhbhakt <span className="text-[#10b981]">Checker</span>
                        </span>
                      </a>
            
                      {/* DESKTOP NAV */}
                      <div className="hidden sm:flex items-center gap-7 text-sm text-zinc-400">
                        <a href="/" className="text-white hover:text-[#10b981]">
                          Home
                        </a>
                        <a href="/how-it-works" className="hover:text-[#10b981]">
                          How It Works
                        </a>
                        <a href="/andhbhakt-symptoms" className="hover:text-[#10b981]">
                          Symptoms
                        </a>
                      </div>
            
                      {/* MOBILE HAMBURGER */}
                      <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="sm:hidden text-4xl text-zinc-300"
                      >
                        ☰
                      </button>
                    </div>
                    <div className={`${menuOpen ? "block" : "hidden"} sm:hidden`}>
                      <div className="sm:hidden border-t border-white/[0.08] bg-[#18181b] px-4 py-4 space-y-3 text-sm">
                        <a href="/" className="block text-white">
                          Home
                        </a>
            
                        <a href="/how-it-works" className="block text-zinc-300">
                          How It Works
                        </a>
            
                        <a href="/andhbhakt-symptoms" className="block text-zinc-300">
                          Symptoms
                        </a>
                      </div>
                    </div>
                  </nav>

      <div className="text-center w-max max-w-md mx-auto mt-15 bg-[#10b981] hover:bg-[#2dd4bf] px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 hover:scale-[1.03] shadow-lg shadow-[#10b981]/20">

        <h1 className="text-3xl text-black font-bold mb-6">
          Contact
        </h1>

        <p className="text-black mb-4">
          For queries, feedback, or collaborations:
        </p>

        <p className="text-black font-semibold">
          abhay01.inbox@gmail.com
        </p>

      </div>
      <footer className="fixed bottom-0 left-0 w-full z-50">
      <div className="mt-6 py-7 flex justify-center gap-6 text-xs text-zinc-500">
        <a href="/privacy-policy" className="hover:text-white">
          Privacy Policy
        </a>
        <a href="/contact" className="hover:text-white">
          Contact
        </a>
      </div>
      </footer>
    </main>
  );
}