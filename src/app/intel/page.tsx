import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import Link from "next/link";
import { Newspaper, Mail, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "News, milestones, and stories from RichOff AI — Global fire relief nonprofit updates from the field.",
  alternates: { canonical: "/intel" },
  keywords: [
    "RichOff AI news",
    "Global fire relief updates",
    "RichOff AI milestones",
  ],
};

export default function NewsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="News & Updates"
          title="From the"
          highlight="field."
          subtitle="Milestones, stories, and updates from RichOff AI's work in Global. The newsroom is launching soon."
        />

        <section className="py-20 md:py-24">
          <div className="container-tight max-w-3xl mx-auto">
            <div className="card-ember p-8 md:p-12 text-center">
              <Newspaper size={40} className="mx-auto mb-5 text-[#D4AF37]" />
              <h2 className="text-[24px] md:text-[32px] font-normal tracking-tight text-[#F5F5F5] mb-4 leading-[1.2]">
                The newsroom is launching soon.
              </h2>
              <p className="text-[15px] text-[#F5F5F5]/72 leading-relaxed mb-6 max-w-xl mx-auto">
                Once our for-profit is confirmed and our first fiscal year closes,
                we&apos;ll publish regular field updates here — stories from
                families we&apos;ve supported, community events, donor spotlights,
                and partnership milestones.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4AF37] hover:bg-[#B8941E] text-white font-semibold rounded-full transition-all duration-300"
                >
                  <Mail size={15} />
                  Subscribe for Updates
                </Link>
                <Link
                  href="/press"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/60 border border-[#F5F5F5]/10 hover:bg-white/90 text-[#F5F5F5] font-semibold rounded-full transition-all duration-300"
                >
                  Press & Media Kit
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-[12px] uppercase tracking-widest text-[#8B6914] mb-3 font-semibold">
                FOLLOW ALONG
              </p>
              <p className="text-[13px] text-[#F5F5F5]/55 max-w-md mx-auto leading-relaxed">
                Social profiles launch alongside our first press outreach. Until
                then, email is the best way to stay in the loop on the
                mission.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
