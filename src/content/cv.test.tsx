import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { CvPage } from "@/components/cv-page";
import { cvMetadata } from "@/lib/seo";
import cv from "./cv.json";
import { cvPdfPath, locales, profile } from "./portfolio";
import { getDictionary } from "./ui";

const source = readFileSync(join(process.cwd(), "src", "content", "cv.json"), "utf8");

/** Every text value in cv.json, except the PDF-only footer and the contacts' link addresses. */
function shownStrings(value: unknown, key = ""): string[] {
  if (key === "pdfFooter" || key === "href") return [];
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap((item) => shownStrings(item));
  return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) => shownStrings(v, k));
}

describe("the CV", () => {
  it("has a PDF built from the current cv.json", () => {
    const hash = createHash("sha256").update(source.replaceAll("\r\n", "\n")).digest("hex");
    const pdf = readFileSync(join(process.cwd(), "public", cvPdfPath)).toString("latin1");
    expect(pdf.includes(`cv-source-sha256:${hash}`), "The CV PDF is stale. Run: npm run cv:build").toBe(true);
    // The PDF's built-in font draws ASCII safely; widen this the first time a needed character is refused.
    expect(/^[\x00-\x7f]*$/.test(source), "cv.json holds a non-ASCII character the PDF may not draw").toBe(true);
  });

  it("shows the same email as the rest of the site", () => {
    expect(cv.contacts.find((contact) => contact.href.startsWith("mailto:"))?.href).toBe(`mailto:${profile.email}`);
  });

  it.each(locales)("renders every CV field as English text in %s", (locale) => {
    const document = new DOMParser().parseFromString(renderToStaticMarkup(<CvPage locale={locale} />), "text/html");
    const blocks = document.querySelectorAll('main article[lang="en"][dir="ltr"]');
    expect(blocks).toHaveLength(1);
    const text = blocks[0].textContent!;
    for (const value of shownStrings(cv)) expect(text, value).toContain(value);
    const hrefs = [...blocks[0].querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const contact of cv.contacts) expect(hrefs).toContain(contact.href);

    const links = [...document.querySelectorAll("main a")].map((a) => a.getAttribute("href")!);
    expect(links.filter((href) => href === cvPdfPath)).toHaveLength(1);
    expect(links.some((href) => href.includes("wa.me") || href.startsWith("tel:"))).toBe(false);

    const note = getDictionary(locale).cv.englishNote;
    expect(note === "").toBe(locale === "en");
    if (note) expect(document.querySelector("main .cv-note")?.textContent).toBe(note);
    else expect(document.querySelector("main .cv-note")).toBeNull();
  });

  it.each(locales)("names /cv as the one address to index in %s", (locale) => {
    const metadata = cvMetadata(locale);
    const title = getDictionary(locale).cv.title;
    expect(metadata.alternates).toEqual({ canonical: "/cv" });
    expect(String(metadata.openGraph?.title)).toContain(title);
    expect(String(metadata.twitter?.title)).toContain(title);
  });

  it("lists /cv once in the sitemap", () => {
    expect(sitemap().filter((entry) => entry.url.endsWith("/cv"))).toHaveLength(1);
  });
});
