"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Clock, Sparkles, Users, Rocket } from "lucide-react";

const paths = [
  { icon: Sparkles, iconColor: "text-[#D4AF37]", iconBg: "bg-[#D4AF37]/12", title: "I want to join", desc: "Free tier gets weekly intel, the public directory, and Academy intros. No credit card, no spam.", cta: "Join Free", message: "I'd like to join the free RichOff AI tier", ctaColor: "bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] hover:from-[#B8941E] hover:to-[#D4AF37] text-[#0A0A0A]" },
  { icon: Rocket, iconColor: "text-[#F5E6A1]", iconBg: "bg-[#F5E6A1]/12", title: "I want a paid membership", desc: "Operator or Insider tier. Full Academy, playbooks, affiliate payouts, direct team access.", cta: "Pick a Tier", message: "I'd like to upgrade to a paid RichOff AI membership", ctaColor: "bg-white/10 hover:bg-white/15 text-white border border-white/15" },
  { icon: Users, iconColor: "text-[#D4AF37]", iconBg: "bg-[#D4AF37]/12", title: "I'm a platform / partner", desc: "AI tool company, affiliate program, content partner, or agency looking to work with us — let's talk.", cta: "Start a Conversation", message: "I represent a platform / partner interested in working with RichOff AI", ctaColor: "bg-white/10 hover:bg-white/15 text-white border border-white/15" },
];

export default function ContactForm() {
  return (
    <section id="contact" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="section-divider mb-20" />
      <div className="container-tight">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
          <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">GET IN TOUCH</p>
          <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight mb-4 text-white">
            Three paths in. All of them go somewhere.
          </h2>
          <p className="text-[15px] text-white/55 max-w-lg mx-auto">
            Pick the one that fits what you&apos;re here for. We respond within 24 hours — usually much faster.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-14">
          {paths.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="card-light p-7 flex flex-col">
              <div className={`w-12 h-12 rounded-xl ${p.iconBg} flex items-center justify-center mb-5`}>
                <p.icon size={22} className={p.iconColor} />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-[13px] text-white/60 leading-relaxed mb-6 flex-1">{p.desc}</p>
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-chat", { detail: { message: p.message } }))} className={`w-full px-6 py-3 rounded-full text-sm font-semibold text-center transition-all duration-300 ${p.ctaColor}`}>
                {p.cta}
                <ArrowRight size={14} className="inline ml-1.5" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="card-glass p-7 md:p-8 grid md:grid-cols-3 gap-6 md:gap-4 items-center max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0"><Mail size={18} className="text-[#D4AF37]" /></div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/45 mb-0.5">Email</p>
              <a href="mailto:contact@richoffai.com" className="text-[13px] font-medium text-white hover:text-[#D4AF37] transition-colors">contact@richoffai.com</a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0"><Sparkles size={18} className="text-[#D4AF37]" /></div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/45 mb-0.5">Team Chat</p>
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-chat"))} className="text-[13px] font-medium text-white hover:text-[#D4AF37] transition-colors">Chat with Atlas, Aura, or Simeon</button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#A5D6A7]/10 flex items-center justify-center shrink-0"><Clock size={18} className="text-[#A5D6A7]" /></div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/45 mb-0.5">Response</p>
              <p className="text-[13px] font-medium text-white">Within 24 hours · Global</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
