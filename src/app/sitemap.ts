import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/routing";
import { getAllSlugs } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/pricing", "/blog", "/auth/signin", "/auth/signup"];

  const staticUrls: MetadataRoute.Sitemap = staticPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((loc) => [loc, `${siteConfig.url}/${loc}${path}`])
        ),
      },
    }))
  );

  const blogSlugs = getAllSlugs();
  const blogUrls: MetadataRoute.Sitemap = blogSlugs.flatMap((slug) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [...staticUrls, ...blogUrls];
}
