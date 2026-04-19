"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Platforms", href: "/platforms" },
  { label: "Academy", href: "/academy" },
  { label: "Intel", href: "/intel" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
];

const RIGHT_LINKS = [
  { label: "Contact", href: "/contact" },
];

function NavItem({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="group relative overflow-hidden inline-block"
      style={{ height: "16px" }}
    >
      <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
        <span className="text-[11px] leading-[16px] uppercase tracking-widest text-[#F5F5F5]/55 transition-colors duration-300 whitespace-nowrap">
          {label}
        </span>
        <span className="text-[11px] leading-[16px] uppercase tracking-widest text-[#D4AF37] whitespace-nowrap" aria-hidden>
          {label}
        </span>
      </div>
    </a>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/85 backdrop-blur-md border-b border-[#F5F5F5]/6">
      <nav className="container-tight">
        <div className="flex items-center justify-between h-[80px]">
          <div className="flex items-center gap-10">
            <a href="/" className="flex items-center gap-2.5 shrink-0">
              <Image
                src="/logo.svg"
                alt="RichOff AI"
                width={40}
                height={40}
                className="rounded-md"
                priority
              />
              <span className="text-[15px] font-semibold tracking-tight text-[#F5F5F5] hidden sm:inline">
                RichOff <span className="text-[#D4AF37]">AI</span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <NavItem key={link.href} label={link.label} href={link.href} />
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {RIGHT_LINKS.map((link) => (
              <NavItem key={link.href} label={link.label} href={link.href} />
            ))}
            <a
              href="/membership"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] hover:from-[#B8941E] hover:to-[#D4AF37] rounded-full text-[11px] uppercase tracking-widest text-[#0A0A0A] font-bold transition-all duration-300 shadow-[0_4px_16px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.55)]"
            >
              <Sparkles size={13} />
              Join The Club
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-[#F5F5F5]/70"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className="md:hidden overflow-hidden bg-[#0A0A0A] border-t border-[#F5F5F5]/8"
          >
            <div className="container-tight py-6 flex flex-col gap-4">
              {[...NAV_LINKS, ...RIGHT_LINKS].map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-[#F5F5F5]/65 hover:text-[#D4AF37] py-2 transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="/membership"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] rounded-full text-[11px] uppercase tracking-widest text-[#0A0A0A] font-bold transition-all duration-300 text-center"
              >
                <Sparkles size={13} />
                Join The Club
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
