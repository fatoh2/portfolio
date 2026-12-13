import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

const origin = new URL(process.argv[2] || "http://127.0.0.1:3067");
const expectedAssets = new Map([
  ["/favicon.ico", "../src/app/favicon.ico"],
  ["/icon.svg", "../src/app/icon.svg"],
  ["/apple-icon.png", "../src/app/apple-icon.png"],
  ["/brand/fh-monogram-acid.svg", "../public/brand/fh-monogram-acid.svg"],
]);
const assets = new Set(["/favicon.ico", "/brand/fh-monogram-acid.svg"]);
const routes = ["/", "/ar", "/he", "/work/go-to-nature", "/ar/work/go-to-nature", "/he/work/go-to-nature", "/cv", "/ar/cv", "/he/cv"];
const keptCv = "/Fathallah_Haj_DevOps_CV_2026.pdf";
const pages = [];
// Hard-coded on purpose, so a change to the headline in home.ts shows up here too.
const headlines = {
  en: "I build what answers your customers.",
  ar: "أبني ما يردّ على زبائنك.",
  he: "אני בונה את מה שעונה ללקוחות שלכם.",
};

// The homepage's content must be in the server HTML, whatever the scripts do afterwards.
function checkHome(document, route, language) {
  assert.ok(document.querySelector('a[href*="wa.me"]'), `Missing WhatsApp link: ${route}`);
  const cvPage = language === "en" ? "/cv" : `/${language}/cv`;
  const resume = [...document.querySelectorAll("a[href]")].some((a) => new URL(a.getAttribute("href"), origin).pathname === cvPage);
  assert.ok(resume, `Missing résumé link to ${cvPage}: ${route}`);
  for (const id of ["work", "contact", "services", "process", "nuqta-kids"]) {
    assert.ok(document.getElementById(id), `Missing #${id}: ${route}`);
  }
  assert.ok(document.querySelector("form.brief-form"), `Missing contact form: ${route}`);
  assert.equal(document.querySelectorAll("article[data-slug]").length, 11, `Expected eleven cards: ${route}`);
  const headings = document.querySelectorAll("h1");
  assert.equal(headings.length, 1, `Expected one h1: ${route}`);
  assert.equal(headings[0].textContent.trim(), headlines[language], `Wrong h1: ${route}`);
}

// The CV page: English text in its own block, one link to the PDF, and /cv as the one address to index.
function checkCv(document, route) {
  assert.equal(document.querySelectorAll("h1").length, 1, `Expected one h1: ${route}`);
  assert.equal(document.querySelectorAll('main article[lang="en"][dir="ltr"]').length, 1, `Missing English CV block: ${route}`);
  const pdfLinks = [...document.querySelectorAll("main a[href]")].filter((a) => a.getAttribute("href").endsWith(keptCv));
  assert.equal(pdfLinks.length, 1, `Expected one PDF link: ${route}`);
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
  assert.equal(canonical && new URL(canonical, origin).pathname, "/cv", `Canonical is not /cv: ${route}`);
  assert.equal(document.querySelectorAll("link[hreflang]").length, 0, `Unexpected hreflang alternates: ${route}`);
}

for (const route of routes) {
  const response = await fetch(new URL(route, origin));
  assert.equal(response.status, 200, `Page failed: ${route}`);
  const dom = new JSDOM(await response.text());
  const document = dom.window.document;
  const image = document.querySelector(".brand-link img.brand-mark");
  // Vercel appends ?dpl=<deployment> to asset URLs, so compare the path only.
  const logo = image && new URL(image.getAttribute("src"), origin).pathname;
  assert.equal(logo, "/brand/fh-monogram-acid.svg", `Missing logo: ${route}`);
  const links = [...document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]')];
  const paths = links.map((link) => new URL(link.getAttribute("href"), origin).pathname);
  for (const path of ["/favicon.ico", "/icon.svg", "/apple-icon.png"]) {
    assert.ok(paths.includes(path), `Missing ${path} metadata on ${route}`);
  }
  for (const link of links) assets.add(link.getAttribute("href"));
  const language = route.startsWith("/ar") ? "ar" : route.startsWith("/he") ? "he" : "en";
  assert.equal(document.documentElement.lang, language);
  assert.equal(document.documentElement.dir, language === "en" ? "ltr" : "rtl");
  if (route.endsWith("/cv")) checkCv(document, route);
  else if (!route.includes("/work/")) checkHome(document, route, language);
  pages.push({ route, language, iconLinks: links.map((link) => link.getAttribute("href")) });
  dom.window.close();
}

// A Windows checkout (core.autocrlf) adds \r to text files' lines: Vercel serves git's LF bytes and a
// local server serves the checkout's, so line endings are ignored on both sides.
const lf = (bytes, path) =>
  /\.(svg|json)$/.test(path) ? Buffer.from(bytes.toString("utf8").replaceAll("\r\n", "\n")) : bytes;

// The kept CV is a PDF built from the cv.json in this checkout.
const cvResponse = await fetch(new URL(keptCv, origin));
assert.equal(cvResponse.status, 200, `CV PDF failed: ${keptCv}`);
assert.match(cvResponse.headers.get("content-type") || "", /application\/pdf/, "CV is not served as a PDF");
const cvSource = lf(await readFile(new URL("../src/content/cv.json", import.meta.url)), "cv.json");
const stamp = `cv-source-sha256:${createHash("sha256").update(cvSource).digest("hex")}`;
assert.ok(Buffer.from(await cvResponse.arrayBuffer()).includes(stamp), "The deployed CV PDF is stale. Run: npm run cv:build");

// The two retired CV files redirect permanently to the kept one.
for (const old of ["/Fathallah_Haj_DevOps_CV_2026_One_Page.pdf", "/Fathallah_Haj_DevOps_CV_2026_Full.pdf"]) {
  const response = await fetch(new URL(old, origin), { redirect: "manual" });
  assert.equal(response.status, 308, `Expected a 308 from ${old}`);
  const target = new URL(response.headers.get("location"), origin).pathname;
  assert.equal(target, keptCv, `Wrong redirect target: ${old}`);
}

const checks = [];
for (const asset of assets) {
  const url = new URL(asset, origin);
  const source = expectedAssets.get(url.pathname);
  assert.ok(source, `Unexpected icon path: ${url.pathname}`);
  const response = await fetch(url);
  assert.equal(response.status, 200, `Asset failed: ${asset}`);
  const actual = lf(Buffer.from(await response.arrayBuffer()), source);
  const expected = lf(await readFile(new URL(source, import.meta.url)), source);
  assert.ok(actual.equals(expected), `Deployed bytes differ: ${asset}`);
  const type = response.headers.get("content-type") || "";
  assert.match(type, /image\//, `Wrong content type: ${asset}`);
  checks.push({ asset, bytes: actual.length, sha256: createHash("sha256").update(actual).digest("hex") });
}
console.log(JSON.stringify({ origin: origin.origin, pages, assets: checks }, null, 2));
