import type { MetadataRoute } from "next";

const BASE = "https://www.psitta.co.kr";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: BASE, lastModified, changeFrequency: "monthly", priority: 1 },
    ...["quaker", "conure", "caique", "cockatoo"].map((slug) => ({
      url: `${BASE}/services/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
