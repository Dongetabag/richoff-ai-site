"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, Pen, Code, Building, Rocket, Users, ArrowRight } from "lucide-react";

const groups = [
  { icon: Rocket, name: "Solopreneurs & Operators", stat: "Core audience", desc: "Running your own thing, want to compound by plugging AI into every workflow. This is the room for you.", image: "/images/abstract-fusion.jpg" },
  { icon: Pen, name: "Creators & Content Teams", stat: "Affiliate flywheel", desc: "Your audience trusts your recommendations. Plug into curated affiliate programs with higher-tier payouts.", image: "/images/painterly.jpg" },
  { icon: Code, name: "Developers Building With AI", stat: "Deep Academy tracks", desc: "Platform teardowns and integration notes that save you days of evaluation on every new tool.", image: "/images/glitch-art.jpg" },
  { icon: Briefcase, name: "Service Agencies", stat: "Operator playbooks", desc: "Stack AI tools into your client delivery. Members get white-label playbooks + agency-specific affiliate rates.", image: "/images/minimalist-pixel.jpg" },
  { icon: Building, name: "Enterprise AI Teams", stat: "Evaluation intel", desc: "Stay ahead of what's real vs what's hype. Insider tier gets pre-release platform access + enterprise negotiation support.", image: "/images/textured.jpg" },
  { icon: Users, name: "Anyone Curious", stat: "Free forever", desc: "Not building an empire — just want to understand what's actually happening in AI? The free tier is for you.", image: "/images/neon-glow.jpg" },
];

export default function ForWhom() {
  return (
    <section id="who" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="section-divider mb-20" />
      <div className="container-tight">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">WHO THIS IS FOR</p>
          <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight mb-4 text-white leading-[1.15]">
            Six kinds of people. One shared edge.
          </h2>
          <p className="text-[15px] text-white/55 max-w-xl mx-auto">
            RichOff AI isn&apos;t for the AI-curious who just want to watch. It&apos;s for people who want to be positioned when the window is open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g, i) => (
            <motion.div key={g.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }} className="card-light overflow-hidden group hover:border-[#D4AF37]/30 transition-all">
              <div className="img-card aspect-[4/3] relative">
                <Image src={g.image} alt={g.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0A0A0A]/80 backdrop-blur-sm rounded-full">
                  <g.icon size={12} className="text-[#D4AF37]" />
                  <span className="text-[10px] uppercase tracking-widest text-white font-semibold">{g.stat}</span>
                </div>
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-base font-semibold mb-2 text-white tracking-tight">{g.name}</h3>
                <p className="text-[13px] text-white/60 leading-relaxed">{g.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="text-center mt-14">
          <Link href="/for-whom" className="group inline-flex items-center gap-3 text-[13px] font-semibold text-[#D4AF37] hover:text-[#F5E6A1] transition-colors">
            See how each tier maps to member goals
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
