import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://leproductengineer.web.app/", changeFrequency: "weekly", priority: 1 },
    { url: "https://leproductengineer.web.app/masterclass/", changeFrequency: "weekly", priority: 0.8 },
  ];
}
