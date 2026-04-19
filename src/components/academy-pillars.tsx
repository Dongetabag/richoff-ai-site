"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Zap, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

const pillars = [
  {
    icon: BookOpen,
    label: "AI ACADEMY",
    title: "Understand the platforms. Master the workflows.",
    description: "Structured learning paths for AI meeting tools, agent frameworks, content engines, and the AI stack serious operators use today.",
    bullets: [
      "Platform-by-platform deep dives (not generic AI theory)",
      "Live teardowns of new model releases and tools",
      "Operator playbooks — templates you can paste into your workflow",
      "Community access — ask real operators, not forums",
    ],
    stat: "Weekly drops",
    image: "/images/painterly.jpg",
    cta: "Explore the Academy",
    ctaHref: "/academy",
  },
  {
    icon: Sparkles,
    label: "MONETIZATION ENGINE",
    title: "Earn with the platforms you're already using.",
    description: "We vet the affiliate programs. We track conversion rates. When a program is worth your attention, members get higher payouts, exclusive codes, and operator referrals.",
    bullets: [
      "Curated affiliate stack — no garbage programs",
      "Higher-tier payouts for RichOff AI members",
      "Attribution tracking + payout transparency",
      "Case studies of what's actually converting",
    ],
    stat: "Transparent payouts",
    image: "/images/textured.jpg",
    cta: "See Membership Tiers",
    ctaHref: "/membership",
  },
];

export default function AcademyPillars() {
  return (
    <section id="services" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-16"
        >
          <div className="max-w-xl">
            <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">HOW WE HELP</p>
            <h2 className="text-[28px] md:text-[40px] font-normal leading-[1.1] tracking-tight text-white">
              Two engines. One mission: put AI income in your pocket.
            </h2>
          </div>
          <Link href="/membership" className="pill hidden md:inline-flex hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-colors">
            BECOME A MEMBER
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group card-light overflow-hidden flex flex-col hover:border-[#D4AF37]/30 transition-all"
            >
              <div className="img-card aspect-[4/3] relative">
                <Image src={pillar.image} alt={pillar.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/10 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0A0A0A]/80 backdrop-blur-sm rounded-full text-[10px] font-semibold uppercase tracking-widest text-white">
                    <pillar.icon size={11} className="text-[#D4AF37]" />
                    {pillar.label}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] rounded-full shadow-[0_4px_14px_rgba(212,175,55,0.45)]">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#0A0A0A]">{pillar.stat}</span>
                </div>
              </div>
              <div className="p-7 md:p-8 flex flex-col flex-1">
                <h3 className="text-xl md:text-[22px] font-medium text-white mb-3 tracking-tight">{pillar.title}</h3>
                <p className="text-[14px] text-white/65 leading-relaxed mb-5">{pillar.description}</p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {pillar.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="text-[13px] text-white/72 leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
                <Link href={pillar.ctaHref} className="group/btn inline-flex items-center gap-2 self-start text-[13px] font-semibold text-[#D4AF37] hover:text-[#F5E6A1] transition-colors">
                  {pillar.cta}
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-ember p-8 md:p-10 flex flex-col md:flex-row items-start gap-6"
        >
          <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 flex items-center justify-center shrink-0">
            <Zap size={22} className="text-[#D4AF37]" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-1">OUR COMMITMENT</p>
            <h3 className="text-lg font-medium text-white mb-2">Education first. Affiliate second. Always transparent.</h3>
            <p className="text-[15px] text-white/65 leading-relaxed max-w-2xl">
              We will never recommend a platform we haven&apos;t personally deployed. We disclose every affiliate relationship. When we&apos;re paid to feature something, it&apos;s labeled. Trust is the entire product.
            </p>
          </div>
          <Link href="/platforms" className="group shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white text-sm font-medium rounded-full transition-all duration-300">
            See the stack
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
