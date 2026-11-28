import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/services/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SEO_CONFIG.siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
