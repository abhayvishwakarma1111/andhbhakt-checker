"use client";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  HeartPulse,
  Search,
  ShieldAlert,
} from "lucide-react";
import Image from "next/image";

const symptoms = [
  {
    title: "Masterstroke Reflex",
    desc: "You instinctively describe almost any unexpected political event as a 'masterstroke'.",
    severity: "Mild",
  },
  {
    title: "WhatsApp Forward Dependency",
    desc: "You receive a message beginning with 'Important! Share this with everyone' and immediately share it with everyone.",
    severity: "Moderate",
  },
  {
    title: "Selective Inflation",
    desc: "You notice rising prices only when someone else is in power.",
    severity: "Moderate",
  },
  {
    title: "Historical Ownership Syndrome",
    desc: "You believe almost every major invention, discovery or achievement somehow originated in ancient India.",
    severity: "Advanced",
  },
  {
    title: "Fact-Check Allergy",
    desc: "You experience immediate irritation when someone provides a source for a claim you already believe.",
    severity: "Advanced",
  },
  {
    title: "Whataboutism Reflex",
    desc: "When confronted with criticism, your brain automatically searches for something another party did in 1997.",
    severity: "Moderate",
  },
  {
    title: "Foreign Conspiracy Response",
    desc: "A negative international report about India immediately activates your conspiracy detection system.",
    severity: "Advanced",
  },
  {
    title: "Ghar Wapsi Logic",
    desc: "A politician switching sides somehow transforms every previous allegation against them into ancient history.",
    severity: "Critical",
  },
  {
    title: "Economic Acrobatics",
    desc: "You can explain why almost every economic problem is actually evidence that the economy is doing brilliantly.",
    severity: "Critical",
  },
  {
    title: "Selective Patriotism",
    desc: "Criticism of the government feels suspiciously similar to criticism of the country.",
    severity: "Advanced",
  },
  {
    title: "Algorithmic Patriotism",
    desc: "Your social-media feed consists almost entirely of content that confirms what you already believe.",
    severity: "Mild",
  },
  {
    title: "Uncle Certification",
    desc: "At least one family member regularly forwards political analysis with no source, date or author.",
    severity: "Severe",
  },
];

function severityColor(severity: string) {
  switch (severity) {
    case "Mild":
      return "text-[#10b981] bg-[#10b981]/10 border-[#10b981]/20";

    case "Moderate":
      return "text-[#2dd4bf] bg-[#2dd4bf]/10 border-[#2dd4bf]/20";

    case "Advanced":
      return "text-[#eab308] bg-[#eab308]/10 border-[#eab308]/20";

    case "Severe":
      return "text-[#f97316] bg-[#f97316]/10 border-[#f97316]/20";

    case "Critical":
      return "text-[#f43f5e] bg-[#f43f5e]/10 border-[#f43f5e]/20";

    default:
      return "text-zinc-400 bg-white/[0.05] border-white/[0.08]";
  }
}

export default function AndhbhaktSymptomsPage() {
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

        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-8 sm:pt-20 pb-8 text-center">

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-[#18181b] text-xs text-zinc-400">

            <HeartPulse
              size={13}
              className="text-[#10b981]"
            />

            Unofficial Symptom Database

          </div>


          <h1 className="mt-7 text-5xl sm:text-6xl font-black tracking-tight">

            Andhbhakt{" "}

            <span className="text-[#10b981]">
              Symptoms
            </span>

          </h1>


          <p className="max-w-2xl mx-auto mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">

            Think you might have it? Review the symptoms
            below before making any unnecessarily serious
            conclusions.

          </p>

        </div>

      </section>


      {/* ================= NOTICE ================= */}

      <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-10">

        <div className="rounded-2xl border border-[#eab308]/20 bg-[#eab308]/5 p-5 flex items-start gap-2">

          <AlertTriangle
            className="text-[#eab308] shrink-0"
            size={20}
          />

          <div>

            <h2 className="font-semibold text-sm">
              Medical Disclaimer
            </h2>

            <p className="mt-1 text-xs text-zinc-500 leading-relaxed">
              Andhbhakt Checker is not a medical institution,
              psychologist, political scientist or particularly
              reliable authority. These symptoms are satire.
            </p>

          </div>

        </div>

      </section>


      {/* ================= SYMPTOMS ================= */}

      <section className="max-w-4xl mx-auto px-5 sm:px-8 pb-20">

        <div className="grid sm:grid-cols-2 gap-2">

          {symptoms.map((symptom, index) => (

            <div
              key={symptom.title}
              className="group rounded-2xl border border-white/[0.08] bg-[#18181b] p-6 hover:border-[#10b981]/30 transition-all duration-200"
            >

              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="w-9 h-9 rounded-xl bg-[#121212] border border-white/[0.08] flex items-center justify-center text-xs font-bold text-zinc-500 group-hover:text-[#10b981] transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h2 className="font-bold">
                    {symptom.title}
                  </h2>

                </div>


                <span
                  className={`shrink-0 px-2 py-1 rounded-md border text-[10px] font-bold uppercase tracking-wider ${severityColor(
                    symptom.severity
                  )}`}
                >
                  {symptom.severity}
                </span>

              </div>


              <p className="mt-4 text-sm text-zinc-500 leading-relaxed">
                {symptom.desc}
              </p>


              <div className="mt-5 flex items-center gap-2 text-xs text-zinc-700">

                <Check size={13} />

                <span>
                  Symptom documented by absolutely nobody.
                </span>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= SELF TEST ================= */}

      <section className="border-t border-white/[0.08]">

        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 text-center">

          <Search
            size={28}
            className="mx-auto text-[#10b981] mb-3"
          />

          <h2 className="text-2xl sm:text-3xl font-black">
            Recognised yourself in these symptoms?
          </h2>

          <p className="mt-3 text-sm text-zinc-500">
            There is only one scientifically questionable
            way to find out.
          </p>


          <a
            href="/quiz"
            className="inline-flex items-center gap-2 mt-7 bg-[#10b981] hover:bg-[#2dd4bf] text-[#121212] px-6 py-3 rounded-xl font-bold transition-all hover:scale-[1.03]"
          >
            Run the Diagnosis
            <ArrowRight size={18} />
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/[0.08]">

        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 text-center">

          <div className="inline-flex items-center gap-2 text-xs text-zinc-600">

            <ShieldAlert size={14} />

            <span>
              Symptoms are fictional. Your result might be
              emotionally real.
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