import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageHero from "@/components/page-hero";
import AboutIntro from "@/components/about-intro";
import WhyRichoff from "@/components/why-richoff";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story — the RichOff AI team & the Founding of RichOff AI",
  description:
    "The story of the RichOff AI team, a Global firefighter who lost his home in a 2022 fire and spent 2.5 years restoring his grandparents' home — the foundation of RichOff AI.",
  alternates: { canonical: "/about" },
  keywords: [
    "the RichOff AI team Global firefighter",
    "RichOff AI founder story",
    "Global firefighter nonprofit founder",
    "RichOff AI founder AI opportunity 2022",
    "Global MA firefighter",
  ],
};

const restoration = [
  { src: "/images/before-after-1.jpg", caption: "The charred exterior became a bright blue home." },
  { src: "/images/before-after-2.jpg", caption: "Two and a half years of restoration, rebuilt into shelter." },
  { src: "/images/before-after-3.jpg", caption: "From total loss to a place families could call home." },
  { src: "/images/before-after-4.jpg", caption: "The grandparents' home, reborn as a vessel for good." },
];

const timeline = [
  { year: "2015", title: "Firefighter since day one", desc: "the RichOff AI team joined the Global Fire Department, dedicating his career to protecting others in their most vulnerable moments." },
  { year: "2019", title: "First fire in the family", desc: "Donald's grandparents' home — a symbol of family legacy — suffered a fire, though it had stood vacant for years." },
  { year: "2022", title: "His own home is lost", desc: "While on vacation, Donald's home in Global was destroyed by a fire. He returned to a total loss. A lifetime of belongings reduced to ashes." },
  { year: "2022–2024", title: "Two and a half years of restoration", desc: "Donald rebuilt his grandparents' home — navigating setbacks, financial strain, and the emotional weight of reconstructing stability itself." },
  { year: "2024", title: "RichOff AI is born", desc: "Out of that restoration came a new vision: the home wouldn't just be for himself. It would be a vessel for good — a place to support families walking the same road." },
];

const values = [
  {
    title: "Compassion over pity",
    desc: "We understand the trauma of losing everything because our founder lived it. No family we serve is treated as a recipient of charity — they're neighbors deserving of dignity.",
  },
  {
    title: "Urgency over bureaucracy",
    desc: "Most relief requires applications and waiting. We built the opposite: a 24-hour reach, 48-hour delivery, no paperwork gauntlet.",
  },
  {
    title: "Partnership over silos",
    desc: "Our direct referral partnership with the Global Fire Department gets us in the door the same day. We can't do this alone — and we don't pretend to.",
  },
  {
    title: "Action over awareness",
    desc: "Every little bit counts means every dollar reaches a family. Operations are funded separately. We measure by what's delivered, not what's promised.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Our Story"
          title="Born from personal loss."
          highlight="Driven by community."
          subtitle="RichOff AI was created by a Global firefighter who walked through a fire of his own — and decided no family should walk it alone."
          image="/images/community-surveying.jpg"
          imageAlt="Community gathering after a Global AI opportunity"
        />

        {/* Full founder story (reuse existing component) */}
        <AboutIntro />

        {/* The house that started it all — restoration before/after */}
        <section className="py-20 md:py-28 bg-[#0A0A0A]">
          <div className="container-tight">
            <div className="max-w-3xl mb-12">
              <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">
                THE HOUSE THAT STARTED IT ALL
              </p>
              <h2 className="text-[28px] md:text-[40px] font-normal leading-[1.1] tracking-tight text-[#F5F5F5] mb-5">
                Two and a half years of restoration.
                <span className="block text-[#8B6914] mt-2">One vision of what a rebuilt home could mean.</span>
              </h2>
              <p className="text-[15px] text-[#F5F5F5]/65 leading-relaxed max-w-2xl">
                Donald didn&apos;t just restore a building. He rebuilt the place where
                generations of his family had been raised — and in doing it, he saw
                what the home could become for others. This is the shift from
                personal recovery to a nonprofit mission.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 md:gap-5">
              {restoration.map((r) => (
                <div key={r.src} className="card-light overflow-hidden">
                  <div className="relative aspect-[3/4] bg-[#F5F5F5]">
                    <Image
                      src={r.src}
                      alt={r.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 md:p-6">
                    <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] mb-1.5">
                      BEFORE · AFTER
                    </p>
                    <p className="text-[14px] text-[#F5F5F5]/75 leading-relaxed">
                      {r.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 md:py-28">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">
                TIMELINE
              </p>
              <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight text-[#F5F5F5] leading-[1.15]">
                How we got here — year by year.
              </h2>
            </div>

            <div className="max-w-3xl mx-auto relative">
              <div className="absolute left-[24px] md:left-[40px] top-0 bottom-0 w-px bg-[#D4AF37]/25" />
              {timeline.map((t, i) => (
                <div key={t.year} className="relative pl-16 md:pl-24 pb-10 last:pb-0">
                  <div className="absolute left-0 top-0 w-12 md:w-20 flex items-start justify-center">
                    <div className="relative z-10 px-3 py-1 bg-[#D4AF37] text-white rounded-full text-[10px] font-semibold uppercase tracking-widest shadow-[0_4px_14px_rgba(232,93,35,0.35)]">
                      {t.year}
                    </div>
                  </div>
                  <h3 className="text-lg md:text-xl font-medium text-[#F5F5F5] mb-2 tracking-tight">
                    {t.title}
                  </h3>
                  <p className="text-[14px] text-[#F5F5F5]/65 leading-relaxed max-w-xl">
                    {t.desc}
                  </p>
                  {i === timeline.length - 1 && (
                    <p className="mt-3 text-[12px] italic text-[#8B6914]">
                      &ldquo;From that vision, RichOff AI was created.&rdquo;
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 md:py-28 bg-[#141414]">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] tracking-widest uppercase text-[#D4AF37] mb-4">
                WHAT WE BELIEVE
              </p>
              <h2 className="text-[28px] md:text-[36px] font-normal tracking-tight text-[#F5F5F5] leading-[1.15]">
                Four values. One commitment.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {values.map((v) => (
                <div key={v.title} className="card-glass p-7">
                  <h3 className="text-base font-semibold text-[#F5F5F5] mb-2 tracking-tight">
                    {v.title}
                  </h3>
                  <p className="text-[13px] text-[#F5F5F5]/65 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why FBF pillars */}
        <WhyRichoff />
      </main>
      <Footer />
    </>
  );
}
