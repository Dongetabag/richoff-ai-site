import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ChatWidget from "@/components/chatbot/chat-widget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://richoffai.com";
const SITE_NAME = "RichOff AI";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RichOff AI | The AI Education & Affiliate Platform",
    template: "%s | RichOff AI",
  },
  description:
    "RichOff AI is the global education platform for people who want to understand how AI platforms work, stay ahead of AI updates, and build real income streams from AI tools. Designed by Eleven Views.",
  keywords: [
    // Core brand
    "RichOff AI",
    "Rich Off AI",
    "AI education platform",
    "AI affiliate marketing",
    "AI monetization",
    "AI income platform",
    // Intent — learning
    "learn AI platforms",
    "AI tools reviews",
    "AI for entrepreneurs",
    "AI side income",
    "how to use AI for business",
    "AI agents for solopreneurs",
    "AI operator training",
    // Intent — products
    "best AI meeting tools",
    "AI team collaboration platforms",
    "AI affiliate programs",
    "AI tool directory",
    "AI platform updates",
    // Designed-by positioning
    "Eleven Views AI site",
    "AI sales funnel template",
  ],
  authors: [{ name: "RichOff AI", url: SITE_URL }],
  creator: "RichOff AI",
  publisher: "RichOff AI",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "RichOff AI | The AI Education & Affiliate Platform",
    description:
      "Learn how AI platforms work. Stay ahead of AI updates. Build real income from AI tools. The education-first AI monetization platform — designed by Eleven Views.",
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    images: [
      { url: "/logo.png", width: 512, height: 512, alt: "RichOff AI logo" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RichOff AI | AI Education + Monetization",
    description:
      "The platform teaching people how to make money with AI — through real education, curated tools, and a transparent affiliate model.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0A0A0A",
};

// Structured data — Organization, EducationalOrganization, WebSite
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "EducationalOrganization"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "RichOff AI",
      alternateName: "Rich Off AI",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE_URL}/logo.png`,
      description:
        "RichOff AI is a global education and affiliate platform helping people understand AI platforms, follow AI updates, and build real income from AI tools.",
      foundingDate: "2026",
      email: "contact@richoffai.com",
      knowsAbout: [
        "Artificial Intelligence",
        "AI Affiliate Marketing",
        "AI Agents",
        "AI for Entrepreneurs",
        "AI Tool Reviews",
        "AI Monetization",
      ],
      areaServed: "Worldwide",
      slogan: "Educate. Equip. Monetize.",
      sameAs: [],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: "AI education and affiliate platform.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/academy#education`,
      name: "AI Education & Operator Training",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      description:
        "Curriculum teaching aspiring AI operators how platforms work, how to evaluate new tools, and how to build monetized AI workflows.",
      serviceType: "AI education",
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/platforms#affiliate-directory`,
      name: "Curated AI Platform Directory",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      description:
        "Independently reviewed and transparently affiliated directory of AI meeting platforms, team collaboration tools, and monetization engines.",
      serviceType: "Product directory",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="canonical" href={SITE_URL} />
      </head>
      <body className="bg-[#0A0A0A] text-[#F5F5F5] antialiased">
        <Script
          id="structured-data-org"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
