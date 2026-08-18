"use client";

import type { Question } from "@/lib/engine";

export default function QuizCard({
  question,
  onSelect,
  disabled,
  selectedToken,
}: {
  question: Question;
  onSelect: (token: string) => void;
  disabled?: boolean;
  selectedToken?: string | null;
}) {
  return (
    <div className="bg-[#18181b] border border-white/[0.08] rounded-2xl p-5 sm:p-6 shadow-lg shadow-black/30 backdrop-blur-sm ring-1 ring-white/[0.04]">

      {/* Accent */}

      <div className="h-1 bg-gradient-to-r from-[#10b981] to-[#2dd4bf]" />


      <div className="p-2 sm:p-6">

        {/* Question label */}

        <div className="flex items-center gap-2 mb-4">

          <span className="text-[11px] font-bold tracking-[0.16em] text-[#10b981] uppercase">
            Question
          </span>

          <span className="h-px flex-1 bg-white/[0.06]" />

        </div>


        {/* Question */}

        <h2 className="text-lg sm:text-xl font-semibold leading-snug mb-6 sm:mb-8">
          {question.q}
        </h2>


        {/* Options */}

        <div className="space-y-2">

          {question.options.map((opt, index) => {

            const letter =
              String.fromCharCode(65 + index);

            const selected =
              selectedToken === opt.id;

            return (
              <button
                key={opt.id}
                onClick={() => onSelect(opt.id)}
                disabled={disabled}
                className={`group w-full flex items-start gap-2 text-left rounded-xl border p-3 transition-all duration-200 ${
                  selected
                    ? "border-[#10b981] bg-[#10b981]/10"
                    : "border-white/[0.08] bg-[#121212] hover:border-[#10b981]/50 hover:bg-[#10b981]/5"
                } ${
                  disabled && !selected
                    ? "opacity-50"
                    : ""
                }`}
              >

                {/* Letter */}

                <span
                  className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${
                    selected
                      ? "bg-[#10b981] text-[#121212]"
                      : "bg-white/[0.06] text-zinc-400 group-hover:bg-[#10b981]/15 group-hover:text-[#10b981]"
                  }`}
                >
                  {letter}
                </span>


                {/* Text */}

                <span
                  className={`pt-1 text-sm sm:text-base leading-relaxed ${
                    selected
                      ? "text-white"
                      : "text-zinc-300"
                  }`}
                >
                  {opt.text}
                </span>

              </button>
            );
          })}

        </div>


        {/* Selection status */}

        <div className="mt-6 flex items-center justify-between">

          <p className="text-xs text-zinc-600">
            {selectedToken
              ? "Answer locked."
              : "Select the option that feels most like you."}
          </p>

          {selectedToken && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10b981]">
              Selected
              <span>✓</span>
            </span>
          )}

        </div>

      </div>

    </div>
  );
}