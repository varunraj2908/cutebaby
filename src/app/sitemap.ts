import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about"].map((p) => ({ url: `${siteConfig.url}${p}`, lastModified: new Date() }));
}
