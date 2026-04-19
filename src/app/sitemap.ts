import type { MetadataRoute } from "next";

const BASE_URL = "https://richoffai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { url: "", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/platforms", priority: 0.95, changeFrequency: "weekly" as const },
    { url: "/academy", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/how-it-works", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/for-whom", priority: 0.75, changeFrequency: "monthly" as const },
    { url: "/membership", priority: 0.95, changeFrequency: "weekly" as const },
    { url: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    { url: "/team", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/case-studies", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/press", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/faq", priority: 0.75, changeFrequency: "monthly" as const },
    { url: "/intel", priority: 0.9, changeFrequency: "daily" as const },
    { url: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { url: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { url: "/accessibility", priority: 0.3, changeFrequency: "yearly" as const },
    { url: "/refund-policy", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return pages.map((p) => ({
    url: `${BASE_URL}${p.url}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
