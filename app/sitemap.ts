import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/loans", "/pre-approve", "/about"].map((path) => ({
    url: `${siteUrl}${path}`,
    priority: path === "" ? 1 : 0.8,
  }));
}
