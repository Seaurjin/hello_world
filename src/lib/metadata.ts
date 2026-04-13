import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/routing";

interface GenerateMetadataParams {
  title: string;
  description: string;
  locale: string;
  path?: string;
  image?: string;
}

export function generatePageMetadata({
  title,
  description,
  locale,
  path = "",
  image,
}: GenerateMetadataParams): Metadata {
  const url = `${siteConfig.url}/${locale}${path}`;
  const ogImage = image || siteConfig.ogImage;

  const alternates: Record<string, string> = {};
  locales.forEach((loc) => {
    alternates[loc] = `${siteConfig.url}/${loc}${path}`;
  });

  return {
    title: `${title} | ${siteConfig.name}`,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
      languages: alternates as Record<string, string>,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@bgremove",
    },
  };
}
