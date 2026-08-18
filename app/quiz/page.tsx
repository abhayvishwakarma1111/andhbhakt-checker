"use client";

import { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";
import {
  pickQuestions,
  calcPercentage,
  resolveScore,
} from "@/lib/engine";
import type { Question } from "@/lib/engine";
import QuizCard from "@/components/QuizCard";
import Timer from "@/components/Timer";
import questionsData from "@/data/questions.json";
import Image from 'next/image';


const TOTAL_Q = 8;
const TIME_PER_Q = 30;

const hints = [
  "Don’t overthink. Your instincts are already biased.",
  "Choose wisely. Or don’t. It won’t matter.",
  "This is being recorded for research purposes.",
  "No one has scored 100% honestly.",
  "Your family WhatsApp group would like to know your answer.",
  "Think carefully. Your uncle already has an opinion.",
  "There are no wrong answers. There are only interesting results.",
  "Remember: this test is completely unbiased. Probably.",
];

const roundNames = [
  "BASIC PATRIOTISM",
  "ECONOMIC ACROBATICS",
  "WHATSAPP FORENSICS",
  "POLITICAL GYMNASTICS",
  "NARRATIVE ANALYSIS",
  "INTERNATIONAL AFFAIRS",
  "MASTERSTROKE DETECTION",
  "FINAL JUDGEMENT",
];

export default function QuizPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);

  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const [lock, setLock] = useState(false);
  const [selectedToken, setSelectedToken] =
    useState<string | null>(null);

  const [seed] = useState(() =>
    Math.random().toString(36).slice(2)
  );

  // ============================================
  // Select random questions + shuffle options
  // ============================================

  useEffect(() => {
    const selected = pickQuestions(
      questionsData as Question[],
      TOTAL_Q
    );

    setQuestions(selected);
  }, []);

  // ============================================
  // Finish quiz
  // ============================================

  const finishQuiz = (
    finalScore: number,
    finalAnsweredCount: number
  ) => {
    const maxScore = finalAnsweredCount * 25;

    const percent = calcPercentage(
      finalScore,
      maxScore
    );

    sessionStorage.setItem(
      "quiz_result",
      JSON.stringify({
        percent,
        raw: finalScore,
        answered: finalAnsweredCount,
        missed: TOTAL_Q - finalAnsweredCount,
        totalQuestions: TOTAL_Q,
        seed,
      })
    );

    window.location.href = "/result";
  };

  // ============================================
  // Answer selected
  // ============================================

  const handleAnswer = (token: string) => {
    if (lock) return;

    setLock(true);
    setSelectedToken(token);

    const delta = resolveScore(token);

    const newScore = score + delta;
    const newAnsweredCount =
      answeredCount + 1;

    setScore(newScore);
    setAnsweredCount(newAnsweredCount);

    setTimeout(() => {
      if (idx + 1 < questions.length) {
        setIdx((i) => i + 1);
        setSelectedToken(null);
        setLock(false);
      } else {
        finishQuiz(
          newScore,
          newAnsweredCount
        );
      }
    }, 500);
  };

  // ============================================
  // Timer expired
  // ============================================

  const handleTimeout = () => {
    if (lock) return;

    setLock(true);

    setTimeout(() => {
      if (idx + 1 < questions.length) {
        // Question was missed.
        // Nothing is added to score or answeredCount.

        setIdx((i) => i + 1);
        setSelectedToken(null);
        setLock(false);
      } else {
        // Final question was missed.
        // Use the answers actually submitted.

        finishQuiz(
          score,
          answeredCount
        );
      }
    }, 300);
  };

  // ============================================
  // Loading
  // ============================================

  if (!questions.length) {
    return (
      <main className="min-h-screen bg-[#121212] text-[#f4f4f5] flex items-center justify-center">
        <div className="text-center">

          <div className="w-8 h-8 border-2 border-[#10b981] border-t-transparent rounded-full animate-spin mx-auto mb-4" />

          <p className="text-sm text-zinc-500">
            Calibrating political instruments...
          </p>

        </div>
      </main>
    );
  }

  

  // ============================================
  // Quiz UI
  // ============================================

  return (
    <main className="min-h-screen bg-[#121212] text-[#f4f4f5] flex flex-col">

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


      {/* ================= QUIZ AREA ================= */}

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-8 sm:py-10">

        <div className="w-full max-w-xl sm:max-w-2xl">
          {/* Quiz Heading */}

          <div className="text-center mb-8">

            <p className="text-xs font-bold tracking-[0.2em] text-[#10b981] uppercase">
              Political Devotion Test
            </p>

            <h1 className="mt-2 text-xl sm:text-3xl font-bold leading-tight">
              Let's see what we're dealing with.
            </h1>

            <p className="mt-2 text-xs sm:text-sm text-zinc-500">
              Answer honestly. Or at least convincingly.
            </p>

          </div>


          {/* ================= PROGRESS ================= */}

          <div className="mb-4 sm:mb-6">

            <div className="flex items-center justify-between mb-3">

              <div className="flex items-center gap-2">

                <span className="text-sm font-semibold">
                  Question {idx + 1}
                </span>

                <span className="text-zinc-600">
                  /
                </span>

                <span className="text-sm text-zinc-500">
                  {TOTAL_Q}
                </span>

              </div>

              <span className="text-xs font-medium text-zinc-500">
                {roundNames[idx]}
              </span>

            </div>


            {/* Segmented progress */}

            <div className="grid grid-cols-8 gap-1">

              {Array.from({
                length: TOTAL_Q,
              }).map((_, i) => (

                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i <= idx
                      ? "bg-[#10b981]"
                      : "bg-white/[0.08]"
                  }`}
                />

              ))}

            </div>

          </div>


          {/* ================= TIMER ================= */}

          <div className="mb-4 sm:mb-5">

            <Timer
              key={idx}
              seconds={TIME_PER_Q}
              onExpire={handleTimeout}
              disabled={lock}
            />

          </div>


          {/* ================= QUESTION CARD ================= */}

          <QuizCard
            question={questions[idx]}
            onSelect={handleAnswer}
            disabled={lock}
            selectedToken={selectedToken}
          />


          {/* ================= HUMOR ================= */}

          <div className="mt-5 text-center">

            <p className="text-[11px] sm:text-xs text-zinc-600">
              {hints[idx % hints.length]}
            </p>

          </div>


          {/* ================= FOOTER INFO ================= */}

          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 text-[11px] sm:text-xs text-zinc-700">

            <ShieldAlert size={13} />

            <span>
              No back button. No changing answers. No appeals.
            </span>

          </div>

        </div>

      </div>

    </main>
  );
}