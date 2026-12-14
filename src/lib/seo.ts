import type { Metadata } from "next";
import {
  localizedPath,
  profile,
  t,
  type Locale,
} from "@/content/portfolio";
import cv from "@/content/cv.json";
import { getDictionary } from "@/content/ui";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fhaj.dev";

export const languageAlternates = (path = "/") => ({
  en: localizedPath("en", path),
  ar: localizedPath("ar", path),
  he: localizedPath("he", path),
  "x-default": localizedPath("en", path),
});

/**
 * The CV page's metadata. The layout hands every page the homepage's metadata and Next merges it
 * shallowly, so every field that differs is overridden whole here. All three languages name /cv as
 * the one address to index: the CV text is English on each.
 */
export function cvMetadata(locale: Locale): Metadata {
  const home = homeMetadata(locale);
  const title = `${getDictionary(locale).cv.title} · ${cv.name}`;
  const description = cv.tagline;
  return {
    ...home,
    title,
    description,
    alternates: { canonical: "/cv" },
    openGraph: { ...home.openGraph, title, description, url: "/cv" },
    twitter: { ...home.twitter, title, description },
  };
}

export function homeMetadata(locale: Locale): Metadata {
  const title = `${profile.name} · ${t(profile.role, locale)}`;
  const description = t(profile.description, locale);
  const canonical = localizedPath(locale);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: profile.name,
      locale,
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}
