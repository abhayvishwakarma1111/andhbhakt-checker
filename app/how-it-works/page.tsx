"use client";
import { useState } from "react";
import {
  Brain,
  Database,
  Gauge,
  Shuffle,
  Timer,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

export default function HowItWorksPage() {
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

        <div className="absolute top-[-180px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#10b981]/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-8 sm:pt-28 pb-10 text-center">

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-[#18181b] text-xs text-zinc-400">

            <Brain
              size={13}
              className="text-[#10b981]"
            />

            Extremely Advanced™ Methodology

          </div>

          <h1 className="mt-7 text-5xl sm:text-6xl font-black tracking-tight">
            How It{" "}
            <span className="text-[#10b981]">
              Works
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed">
            A highly sophisticated system designed to
            measure something that probably shouldn't be
            measurable.
          </p>

        </div>

      </section>


      {/* ================= PROCESS ================= */}

      <section className="max-w-4xl mx-auto px-5 sm:px-8 pb-16">

        <div className="grid sm:grid-cols-2 gap-4">

          {/* Step 1 */}

          <div className="rounded-2xl border border-white/[0.08] bg-[#18181b] p-6">

            <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 flex items-center justify-center mb-5">

              <Shuffle
                size={20}
                className="text-[#10b981]"
              />

            </div>

            <p className="text-xs text-[#10b981] font-bold uppercase tracking-wider">
              Step 01
            </p>

            <h2 className="text-xl font-bold mt-2">
              Random Questions
            </h2>

            <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
              We maintain a large question bank and
              randomly select 8 questions for each
              participant.
            </p>

            <p className="text-xs text-zinc-600 mt-4 italic">
              Because making everyone answer the same
              questions would be boring.
            </p>

          </div>


          {/* Step 2 */}

          <div className="rounded-2xl border border-white/[0.08] bg-[#18181b] p-6">

            <div className="w-10 h-10 rounded-xl bg-[#2dd4bf]/10 flex items-center justify-center mb-5">

              <Timer
                size={20}
                className="text-[#2dd4bf]"
              />

            </div>

            <p className="text-xs text-[#2dd4bf] font-bold uppercase tracking-wider">
              Step 02
            </p>

            <h2 className="text-xl font-bold mt-2">
              20 Seconds
            </h2>

            <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
              Each question comes with a 20-second
              countdown. Once an answer is submitted,
              there is no going back.
            </p>

            <p className="text-xs text-zinc-600 mt-4 italic">
              Your first instinct is probably the most
              scientifically questionable one.
            </p>

          </div>


          {/* Step 3 */}

          <div className="rounded-2xl border border-white/[0.08] bg-[#18181b] p-6">

            <div className="w-10 h-10 rounded-xl bg-[#eab308]/10 flex items-center justify-center mb-5">

              <Gauge
                size={20}
                className="text-[#eab308]"
              />

            </div>

            <p className="text-xs text-[#eab308] font-bold uppercase tracking-wider">
              Step 03
            </p>

            <h2 className="text-xl font-bold mt-2">
              The Calculation
            </h2>

            <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
              Every answer contributes a weighted number
              of points. Those points are converted into
              your final percentage.
            </p>

            <p className="text-xs text-zinc-600 mt-4 italic">
              Advanced mathematics were involved.
              Probably.
            </p>

          </div>


          {/* Step 4 */}

          <div className="rounded-2xl border border-white/[0.08] bg-[#18181b] p-6">

            <div className="w-10 h-10 rounded-xl bg-[#f43f5e]/10 flex items-center justify-center mb-5">

              <Database
                size={20}
                className="text-[#f43f5e]"
              />

            </div>

            <p className="text-xs text-[#f43f5e] font-bold uppercase tracking-wider">
              Step 04
            </p>

            <h2 className="text-xl font-bold mt-2">
              Your Diagnosis
            </h2>

            <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
              Your score determines a broad range, after
              which one of our many completely unofficial
              archetypes is assigned to you.
            </p>

            <p className="text-xs text-zinc-600 mt-4 italic">
              Two people can get the same score and
              completely different diagnoses.
            </p>

          </div>

        </div>

      </section>


      {/* ================= SCORING ================= */}

      <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-16">

        <div className="rounded-2xl border border-white/[0.08] bg-[#18181b] overflow-hidden">

          <div className="h-1 bg-gradient-to-r from-[#10b981] via-[#eab308] to-[#f43f5e]" />

          <div className="p-6 sm:p-8">

            <div className="flex items-center gap-3 mb-6">

              <Gauge
                size={20}
                className="text-[#10b981]"
              />

              <h2 className="text-xl font-bold">
                The Highly Complex Scoring System
              </h2>

            </div>


            <div className="space-y-3">

              <div className="flex items-center justify-between rounded-xl bg-[#121212] border border-white/[0.06] p-4">

                <span className="text-sm text-zinc-400">
                  Critical / skeptical answer
                </span>

                <span className="font-bold text-[#10b981]">
                  0 pts
                </span>

              </div>


              <div className="flex items-center justify-between rounded-xl bg-[#121212] border border-white/[0.06] p-4">

                <span className="text-sm text-zinc-400">
                  Moderate / balanced answer
                </span>

                <span className="font-bold text-[#eab308]">
                  10 pts
                </span>

              </div>


              <div className="flex items-center justify-between rounded-xl bg-[#121212] border border-white/[0.06] p-4">

                <span className="text-sm text-zinc-400">
                  Hardcore / devoted answer
                </span>

                <span className="font-bold text-[#f43f5e]">
                  25 pts
                </span>

              </div>

            </div>


            <p className="mt-6 text-xs text-zinc-600 italic text-center">
              Nobel Prize committee has not yet responded to our
              methodology.
            </p>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-20 text-center">

        <p className="text-zinc-500 text-sm mb-4">
          Now that you understand absolutely everything...
        </p>

        <a
          href="/quiz"
          className="inline-flex items-center gap-2 bg-[#10b981] hover:bg-[#2dd4bf] text-[#121212] px-6 py-3 rounded-xl font-bold transition-all hover:scale-[1.03]"
        >
          Take the Test
          <ArrowRight size={18} />
        </a>

      </section>


      {/* ================= DISCLAIMER ================= */}

      <footer className="border-t border-white/[0.08]">

        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 text-center">

          <div className="inline-flex items-center gap-2 text-xs text-zinc-600">

            <ShieldCheck size={14} />

            <span>
              100% unofficial. 0% scientific.
            </span>

          </div>

        </div>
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