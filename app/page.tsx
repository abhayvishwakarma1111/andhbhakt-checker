"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#121212] text-[#f4f4f5]">
      {/* ================= NAVBAR ================= */}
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

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        {/* Emerald background glow */}
        <div className="absolute top-[-180px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] sm:w-[520px] sm:h-[520px] bg-[#10b981]/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-2xl sm:max-w-3xl md:max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pt-5 sm:pt-20 pb-12 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-7 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-[#18181b] text-xs sm:text-sm text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
            Scientifically questionable. Emotionally accurate.
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
            Are You <span className="text-[#10b981]">Andhbhakt?</span>
          </h1>

          <h2 className="mt-4 text-lg sm:text-2xl md:text-3xl font-bold text-zinc-300">
            There is only one way to find out.
          </h2>

          {/* Description */}
          <p className="max-w-xl mx-auto mt-5 text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed">
            Answer some completely unbiased questions and discover your
            scientifically questionable level of political devotion.
          </p>

          {/* CTA */}
          <div className="mt-9">
            <a
              href="/quiz"
              className="inline-flex items-center justify-center gap-2 bg-[#10b981] hover:bg-[#2dd4bf] text-[#121212] px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 hover:scale-[1.03] shadow-lg shadow-[#10b981]/20"
            >
              Start the Test
              <ArrowRight size={19} />
            </a>
          </div>

          <p className="mt-3 text-[11px] sm:text-xs text-zinc-600">
            Takes approximately 3 minutes. Emotional damage may vary.
          </p>
        </div>
      </section>

      {/* ================= FAKE CREDENTIALS ================= */}
      <section className="max-w-2xl mx-auto px-5 sm:px-8 pb-10 sm:pb-14">
        <div className="relative rounded-2xl border border-white/[0.08] bg-[#18181b] overflow-hidden">
          {/* Accent line */}
          <div className="h-1 bg-gradient-to-r from-[#10b981] to-[#2dd4bf]" />

          <div className="p-6 sm:p-7">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#10b981] font-bold">
                  Laboratory Findings
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  Completely Legit Research™
                </h3>
              </div>

              <div className="text-2xl">🧪</div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#121212] p-4">
                <div className="text-[#10b981] font-bold mb-1">10,000+</div>

                <p className="text-xs text-zinc-500 leading-relaxed">
                  Forwarded messages analysed
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121212] p-4">
                <div className="text-[#2dd4bf] font-bold mb-1">4D</div>

                <p className="text-xs text-zinc-500 leading-relaxed">
                  Political analysis technology
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121212] p-4">
                <div className="text-zinc-200 font-bold mb-1">100%</div>

                <p className="text-xs text-zinc-500 leading-relaxed">
                  Absolutely no scientific basis
                </p>
              </div>
            </div>

            <p className="mt-5 text-center text-xs text-zinc-600 italic">
              *The methodology is classified because we made it up.
            </p>
          </div>
        </div>
      </section>

      {/* ================= DISCLAIMER ================= */}
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-16 text-center">
        <div className="border-l-2 border-[#10b981] pl-5 text-left max-w-xl mx-auto">
          <p className="text-sm text-zinc-400 leading-relaxed">
            Your answers are confidential, your result is questionable.
          </p>

          <p className="mt-2 text-xs text-zinc-600">
            This is satire. Please don't call your uncle about it.
          </p>
        </div>
      </section>

      {/* ================= SOCIALS ================= */}
      <section className="border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10 text-center">
          <p className="text-sm text-zinc-500 mb-4">Follow the chaos</p>

          <div className="flex justify-center gap-3">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/desidemocrazy?utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.08] bg-[#18181b] text-zinc-300 hover:text-white hover:border-[#10b981]/40 hover:bg-[#10b981]/5 transition-all"
            >
              <span className="text-base">◎</span>
              Instagram
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1J939oawxq/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.08] bg-[#18181b] text-zinc-300 hover:text-white hover:border-[#10b981]/40 hover:bg-[#10b981]/5 transition-all"
            >
              <span className="font-bold text-sm">f</span>
              Facebook
            </a>
          </div>

          <p className="mt-7 text-xs text-zinc-700">
            © 2026 Andhbhakt Checker · A completely unnecessary public service
          </p>
        </div>
      </section>
      <div className="mt-6 py-7 flex justify-center gap-6 text-xs text-zinc-500">
        <a href="/privacy-policy" className="hover:text-white">
          Privacy Policy
        </a>
        <a href="/contact" className="hover:text-white">
          Contact
        </a>
      </div>
    </main>
  );
}
