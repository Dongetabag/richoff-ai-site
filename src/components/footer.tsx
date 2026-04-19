"use client";

import { Sparkles, Globe, Mail } from "lucide-react";
import Image from "next/image";

const learnLinks = [
  { label: "AI Academy", href: "/academy" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "AI Intel Blog", href: "/intel" },
  { label: "Case Studies", href: "/case-studies" },
];

const productLinks = [
  { label: "Platform Directory", href: "/platforms" },
  { label: "Membership Tiers", href: "/membership" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const orgLinks = [
  { label: "About RichOff AI", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Press & Media Kit", href: "/press" },
  { label: "For Creators", href: "/for-whom" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Affiliate Disclosure", href: "/terms#affiliate" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-16 pb-8 bg-[#0A0A0A] border-t border-[#F5F5F5]/6" role="contentinfo">
      <div className="container-tight">
        <div className="grid md:grid-cols-5 gap-10 md:gap-8 mb-14">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Image
                src="/logo.svg"
                alt="RichOff AI"
                width={36}
                height={36}
                className="rounded-md"
              />
              <h3 className="text-lg font-semibold tracking-tight text-[#F5F5F5]">
                RichOff <span className="text-[#D4AF37]">AI</span>
              </h3>
            </div>
            <p className="text-[13px] text-[#F5F5F5]/60 leading-relaxed mb-5 max-w-xs">
              The global AI education + affiliate platform. We teach people how
              AI actually works, review the platforms that matter, and share the
              income models forming around them.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[#F5F5F5]/45 mb-2">
              <Globe size={11} />
              <span>Global · Remote-first</span>
            </div>
            <a
              href="mailto:contact@richoffai.com"
              className="flex items-center gap-1.5 text-[11px] text-[#F5F5F5]/45 hover:text-[#D4AF37] transition-colors"
            >
              <Mail size={11} />
              <span>contact@richoffai.com</span>
            </a>
            <p className="text-[10px] text-[#F5F5F5]/30 mt-3 uppercase tracking-widest">
              Educate · Equip · Monetize
            </p>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest text-[#F5F5F5]/42 mb-4 font-semibold">
              Learn
            </h4>
            <ul className="space-y-2.5">
              {learnLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[13px] text-[#F5F5F5]/55 hover:text-[#D4AF37] transition-colors duration-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest text-[#F5F5F5]/42 mb-4 font-semibold">
              Products
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[13px] text-[#F5F5F5]/55 hover:text-[#D4AF37] transition-colors duration-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest text-[#F5F5F5]/42 mb-4 font-semibold">
              Organization
            </h4>
            <ul className="space-y-2.5">
              {orgLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[13px] text-[#F5F5F5]/55 hover:text-[#D4AF37] transition-colors duration-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card-ember px-6 py-6 md:px-10 md:py-7 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] mb-1.5">
              Join the inner circle
            </p>
            <h4 className="text-lg md:text-xl font-medium text-[#F5F5F5] tracking-tight">
              Weekly AI intel. Exclusive affiliate payouts. Operator playbooks.
            </h4>
          </div>
          <a
            href="/membership"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] hover:from-[#B8941E] hover:to-[#D4AF37] text-[#0A0A0A] text-sm font-bold rounded-full transition-all duration-300 shadow-[0_4px_16px_rgba(212,175,55,0.35)]"
          >
            <Sparkles size={14} />
            Become a Member
          </a>
        </div>

        <div className="border-t border-[#F5F5F5]/8 pt-6 pb-4">
          <ul className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-[11px] text-[#F5F5F5]/45 hover:text-[#F5F5F5]/80 transition-colors duration-300">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-[#F5F5F5]/35 text-center md:text-left">
            <p>&copy; {year} RichOff AI. All rights reserved.</p>
            <p className="mt-1 text-[10px] text-[#F5F5F5]/25">
              RichOff AI may earn affiliate commissions on platforms we
              recommend — we only recommend tools we&apos;ve tested and stand
              behind. See our Affiliate Disclosure.
            </p>
          </div>
          <a
            href="https://elevenviews.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-[#F5F5F5]/35 hover:text-[#D4AF37] transition-colors duration-300"
          >
            Designed by Eleven Views
          </a>
        </div>
      </div>
    </footer>
  );
}
