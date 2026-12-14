import type { MetadataRoute } from "next";
import { locales, localizedPath, projects } from "@/content/portfolio";
import { languageAlternates, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...projects.map((project) => `/work/${project.slug}`)];
  // The CV is one English text at three addresses, so only /cv is listed, with no alternates.
  const cv = { url: `${siteUrl}/cv`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.8 };
  return [...paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}${localizedPath(locale, path)}`,
      lastModified: new Date(),
      changeFrequency: path === "/" ? "monthly" as const : "yearly" as const,
      priority: path === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([key, value]) => [
            key,
            `${siteUrl}${value}`,
          ]),
        ),
      },
    })),
  ), cv];
}
