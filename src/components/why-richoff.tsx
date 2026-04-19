"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, TrendingUp } from "lucide-react";

const pillars = [
  { icon: Sparkles, title: "Operator-run, not analyst-run", description: "Everyone behind RichOff AI is actively building with AI every day. We're not writing reports from the sidelines — we're testing tools in production." },
  { icon: Shield, title: "Transparent affiliate model", description: "We disclose every affiliate relationship. We never recommend a platform we haven't deployed ourselves. When a program isn't worth your click, we don't link it." },
  { icon: TrendingUp, title: "Compounding member value", description: "Higher tiers unlock higher-tier affiliate payouts, operator referrals, and direct team access. Members compound. Free readers stay informed." },
];

export default function WhyRichoff() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-[#0F0F0F]">
      <div className="section-divider mb-20" />
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">WHY RICHOFF AI</p>
            <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight mb-6 text-white leading-[1.15]">
              There are a thousand AI newsletters.
              <br />
              <span className="text-[#D4AF37]">Only one pays you back.</span>
            </h2>
            <p className="text-[15px] text-white/65 leading-relaxed mb-5">
              Most AI media is a funnel into someone else&apos;s course. We built the opposite: a platform where education, curation, and affiliate economics compound in the same member loop.
            </p>
            <p className="text-[15px] text-white/65 leading-relaxed mb-8">
              If you&apos;re going to spend time understanding AI anyway, the time should make you money. That&apos;s the whole pitch.
            </p>

            <div className="border-l-2 border-[#D4AF37]/50 pl-6 mb-8">
              <p className="text-lg text-white/80 italic leading-relaxed">
                &ldquo;The gap between people who use AI and people who get rich from AI is about six months of disciplined learning. This is the room for that six months.&rdquo;
              </p>
              <p className="text-[12px] text-white/45 mt-2 uppercase tracking-widest">— RichOff AI</p>
            </div>

            <Link href="/membership" className="group inline-flex items-center gap-3 px-7 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] hover:from-[#B8941E] hover:to-[#D4AF37] text-[#0A0A0A] font-bold rounded-full transition-all duration-300 shadow-[0_4px_16px_rgba(212,175,55,0.35)]">
              Become a Member
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <div className="flex flex-col gap-4">
            {pillars.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }} className="card-glass p-6 flex items-start gap-5 hover:border-[#D4AF37]/30 transition-all duration-500">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                  <p.icon size={22} className="text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-1.5 text-white">{p.title}</h3>
                  <p className="text-[13px] text-white/60 leading-relaxed">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
