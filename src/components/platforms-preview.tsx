"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

const categories = [
  { label: "Meeting & video AI", name: "Granola · Fathom · Otter · Fireflies", image: "/images/neon-glow.jpg" },
  { label: "Team collaboration", name: "Notion AI · Slack AI · Monday · Asana", image: "/images/minimalist-pixel.jpg" },
  { label: "AI agents & automation", name: "n8n · Zapier · Make · Retool", image: "/images/glitch-art.jpg" },
  { label: "Content & creative", name: "Midjourney · Runway · ElevenLabs · Suno", image: "/images/painterly.jpg" },
];

export default function PlatformsPreview() {
  return (
    <section className="py-20 md:py-24 bg-[#0F0F0F]">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-12"
        >
          <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">
            THE PLATFORMS WE COVER
          </p>
          <h2 className="text-[28px] md:text-[40px] font-normal leading-[1.1] tracking-tight text-white mb-5">
            Four categories. 100+ platforms.
            <span className="block text-[#D4AF37] mt-2">One curated source of truth.</span>
          </h2>
          <p className="text-[15px] text-white/65 leading-relaxed max-w-2xl">
            We track the AI platforms shaping real workflows today — and the
            affiliate programs worth paying attention to. No hype. No listicles.
            Just the tools your business can compound on.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {categories.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-light overflow-hidden group hover:border-[#D4AF37]/30 transition-all"
            >
              <div className="img-card aspect-[3/4] relative">
                <Image src={c.image} alt={c.label} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#D4AF37]/90 backdrop-blur-sm rounded-full">
                  <span className="text-[9px] uppercase tracking-widest text-[#0A0A0A] font-bold">CATEGORY</span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] mb-2">{c.label}</p>
                <p className="text-[13px] text-white/75 leading-relaxed">{c.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/platforms"
            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] hover:from-[#B8941E] hover:to-[#D4AF37] text-[#0A0A0A] font-bold rounded-full transition-all duration-300 shadow-[0_4px_16px_rgba(212,175,55,0.35)]"
          >
            <Zap size={16} />
            Browse All Platforms
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
