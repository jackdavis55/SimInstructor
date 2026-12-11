import type { MetadataRoute } from "next";
import { articlePath } from "@/lib/article";
import { isPublishable, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return isPublishable && siteUrl
    ? [{ url: new URL("/blog", siteUrl).href }, { url: new URL(articlePath, siteUrl).href }]
    : [];
}
