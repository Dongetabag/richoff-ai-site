"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, ArrowRight } from "lucide-react";

export default function IncomeCalculator() {
  const [referrals, setReferrals] = useState(10);
  const [avgPayout, setAvgPayout] = useState(35);

  const monthly = useMemo(() => referrals * avgPayout, [referrals, avgPayout]);
  const yearly = monthly * 12;

  return (
    <section id="impact" className="relative py-20 md:py-28 bg-[#0F0F0F]">
      <div className="container-tight">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }} className="text-center mb-14">
          <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">REAL NUMBERS</p>
          <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight mb-4 text-white max-w-2xl mx-auto leading-[1.15]">
            What residual AI affiliate income actually looks like.
          </h2>
          <p className="text-[15px] text-white/55 max-w-lg mx-auto">
            Adjust the sliders to model your conservative monthly income. Real members beat these numbers.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay: 0.1 }} className="card-light p-8 md:p-12 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-7">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-white/55 mb-3 block font-semibold">Active referrals / month</label>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-[44px] font-normal text-[#D4AF37] leading-none tracking-tight">{referrals}</span>
                  <span className="text-[13px] text-white/50">people</span>
                </div>
                <input type="range" min={1} max={500} step={1} value={referrals} onChange={(e) => setReferrals(Number(e.target.value))} className="w-full h-2 bg-white/8 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#D4AF37]" />
                <div className="flex justify-between mt-2 text-[10px] uppercase tracking-widest text-white/35">
                  <span>1</span><span>500</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-white/55 mb-3 block font-semibold">Average affiliate payout / referral</label>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-[44px] font-normal text-[#D4AF37] leading-none tracking-tight">${avgPayout}</span>
                  <span className="text-[13px] text-white/50">per conversion</span>
                </div>
                <input type="range" min={5} max={200} step={5} value={avgPayout} onChange={(e) => setAvgPayout(Number(e.target.value))} className="w-full h-2 bg-white/8 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#D4AF37]" />
                <div className="flex justify-between mt-2 text-[10px] uppercase tracking-widest text-white/35">
                  <span>$5</span><span>$200</span>
                </div>
              </div>
            </div>

            <div className="card-ember p-6 md:p-8">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles size={16} className="text-[#D4AF37]" />
                <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">YOUR PROJECTED INCOME</p>
              </div>
              <div className="space-y-5">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/55 mb-1">Monthly</p>
                  <p className="text-[48px] md:text-[56px] font-normal text-white leading-none tracking-tight">${monthly.toLocaleString()}</p>
                </div>
                <div className="border-t border-[#D4AF37]/15 pt-5">
                  <p className="text-[10px] uppercase tracking-widest text-white/55 mb-1">Yearly</p>
                  <p className="text-[32px] md:text-[38px] font-normal text-[#F5E6A1] leading-none tracking-tight">${yearly.toLocaleString()}</p>
                </div>
                <div className="pt-4 border-t border-[#D4AF37]/15">
                  <div className="flex items-center gap-2 text-[12px] text-white/60">
                    <TrendingUp size={13} className="text-[#D4AF37]" />
                    <span>Residual — the number compounds while you sleep.</span>
                  </div>
                </div>
              </div>
              <a href="/membership" className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] text-[#0A0A0A] font-bold rounded-full transition-all shadow-[0_4px_16px_rgba(212,175,55,0.35)]">
                Unlock higher payouts
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <p className="text-[11px] text-white/40 text-center mt-8">
            Disclosure: these projections are illustrative. Real affiliate income depends on audience, traffic, and program conversion rates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
