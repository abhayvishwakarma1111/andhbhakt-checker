"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Copy,
  RotateCcw,
  Share2,
  ShieldAlert,
  Trophy,
  X,
} from "lucide-react";

import archetypes from "@/data/archetypes.json";
import { pickArchetype } from "@/lib/engine";
import Image from "next/image";
import { useRef } from "react";

type QuizResult = {
  percent: number;
  raw: number;
  answered: number;
  missed: number;
  totalQuestions: number;
  seed: string;
};

type ResultData = QuizResult & {
  archetype: {
    id: string;
    min: number;
    max: number;
    title: string;
    desc: string;
    share?: string;
  } | null;
};

export default function ResultPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("quiz_result");

      if (!raw) return;

      const parsed: QuizResult = JSON.parse(raw);

      const answered = parsed.answered ?? 0;

      /*
       * If the user answered nothing,
       * don't assign a normal archetype.
       */
      const archetype =
        answered > 0 ? pickArchetype(archetypes, parsed.percent) : null;

      setResult({
        ...parsed,
        answered,
        missed: parsed.missed ?? parsed.totalQuestions - answered,
        totalQuestions: parsed.totalQuestions ?? 8,
        archetype,
      });
    } catch (error) {
      console.error("Error loading result:", error);
    }
  }, []);

  /*
   * ============================
   * LOADING / NO RESULT
   * ============================
   */

  if (!result) {
    return (
      <main className="min-h-screen bg-[#121212] text-[#f4f4f5] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-9 h-9 border-2 border-[#10b981] border-t-transparent rounded-full animate-spin mx-auto mb-5" />

          <p className="text-sm text-zinc-500">
            Calculating your political destiny...
          </p>
        </div>
      </main>
    );
  }

  /*
   * ============================
   * RESULT STATES
   * ============================
   */

  const answeredNothing = result.answered === 0;

  const qualified = result.percent >= 90;

  /*
   * ============================
   * SHARE TEXT
   * ============================
   */

  let shareText = "";

  if (answeredNothing) {
    shareText =
      "I answered 0 questions on the Andhbhakt Checker 💀\n\nThe calculator refused to diagnose me.\n\nTry it yourself 👇";
  } else if (qualified) {
    shareText = `I scored ${result.percent}% on the Andhbhakt Checker 💀\n\nANDHBHAKT STATUS: CONFIRMED ✅\n\nResult: ${result.archetype?.title}\n\nTry it yourself 👇`;
  } else {
    shareText = `I scored ${result.percent}% on the Andhbhakt Checker 💀\n\nANDHBHAKT STATUS: NOT QUALIFIED ❌\n\nResult: ${result.archetype?.title}\n\nApparently I'm not Andhbhakt enough.\n\nTry it yourself 👇`;
  }


  const percentage = Math.min(Math.max(result.percent, 0), 100);

  /*
   * 90% qualification point.
   *
   * We position the marker at 90%.
   */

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

      {/* ================= RESULT CONTENT ================= */}

      <div className="max-w-3xl mx-auto px-3 sm:px-8 py-5 sm:py-16">
        
          {/* ================= STATUS ================= */}

          {answeredNothing ? (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-[#18181b] text-xs font-semibold text-zinc-400">
                <ShieldAlert size={14} />
                NO VERDICT
              </div>

              <h1 className="mt-6 text-4xl sm:text-6xl font-black tracking-tight leading-tight">
                You Answered <span className="text-[#10b981]">Nothing.</span>
              </h1>

              <p className="max-w-xl mx-auto mt-5 text-zinc-500 leading-relaxed">
                We cannot determine your political devotion because you
                apparently chose to fight the timer instead.
              </p>
            </div>
          ) : qualified ? (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#10b981]/20 bg-[#10b981]/10 text-xs font-bold text-[#10b981]">
                <Check size={14} />
                ANDHBHAKT STATUS: CONFIRMED
              </div>

              <h1 className="mt-6 text-4xl sm:text-5xl font-black tracking-tight">
                Congratulations.
              </h1>

              <p className="mt-3 text-lg text-zinc-400">
                Your devotion has exceeded the minimum qualifying threshold.
              </p>
            </div>
          ) : (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#f43f5e]/20 bg-[#f43f5e]/10 text-xs font-bold text-[#f43f5e]">
                <X size={14} />
                ANDHBHAKT STATUS: NOT QUALIFIED
              </div>

              <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight">
                Not Andhbhakt <span className="text-[#f43f5e]">Enough.</span>
              </h1>
            </div>
          )}

          {/* ================= SCORE ================= */}

          <div className="mt-5 sm:mt-8 text-center">
            <div
              className={`mt-3 text-7xl sm:text-8xl font-black tracking-tight ${
                answeredNothing
                  ? "text-zinc-500"
                  : qualified
                    ? "text-[#10b981]"
                    : "text-[#f43f5e]"
              }`}
            >
              <span className="inline-block animate-[scaleIn_0.6s_ease]">
                {result.percent}%
              </span>
            </div>

            <p className="mt-3 text-sm text-zinc-600">
              Scientifically calculated. Emotionally verified.
            </p>
          </div>

          {/* ================= GAUGE ================= */}

          <div className="mt-10">
            <div className="relative">
              {/* 90% label */}

              <div
                className="absolute -top-7 -translate-x-1/2 text-[10px] font-bold text-[#f43f5e]"
                style={{
                  left: "90%",
                }}
              >
                90%
              </div>

              {/* Qualification marker */}

              <div
                className="absolute -top-1 w-px h-6 bg-[#f43f5e] z-10"
                style={{
                  left: "90%",
                }}
              />

              {/* Gauge */}

              <div className="h-5 sm:h-6 rounded-full overflow-hidden bg-[#18181b] border border-white/[0.08] shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2dd4bf] via-[#eab308] to-[#f43f5e] transition-all duration-1000 shadow-[0_0_20px_rgba(244,63,94,0.25)]"
                  style={{
                    width: `${percentage}%`,
                  }}
                />
              </div>
            </div>

            {/* Gauge labels */}

            <div className="flex justify-between mt-3 text-[10px] uppercase tracking-wider font-bold">
              <span className="text-[#2dd4bf]">Sceptic</span>

              <span className="text-[#eab308]">Suspicious</span>

              <span className="text-[#f43f5e]">Andhbhakt</span>
            </div>
            <div className="text-center mt-3 text-[10px] text-zinc-600">
              Crossing <span className="text-[#f43f5e] font-bold">90%</span>{" "}
              means full Andhbhakt mode
            </div>
          </div>

          {/* ================= PARTICIPATION ================= */}

          <div className="mt-5 sm:mt-8 mb-5 sm:mb-8 rounded-2xl border border-white/[0.08] bg-[#18181b] p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-600 font-bold">
                  Participation
                </p>

                <p className="mt-1 text-sm text-zinc-400">Questions answered</p>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold">
                  {result.answered}
                  <span className="text-zinc-600">
                    {" "}
                    / {result.totalQuestions}
                  </span>
                </p>

                <p className="text-xs text-zinc-600">
                  {result.missed === 0
                    ? "Full commitment."
                    : `${result.missed} question${
                        result.missed === 1 ? "" : "s"
                      } successfully ignored.`}
                </p>
              </div>
            </div>
          </div>

          {/* ================= ARCHETYPE ================= */}

          {result.archetype && (
            <div className="bg-[#121212] border border-white/[0.08] rounded-2xl p-5 mb-6 relative overflow-hidden">
              {/* subtle glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/10 to-transparent pointer-events-none" />

              <div className="relative">
                <div className="p-2 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p
                        className={`text-xs mb-1 uppercase tracking-[0.18em] font-bold ${
                          qualified ? "text-[#10b981]" : "text-[#f43f5e]"
                        }`}
                      >
                        Your Officially Unofficial Diagnosis
                      </p>
                      <div
                        className={`h-1 ${qualified ? "bg-[#10b981]" : "bg-[#f43f5e]"}`}
                      />

                      <h2 className="mt-5 text-2xl sm:text-3xl font-black leading-tight">
                        {result.archetype.title}
                      </h2>
                      <p className="text-xs text-zinc-600 mt-1">
                        This is how the system sees you.
                      </p>
                    </div>

                    <Trophy
                      size={50}
                      className={qualified ? "text-[#10b981]" : "text-zinc-600"}
                    />
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {result.archetype.desc}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ================= ZERO ANSWER MESSAGE ================= */}

          {answeredNothing && (
            <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#18181b] p-6 text-center">
              <p className="text-lg font-bold">
                The calculator has no idea what you are.
              </p>

              <p className="mt-2 text-sm text-zinc-600">
                You gave us absolutely no data. Frankly, impressive.
              </p>
            </div>
          )}

        {/* ================= SHARE TEXT ================= */}

        {!answeredNothing && (
          <div className="mt-6 text-center">
            <p className="text-sm text-zinc-600 italic">
              {qualified
                ? "Please use this information responsibly."
                : "Maybe your uncle can help you improve your score."}
            </p>
          </div>
        )}

        {/* ================= ACTIONS ================= */}

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">

          <a
            href="/quiz"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#18181b] hover:bg-white/[0.06] text-zinc-300 px-5 py-3 font-semibold text-sm transition-all"
          >
            <RotateCcw size={17} />
            Try Again
          </a>
        </div>

        {/* ================= DISCLAIMER ================= */}

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-zinc-700">
          <ShieldAlert size={13} />

          <span>
            This result is satire. Your political identity remains your own
            problem.
          </span>
        </div>
      </div>
    </main>
  );
}
