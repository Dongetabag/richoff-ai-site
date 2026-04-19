"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, ArrowRight } from "lucide-react";

const tiers = [
  { name: "Free", price: "$0", period: "forever", tagline: "Weekly intel + public directory",
    features: ["Weekly AI Intel drops","Public Platforms directory","Free Academy intros","Public affiliate links","Community access (read-only)"],
    cta: "Start Free", ctaHref: "/contact", featured: false },
  { name: "Operator", price: "$29", period: "/month", tagline: "Everything to go from curious to compounding",
    features: ["Everything in Free","Full Academy access","Operator Playbooks (templates + workflows)","Private community + live Q&A","Higher-tier affiliate payouts","Monthly office hours with RichOff AI team"],
    cta: "Become an Operator", ctaHref: "/contact", featured: true },
  { name: "Insider", price: "$199", period: "/month", tagline: "For serious operators building AI-leveraged businesses",
    features: ["Everything in Operator","Top-tier affiliate payouts + exclusive access","Direct line to team (Atlas, Aura, Simeon)","Case-study co-publishing","Priority on new platform betas","Quarterly private operator summit"],
    cta: "Apply for Insider", ctaHref: "/contact", featured: false },
];

export default function MembershipTiers() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <section id="donate" className="relative py-20 md:py-28 bg-[#0A0A0A] overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-[#D4AF37] opacity-10 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-[#F5E6A1] opacity-8 blur-[160px] rounded-full pointer-events-none" />

      <div className="container-tight relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D4AF37]/15 border border-[#D4AF37]/30 rounded-full text-[11px] uppercase tracking-widest text-[#D4AF37] mb-5">
            <Sparkles size={12} />
            Membership
          </span>
          <h2 className="text-[32px] md:text-[46px] font-normal tracking-tight text-white mb-5 leading-[1.08]">
            Three tiers. One <span className="gold-shine-text">compounding</span> membership.
          </h2>
          <p className="text-[15px] md:text-[16px] text-white/70 max-w-xl mx-auto leading-relaxed">
            Free gets you in with real intel. Operator unlocks the playbooks + partner payouts. Insider is for people building real AI-leveraged businesses — we bring them with us.
          </p>

          <div className="inline-flex items-center gap-1 p-1 bg-white/5 rounded-full mt-6 border border-white/10">
            {(["monthly", "annual"] as const).map((b) => (
              <button key={b} onClick={() => setBilling(b)} className={`px-4 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-widest transition-all ${billing === b ? "bg-[#D4AF37] text-[#0A0A0A]" : "text-white/60 hover:text-white"}`}>
                {b}{b === "annual" && <span className="ml-1 text-[10px] opacity-75">(save 20%)</span>}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay: 0.1 }} className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {tiers.map((t, i) => {
            const displayPrice = billing === "annual" && t.price !== "$0"
              ? `$${Math.round(Number(t.price.replace("$", "")) * 12 * 0.8)}`
              : t.price;
            const displayPeriod = billing === "annual" && t.price !== "$0" ? "/year" : t.period;
            return (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className={`relative p-7 md:p-8 rounded-2xl border flex flex-col ${t.featured ? "bg-gradient-to-b from-[#D4AF37]/15 to-[#0A0A0A] border-[#D4AF37]/50 shadow-[0_20px_60px_rgba(212,175,55,0.2)]" : "bg-white/3 border-white/10"}`}>
                {t.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] text-[#0A0A0A] rounded-full text-[10px] uppercase tracking-widest font-bold">Most Popular</div>
                )}
                <div className="mb-5">
                  <h3 className="text-xl font-semibold text-white tracking-tight mb-2">{t.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-[40px] font-normal text-white leading-none tracking-tight">{displayPrice}</span>
                    <span className="text-[13px] text-white/50">{displayPeriod}</span>
                  </div>
                  <p className="text-[13px] text-white/65 leading-relaxed">{t.tagline}</p>
                </div>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={14} className={`shrink-0 mt-1 ${t.featured ? "text-[#D4AF37]" : "text-[#F5E6A1]"}`} />
                      <span className="text-[13px] text-white/75 leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={t.ctaHref} className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all ${t.featured ? "bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] text-[#0A0A0A] hover:from-[#B8941E] hover:to-[#D4AF37] shadow-[0_4px_16px_rgba(212,175,55,0.35)]" : "bg-white/10 text-white hover:bg-white/15 border border-white/15"}`}>
                  {t.cta}
                  <ArrowRight size={14} />
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="text-[11px] text-white/40 text-center mt-10 max-w-xl mx-auto">
          All paid tiers are month-to-month. Cancel anytime. Affiliate earnings are yours — pay-through terms described in our Terms + Affiliate Disclosure.
        </p>
      </div>
    </section>
  );
}
