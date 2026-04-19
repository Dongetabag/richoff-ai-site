import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Users, Zap, Pen, Code, Video, ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Platform Directory — Curated Tools, Honest Reviews, Affiliate Picks",
  description:
    "The curated directory of AI platforms worth your time — meeting tools, team collaboration, agent frameworks, content engines. Honest reviews. Transparent affiliate disclosures. Updated weekly.",
  alternates: { canonical: "/platforms" },
  keywords: [
    "best AI platforms",
    "AI tool directory",
    "AI meeting platforms",
    "AI team collaboration tools",
    "AI agents and automation",
    "AI content tools",
    "AI affiliate programs",
    "RichOff AI directory",
  ],
};

const categories = [
  {
    icon: Video,
    title: "Meeting & Video AI",
    description: "Meeting recorders, AI note-takers, and video-first collaboration tools that turn every call into shareable, searchable, actionable output.",
    platforms: [
      { name: "Granola", tagline: "AI note-taker that writes like you do", status: "Affiliate partner", highlight: true },
      { name: "Fathom", tagline: "Unlimited free meeting recording + AI summaries", status: "Affiliate partner" },
      { name: "Otter.ai", tagline: "Transcription + meeting automation", status: "Affiliate partner" },
      { name: "Fireflies", tagline: "AI meeting assistant that auto-joins and summarizes", status: "Affiliate partner" },
      { name: "Read.ai", tagline: "Meeting intelligence + analytics", status: "Coming soon" },
    ],
    image: "/images/neon-glow.jpg",
  },
  {
    icon: Users,
    title: "Team Collaboration AI",
    description: "Workspace and collaboration tools with AI built-in — the platforms remote teams actually use every day.",
    platforms: [
      { name: "Notion AI", tagline: "AI-powered docs, wikis, and project management", status: "Affiliate partner", highlight: true },
      { name: "Slack AI", tagline: "Summarize channels, draft replies, search everything", status: "Affiliate partner" },
      { name: "Monday AI", tagline: "Work OS with AI blocks and automations", status: "Affiliate partner" },
      { name: "Asana AI Studio", tagline: "Intelligent workflow orchestration", status: "Partnership in progress" },
      { name: "Linear", tagline: "Fast project tracking with AI autofill", status: "Watchlist" },
    ],
    image: "/images/minimalist-pixel.jpg",
  },
  {
    icon: Zap,
    title: "AI Agents & Automation",
    description: "Tools to build, deploy, and orchestrate AI agents — from no-code workflow automation to full agent frameworks.",
    platforms: [
      { name: "n8n", tagline: "Open-source workflow automation with AI nodes", status: "Affiliate partner", highlight: true },
      { name: "Zapier", tagline: "Trigger anything, connect everything", status: "Affiliate partner" },
      { name: "Make", tagline: "Visual automation for complex workflows", status: "Affiliate partner" },
      { name: "Retool", tagline: "Internal tools + AI agents with low code", status: "Affiliate partner" },
      { name: "Lindy", tagline: "AI agents that work while you sleep", status: "Watchlist" },
    ],
    image: "/images/glitch-art.jpg",
  },
  {
    icon: Pen,
    title: "Content & Creative AI",
    description: "Image, video, voice, and writing tools — the AI-native creative stack replacing Adobe for a generation of operators.",
    platforms: [
      { name: "Midjourney", tagline: "The still-image gold standard", status: "Affiliate partner", highlight: true },
      { name: "Runway", tagline: "AI video generation + editing", status: "Affiliate partner" },
      { name: "ElevenLabs", tagline: "Voice cloning + text-to-speech", status: "Affiliate partner" },
      { name: "Suno", tagline: "AI music generation", status: "Affiliate partner" },
      { name: "Descript", tagline: "Edit video + audio by editing text", status: "Affiliate partner" },
    ],
    image: "/images/painterly.jpg",
  },
  {
    icon: Code,
    title: "AI Infrastructure & Dev Tools",
    description: "Agent frameworks, vector databases, inference providers — the stack AI builders use to ship production systems.",
    platforms: [
      { name: "Anthropic Claude", tagline: "Frontier model + Claude Code CLI", status: "No affiliate" },
      { name: "OpenAI", tagline: "GPT + DALL-E + o-series reasoning models", status: "No affiliate" },
      { name: "Vercel", tagline: "Deploy AI apps in seconds", status: "Affiliate partner" },
      { name: "Neon", tagline: "Serverless Postgres for AI apps", status: "Affiliate partner" },
      { name: "Cursor", tagline: "AI-first code editor", status: "Partnership in progress" },
    ],
    image: "/images/textured.jpg",
  },
  {
    icon: Sparkles,
    title: "Vertical AI SaaS",
    description: "AI-native SaaS reinventing specific industries — legal, healthcare, real estate, finance. High-ticket affiliate payouts.",
    platforms: [
      { name: "Harvey", tagline: "Legal AI assistant for law firms", status: "Enterprise affiliate" },
      { name: "Abridge", tagline: "Clinical conversations → structured notes", status: "Enterprise affiliate" },
      { name: "Roam", tagline: "Real estate AI for agents", status: "Watchlist" },
      { name: "Rogo", tagline: "AI for finance professionals", status: "Watchlist" },
      { name: "Hebbia", tagline: "Enterprise AI search + analysis", status: "Watchlist" },
    ],
    image: "/images/abstract-fusion.jpg",
  },
];

export default function PlatformsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Platform Directory"
          title="The AI platforms"
          highlight="worth your time."
          subtitle="Six categories. 100+ platforms. Every listing includes our honest take, the affiliate program if one exists, and the platforms we've deployed ourselves. Updated weekly."
          image="/images/neon-glow.jpg"
          imageAlt="Neon glow AI aesthetic"
        />

        {/* Disclosure banner */}
        <section className="py-8 bg-[#0F0F0F] border-b border-[#F5F5F5]/6">
          <div className="container-tight">
            <div className="max-w-4xl mx-auto flex items-start gap-4 text-[13px] text-white/65 leading-relaxed">
              <Sparkles size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
              <p>
                <strong className="text-white">Affiliate disclosure.</strong> Platforms tagged &ldquo;Affiliate partner&rdquo; means we earn a commission if you sign up through our links — this never costs you more. We only recommend tools we&apos;ve personally deployed. Platforms tagged &ldquo;No affiliate&rdquo; are listed because they&apos;re worth knowing about regardless.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        {categories.map((cat, catIdx) => (
          <section
            key={cat.title}
            className={`py-20 md:py-24 ${catIdx % 2 === 0 ? "bg-[#0A0A0A]" : "bg-[#0F0F0F]"}`}
            id={cat.title.toLowerCase().replace(/[^a-z]+/g, "-")}
          >
            <div className="container-tight">
              <div className="grid lg:grid-cols-3 gap-10 lg:gap-16 items-start">
                <div className="lg:col-span-1">
                  <div className="img-card aspect-[4/5] relative mb-6 border border-[#D4AF37]/15">
                    <Image src={cat.image} alt={cat.title} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 to-transparent" />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                      <cat.icon size={20} className="text-[#D4AF37]" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-medium text-white tracking-tight">{cat.title}</h2>
                  </div>
                  <p className="text-[14px] text-white/65 leading-relaxed">{cat.description}</p>
                </div>

                <div className="lg:col-span-2 space-y-3">
                  {cat.platforms.map((p) => (
                    <div
                      key={p.name}
                      className={`card-light p-5 md:p-6 flex items-start justify-between gap-4 hover:border-[#D4AF37]/30 transition-all ${p.highlight ? "border-[#D4AF37]/30" : ""}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1.5">
                          <h3 className="text-base md:text-lg font-semibold text-white tracking-tight">{p.name}</h3>
                          {p.highlight && (
                            <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] text-[#0A0A0A] rounded-full font-bold">Editor&apos;s Pick</span>
                          )}
                        </div>
                        <p className="text-[13px] text-white/60 leading-relaxed mb-2">{p.tagline}</p>
                        <span className={`text-[10px] uppercase tracking-widest font-semibold ${p.status.includes("partner") ? "text-[#D4AF37]" : p.status === "Coming soon" ? "text-[#F5E6A1]" : "text-white/40"}`}>
                          {p.status}
                        </span>
                      </div>
                      <button className="shrink-0 inline-flex items-center gap-1 px-4 py-2 bg-white/5 hover:bg-[#D4AF37]/10 border border-white/10 hover:border-[#D4AF37]/40 rounded-full text-[11px] uppercase tracking-widest text-white/70 hover:text-[#D4AF37] transition-all">
                        View
                        <ExternalLink size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-20 bg-[#0A0A0A] border-t border-[#F5F5F5]/6">
          <div className="container-tight text-center max-w-2xl mx-auto">
            <Sparkles size={32} className="mx-auto mb-5 text-[#D4AF37]" />
            <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight text-white mb-5 leading-[1.15]">
              Members get higher-tier payouts on these programs.
            </h2>
            <p className="text-[15px] text-white/65 mb-8">
              Paid RichOff AI tiers unlock higher-tier affiliate commissions, exclusive promo codes, and early access to new platform partnerships.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/membership" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#F5E6A1] text-[#0A0A0A] font-bold rounded-full shadow-[0_4px_16px_rgba(212,175,55,0.35)]">
                <Sparkles size={15} />
                See Membership Tiers
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 border border-white/15 text-white font-semibold rounded-full hover:bg-white/15 transition-all">
                Suggest a platform
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
