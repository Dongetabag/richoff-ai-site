"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Quote } from "lucide-react";

export default function AboutIntro() {
  return (
    <section id="story" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-14"
        >
          <span className="pill-ember mb-5">
            <Sparkles size={12} />
            WHY RICHOFF AI EXISTS
          </span>
          <h2 className="text-[28px] md:text-[44px] font-normal leading-[1.08] tracking-tight text-white mb-6">
            The AI revolution is the biggest wealth transfer of our lifetime.
            <span className="block text-[#D4AF37] mt-3">Most people are watching it happen on TikTok.</span>
          </h2>
          <p className="text-[16px] text-white/70 leading-relaxed max-w-2xl">
            RichOff AI exists for the people who&apos;d rather be operating than
            scrolling. We teach how AI platforms actually work, show the tools
            worth paying for, and — when an affiliate program is worth
            joining — we share the payouts with our members.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="img-card aspect-[3/4] relative overflow-hidden rounded-[18px] shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-[#D4AF37]/15">
              <Image
                src="/images/abstract-fusion.jpg"
                alt="Abstract AI fusion art"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] mb-1">
                  OUR PRINCIPLE
                </p>
                <p className="text-white text-xl font-medium tracking-tight leading-tight">
                  Educate. Equip. Monetize.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3 space-y-5 text-[15px] text-white/75 leading-relaxed"
          >
            <p>
              We&apos;re not a blog chasing clicks. We&apos;re not a course mill
              selling hype. RichOff AI is a global community for people serious
              about understanding AI — and the income models forming around it.
            </p>
            <p>
              <strong className="text-white">Every week we publish intel on the platforms that matter.</strong>{" "}
              Meeting tools. Team collaboration. Agent frameworks. Content
              engines. Image, video, voice. Vertical SaaS being reinvented by
              AI. We cover them, we use them, and we tell you which ones we&apos;d
              put our own money on.
            </p>
            <p>
              <strong className="text-white">When a platform offers a strong affiliate program, we share it.</strong>{" "}
              Members get higher-tier payouts, operator playbooks, and case
              studies on what&apos;s actually working right now.
            </p>
            <p className="text-[#D4AF37] font-medium">
              RichOff AI is also proof that one operator plus the right AI stack
              can build a global business. The site you&apos;re on was designed
              by our partner agency Eleven Views in hours, not weeks.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="card-ember p-8 md:p-12 relative overflow-hidden"
        >
          <Quote size={80} className="absolute -top-4 -left-2 text-[#D4AF37]/10" strokeWidth={1} />
          <div className="relative max-w-3xl">
            <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] mb-4">FOUNDING PRINCIPLE</p>
            <blockquote className="text-[20px] md:text-[26px] font-normal leading-[1.35] tracking-tight text-white mb-6">
              &ldquo;The people who actually get rich off AI won&apos;t be the
              loudest voices on Twitter. They&apos;ll be the ones who understood
              the platforms first, used the tools sooner, and moved when the
              window was open. This is the room for them.&rdquo;
            </blockquote>
            <cite className="not-italic text-[13px] text-white/55">— RichOff AI, Founding Memo</cite>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
