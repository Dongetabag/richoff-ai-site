"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  Zap,
  Globe,
  TrendingUp,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

const trustMetrics = [
  { value: "100+", label: "AI Platforms Reviewed", icon: Globe },
  { value: "Weekly", label: "AI Intel Drops", icon: Zap },
  { value: "Global", label: "Operator Community", icon: TrendingUp },
  { value: "2026", label: "Est. AI Era", icon: Sparkles },
];

const interestOptions = [
  "I want to learn how AI platforms work",
  "I'm looking for AI tools to add to my business",
  "I want to earn from AI affiliate programs",
  "I'm a creator / operator building AI products",
  "I'm exploring — just want updates",
];

export default function Hero() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      interest: (form.elements.namedItem("interest") as HTMLSelectElement).value,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-sm text-white placeholder:text-white/35 transition-all duration-300 focus:bg-white/8 focus:border-[#D4AF37]/60 focus:ring-0 outline-none";

  return (
    <section id="top" className="relative pt-[80px]">
      <div className="px-3 md:px-4 pt-3 md:pt-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden rounded-[20px] md:rounded-[24px]"
          style={{ minHeight: "calc(100vh - 104px)" }}
        >
          {/* Deep black base */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#141414] to-[#000000]" />

          {/* Neon glow abstract pattern left side */}
          <div className="absolute inset-0 opacity-40 mix-blend-screen">
            <Image
              src="/images/neon-glow.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-left"
            />
          </div>

          {/* Darkening overlay + vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#0A0A0A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0A0A0A]/30 to-[#0A0A0A]" />

          {/* Gold glow accents */}
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#D4AF37] opacity-10 blur-[180px] rounded-full pointer-events-none" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#F5E6A1] opacity-8 blur-[160px] rounded-full pointer-events-none" />

          <div
            className="relative z-10 flex flex-col justify-between h-full"
            style={{ minHeight: "calc(100vh - 104px)" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] ember-flicker" />
                <span className="text-[10px] uppercase tracking-widest text-white/70">
                  Global · Remote · AI-native
                </span>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest text-white/50">
                  Designed by Eleven Views
                </span>
              </div>
            </motion.div>

            <div className="flex-1 flex items-end">
              <div className="w-full grid lg:grid-cols-2 gap-8 lg:gap-12 px-6 md:px-10 pb-8 md:pb-12">
                <div className="flex flex-col justify-end">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                  >
                    <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#D4AF37] mb-5">
                      <Sparkles size={13} className="text-[#F5E6A1]" />
                      Educate · Equip · Monetize
                    </p>
                    <h1 className="text-[clamp(2.6rem,6vw,5rem)] font-normal tracking-tight leading-[1.02] text-white mb-6">
                      Get <span className="gold-shine-text">Rich Off AI.</span>
                      <br />
                      Seriously.
                    </h1>
                    <p className="text-[15px] md:text-base text-white/75 max-w-md leading-relaxed mb-6">
                      RichOff AI is the education-first platform for people who
                      want to actually understand how AI works — and build real
                      income from the platforms shaping the next decade.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    className="flex flex-col gap-2.5 mb-8 lg:mb-0"
                  >
                    {[
                      "Curated directory of the AI platforms worth your time",
                      "Weekly intel on model updates, new tools, and opportunities",
                      "Transparent affiliate model — we earn when you win",
                    ].map((point) => (
                      <div key={point} className="flex items-center gap-2.5">
                        <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                        <span className="text-[13px] text-white/75">{point}</span>
                      </div>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="hidden lg:flex items-center gap-3 mt-8"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-white/45">
                      Scroll to see the platforms
                    </span>
                    <motion.div
                      animate={{ y: [0, 6, 0] }}
                      transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    >
                      <ChevronDown size={14} className="text-white/45" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Lead capture */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  className="w-full max-w-md lg:max-w-none lg:ml-auto lg:w-[92%]"
                >
                  {status === "success" ? (
                    <div className="bg-white/5 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl p-8 text-center">
                      <Sparkles size={48} className="mx-auto mb-4 text-[#D4AF37]" />
                      <h3 className="text-xl font-medium text-white mb-2">
                        You&apos;re in.
                      </h3>
                      <p className="text-sm text-white/75">
                        Welcome to the inner circle. Your first intel drop arrives
                        within 24 hours. Check your inbox.
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="bg-white/5 backdrop-blur-xl border border-white/15 rounded-2xl p-6 md:p-7 space-y-4 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
                    >
                      <div className="mb-1">
                        <h3 className="text-base font-medium text-white mb-1">
                          Get the weekly AI intel drop
                        </h3>
                        <p className="text-[12px] text-white/60">
                          Platform reviews, affiliate alerts, and operator plays
                          — direct to your inbox. Free forever.
                        </p>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-white/60 mb-1.5 block">
                          What brings you here? *
                        </label>
                        <select
                          name="interest"
                          required
                          defaultValue=""
                          className={`${inputClass} appearance-none`}
                        >
                          <option value="" disabled style={{ background: "#141414" }}>
                            Pick one
                          </option>
                          {interestOptions.map((opt) => (
                            <option key={opt} value={opt} style={{ background: "#141414" }}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] uppercase tracking-widest text-white/60 mb-1.5 block">
                            Name *
                          </label>
                          <input
                            name="name"
                            required
                            placeholder="Your name"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-widest text-white/60 mb-1.5 block">
                            Email *
                          </label>
                          <input
                            name="email"
                            type="email"
                            required
                            placeholder="you@email.com"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] hover:from-[#B8941E] hover:to-[#D4AF37] text-[#0A0A0A] text-sm font-bold rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_8px_32px_rgba(212,175,55,0.35)]"
                      >
                        {status === "idle" && (
                          <>
                            Join The Club — Free
                            <ArrowRight
                              size={15}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </>
                        )}
                        {status === "sending" && "Sending..."}
                        {status === "error" && "Try again"}
                      </button>

                      <p className="text-[10px] text-white/50 text-center">
                        No spam. Unsubscribe anytime. Affiliate disclosures in every send.
                      </p>
                    </form>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Trust Metrics Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="container-tight mt-6 md:mt-8"
      >
        <div className="card-glass p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {trustMetrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="text-center"
              >
                <metric.icon size={18} className="mx-auto mb-3 text-[#D4AF37]/80" />
                <div className="text-2xl md:text-3xl font-semibold tracking-tight mb-1 text-white">
                  {metric.value}
                </div>
                <div className="text-[10px] text-white/45 uppercase tracking-widest">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
