"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Compass, BookOpen, Zap, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  { number: "01", icon: Compass, title: "Discover", detail: "Free for everyone", description: "Open the Platforms directory. Filter by category. Every listing includes our honest take and the affiliate program if one exists." },
  { number: "02", icon: BookOpen, title: "Learn", detail: "Free tier gets weekly intel", description: "Work through Academy paths on the platforms relevant to your workflow. Subscribe to Intel — weekly updates on new releases and operator plays." },
  { number: "03", icon: Zap, title: "Implement", detail: "Membership required", description: "Paid members unlock operator playbooks — copy-paste templates, workflows, prompts tested in production. Go from 'I should try this' to 'it's running' in a day." },
  { number: "04", icon: TrendingUp, title: "Monetize", detail: "Transparent payout structure", description: "Share the tools you trust. RichOff AI members get higher-tier affiliate payouts on partner programs and access to operator referrals." },
];

export default function HowItWorks() {
  return (
    <section id="process" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="section-divider mb-20" />
      <div className="container-tight">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">HOW IT WORKS</p>
          <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight mb-4 text-white">
            Discover · Learn · Implement · Monetize
          </h2>
          <p className="text-[15px] text-white/55 max-w-lg mx-auto">
            A four-step loop that turns passive AI curiosity into real operator income. Members compound across it every week.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-3">
          {steps.map((step, i) => (
            <motion.div key={step.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.1 }} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+32px)] right-[-12px] h-px bg-[#D4AF37]/25 z-0" />
              )}
              <div className="card-glass p-6 md:p-7 h-full flex flex-col hover:border-[#D4AF37]/30 transition-all duration-500 relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[32px] font-light text-[#D4AF37]/30 leading-none tracking-tight">{step.number}</span>
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center">
                    <step.icon size={20} className="text-[#D4AF37]" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white leading-snug">{step.title}</h3>
                <p className="text-[13px] text-white/55 leading-relaxed flex-1">{step.description}</p>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="text-[10px] tracking-wider uppercase text-[#D4AF37] font-semibold">{step.detail}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="text-center mt-14">
          <Link href="/membership" className="group inline-flex items-center gap-3 px-7 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] hover:from-[#B8941E] hover:to-[#D4AF37] text-[#0A0A0A] font-bold rounded-full transition-all duration-300 shadow-[0_4px_16px_rgba(212,175,55,0.35)]">
            Start the loop
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
