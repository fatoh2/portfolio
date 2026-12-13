# /cv page

* **Author:** Fathallah Haj (fatoh2)
* **Date:** 2026-12-06

## Overview

The concept is a public CV page on fhaj.dev. Every résumé button on the site opens it. It shows the
owner's English CV as selectable, server-rendered HTML on all three language addresses, with one
Download PDF button and the same header facts the existing PDF already shows. The CV facts move out
of [scripts/generate_resume.py](../../scripts/generate_resume.py) into one file that feeds both the
page and the one-page PDF. The duplicate `_One_Page` PDF is removed and its address forwards to the
kept file. The Full PDF stays where it is, unlinked.

The readers are hiring-side people: a recruiter on a phone who wants title, dates and stack words and
then a file to forward. The stated owner problem is that the CV is not updated often enough, so an
edit must be cheap.

### Review status

Six reviewers were asked for. Each ran once and returned a report.

| Reviewer | Status |
| --- | --- |
| `egm-design` | completed |
| `egm-codebase-details` | completed |
| `egm-zoom-out` | completed |
| `egm-comprehension` | completed |
| `egm-implementation-readiness` | completed |
| `egm-structural` | completed |

No reviewer is `not run`.

**Nothing was run.** No build, test, script, git command or browser. Every finding comes from reading
files with Read, Grep and Glob. Points that are inference or could not be checked are listed under
[What could not be verified](#what-could-not-be-verified). The synthesizer re-read five of the cited
lines (`.vercelignore`, the deployment check, `TASKS.md`, the locale layout, the answer sentence) and
they matched the reports.

### Verdict in short

The outline holds: no reviewer argued against the page, the JSON source or the redirect. But the
concept cannot be handed to an implementer as written. Three things block it: the base branch is not
named, nothing in the repository makes the PDF follow an edit, and the Full PDF is left in a state
that contradicts "one place". The concept also misses several files the change must reach, one of
which is a deployment check that will fail on the first deploy.

## Analysis

Severity is grouped Blocker, Major, Nit. The lens in brackets names the reviewers who raised the
point.

### Blockers

**B1. The base branch is not named, and two of the three buttons are not live.**
[readiness, structural, codebase, comprehension]
[TASKS.md](../../TASKS.md) line 7 says the homepage rebuild on `homepage-sheet` is on hold and a
different direction is being chosen. Line 52 puts its merge to `main` on hold. Line 524 says every
push to `main` redeploys fhaj.dev. The fold ([fold.tsx](../../src/components/home/fold.tsx)) and the
question box ([home-answers.ts](../../src/lib/home-answers.ts)) belong to that on-hold rebuild. Built
on `homepage-sheet`, the CV page waits behind an undecided redesign. Built on `main`, "every résumé
button" may mean the footer only. The page, the data file, the PDF and the redirect should not depend
on any homepage. The only homepage coupling should be the one `kind: "resume"` entry in
[portfolio.ts](../../src/content/portfolio.ts) lines 146-150, which every homepage reads.

**B2. "One edit, then the page and the PDF both follow" is not what the concept delivers.**
[all six]
[.vercelignore](../../.vercelignore) lines 8-11 keep `scripts`, `design` and all test files out of
the deploy. [package.json](../../package.json) has `build` as `next build` only and no script that
runs Python. There is no `.github` folder, no `vercel.json`, no `requirements.txt` and no
`pyproject.toml`, so there is no CI and reportlab is an unrecorded local install. After the change, an
edit to the shared file updates the page on the next push. The PDF changes only when someone runs
Python locally and commits the binary. That is a new way for the page and the PDF to disagree, and it
does not exist today. A vitest test alone does not close it, because nothing runs tests before a
deploy, and running them by hand is the habit the owner says he lacks. The accurate wording of the
goal is "one edit plus one command, with a check that names the command when it was skipped".

**B3. The Full PDF conflicts with "one place".** [all six]
`full_story` (script lines 410-450) builds the Full PDF from long bullets (lines 64-157), a fourth
project and a strengths list (lines 416-421) that the one-page CV does not use. The same facts already
exist in two wordings. The concept allows three readings and picks none: the script stops building
Full and the committed file is frozen; the script keeps building it from text left in Python; or the
long text also moves into the shared file. [robots.ts](../../src/app/robots.ts) allows everything, so
an unlinked Full PDF is still crawlable and will keep saying "2023-Present" with no date on it. The
reviewers did not agree on the answer (see Alternatives Weighed).

**B4. The concept does not say what is translated on `/ar/cv` and `/he/cv`.** [comprehension]
"English CV in every site language" can mean an all-English page or English CV text inside Arabic or
Hebrew page furniture (header, Download label, page title). The second reading is the one the code
supports and the one every reviewer assumed. It should be written down, because the next two points
follow from it.

**B5. One visitor sentence becomes false.** [all six]
[home.ts](../../src/content/home.ts) line 174 answers "Here is the résumé, as a PDF." in three
languages. After the change the link opens a page. The site also uses three words for one thing:
"Resume", "Résumé" and "CV". Line 4 of the same file says Arabic and Hebrew sentences are drafts
until the owner reads them, so every new string here (the reworded answer, Download PDF, the page
title) needs that read.

### Major

**M1. The deployment check will fail on the first deploy.** [all six]
[verify-brand-deployment.mjs](../../scripts/verify-brand-deployment.mjs) line 26 asserts that each
homepage has a link containing `Fathallah_Haj_DevOps_CV_2026.pdf`. Line 14 holds the route list
without `/cv`. Line 55 runs the homepage checks on every non-work route, and lines 42-45 require the
header logo on every route. The context given to the reviewers did not list this file. It is also the
only place a redirect can be checked, because vitest cannot exercise a `next.config` redirect.

**M2. A page that follows the route pattern loosely declares the homepage as its canonical.**
[design, codebase, zoom-out, comprehension]
[layout.tsx](../../src/app/%5Blocale%5D/layout.tsx) lines 47-54 give every child `homeMetadata`.
[seo.ts](../../src/lib/seo.ts) sets the canonical and hreflang for the homepage there. The Next.js
guide in this repository (`node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md`,
lines 1324-1328) says metadata merges shallowly, so a page that sets a title but no `alternates`
inherits a canonical pointing at `/`. The page would not be indexed and nothing would report an
error. The page must set its own title, description, `alternates` and Open Graph fields.
[sitemap.ts](../../src/app/sitemap.ts) line 6 lists the homepage and work pages only, so `/cv` must
be added by hand.

**M3. The résumé link is one unlocalised string read three ways.**
[design, codebase, readiness, structural, comprehension]
[portfolio.ts](../../src/content/portfolio.ts) line 148 is one address for all languages.
[fold.tsx](../../src/components/home/fold.tsx) line 41 uses it raw.
[home-answers.ts](../../src/lib/home-answers.ts) line 33 reads it once at module scope, outside the
per-language function. [site-footer.tsx](../../src/components/site-footer.tsx) lines 16-24 map over
it together with the external GitHub and LinkedIn links. Setting the address to `/cv` sends Arabic
and Hebrew visitors to the English address. Wrapping every footer link in `localizedPath` would turn
`https://github.com/...` into `/ar/https://...`. The fix is `localizedPath(locale, ...)` on the
résumé case only, at three call sites.

**M4. An English block inside a right-to-left page needs its own direction, language and font.**
[design, codebase, structural, comprehension]
The layout sets `lang` and `dir` on `<html>`; a page cannot change them.
[globals.css](../../src/app/globals.css) lines 38-43 choose the body font from `html[lang=...]`, and
the Arabic and Hebrew fonts load only their own subsets, so the English CV would fall back to a
different font on `/ar/cv` than on `/cv` (inference; nothing was rendered). Many rules key on
`html[dir="rtl"]` plus a class name, so a `dir="ltr"` wrapper does not cancel them for reused
classes. Without the wrapper, strings such as "2023-Present" and trailing full stops reorder and a
screen reader reads English with an Arabic voice. The CV block needs `lang="en" dir="ltr"`, the Latin
font variable and its own class names. The precedent for a per-element `lang` and `dir` is
[fold.tsx](../../src/components/home/fold.tsx) line 107.

**M5. The facts are not only in the named constants.** [design, readiness, structural, codebase]
The name (script line 369), the tagline (line 371), "Israel time zone" (line 314), education and
languages (typed twice, lines 402-403 and 445-449) and the footer (line 460) sit inside function
bodies. The one-page lists take titles and periods from `ROLES` by list position. If only the
constants move, a second source exists on day one. The data file should hold every string the
one-page PDF prints, with each role carrying its own bullets, and it should be created by dumping the
Python values once, not by retyping.

**M6. Nothing checks that the one-page PDF is one page, or that the text is safe for both
renderers.** [design, readiness, structural, comprehension, codebase]
The fit depends on 7.55 pt body text (script lines 265-273) and `build_pdf` lets text flow to a
second page with no error. Text is passed straight to reportlab `Paragraph`, which reads inline
markup, so a future `&` or `<` may break the PDF while the page renders it (inference about
reportlab). The script should fail when the page count is not 1 and should escape text from the data
file.

**M7. The page publishes, as indexed text, three projects the site removed.**
[zoom-out, readiness, structural, codebase]
The CV's "Selected Engineering Work" is Argus AI, Argus Infra and Argus Monitor (script lines
197-220). [portfolio.test.ts](../../src/content/portfolio.test.ts) lines 89-91 assert those three are
gone from the site. The site says "Independent product & DevOps engineer"; the CV says "DevOps
Engineer". Today this sits in a PDF. After the change it sits one click from a homepage with eleven
other projects. No hard rule is broken, since nothing is invented and it is already public. Only the
owner can resolve it, because no fact may be invented to reconcile the two.

**M8. `resume_download` has no history and already does not mean what the concept assumes.**
[all six]
It fires from the fold and the footer. The question-box link is a plain untracked anchor
([answer-view.tsx](../../src/components/home/answer-view.tsx) line 41). [TASKS.md](../../TASKS.md)
line 70 records that Web Analytics was never turned on, so no event has ever been recorded, and that
the Pro plan bills per thousand events with two fields per event. Renaming is free today. The billing
touches the "nothing paid" rule, and applies to the existing events as well. Until the owner enables
analytics, nobody can observe either event.

**M9. Nobody has said whether `/cv` carries the site header and footer.** [comprehension, codebase]
The header has a "Start a project" call to action, which sits oddly above an employee CV. The shared
footer contains the résumé link, which on `/cv` points at the page itself, and a `#top` link that
needs an element with `id="top"`. The deployment check requires the header logo on every listed
route, so adding `/cv` to it implies the page uses `SiteHeader`.

**M10. The year in the kept file name.** [all six]
`2026` is in the file name and today is 2026-12-06. A permanent redirect is cached by browsers, so
the final address should be chosen before any redirect ships. Reviewers split on the answer (see
Alternatives Weighed).

**M11. The redirect, the deletion and the script change must land together.**
[structural, readiness]
Script lines 25 and 485 rewrite the duplicate on every run. If the file is deleted but those lines
stay, the next run recreates a file the redirect hides. [proxy.ts](../../src/proxy.ts) line 19 skips
every path with a dot, so the proxy cannot do the forwarding. [next.config.ts](../../next.config.ts)
has no redirects today.

**M12. `/cv` becomes a permanent address once it is sent in an application.** [readiness]
Rollback today is promoting the previous deployment. After the address is in use, that turns sent
links into 404. Rollback then means roll forward, or a temporary redirect from the CV addresses to
the kept PDF, never removal.

**M13. "The owner's private email" is not defined in a testable way.**
[comprehension, zoom-out, design, codebase, readiness]
The address in the PDF (script line 51) is already in the homepage HTML as a `mailto:` link and in
the homepage structured data. Showing the PDF's contact line on `/cv` adds more copies but no new
kind of exposure, and a single canonical keeps it to one indexed copy. The rule should name the one
address allowed. Things to avoid: putting the address in the CV page's metadata or structured data,
and printing `contactLinks` wholesale, since it holds the WhatsApp number. The site's `mailto:`
carries a "Project inquiry" subject that does not suit a hiring reader.

### Nits

- English lives at `/cv`, not `/en/cv`. `/en/cv` also resolves as a by-product, so there are four
  addresses, not three. [codebase, comprehension, structural]
- Terms a new writer cannot resolve from the concept: "homepage fold", "question box", "header
  facts", "the kept file", "unlinked", "indexed", "forwards". [comprehension]
- reportlab is unpinned and every run rewrites all PDFs, so each rebuild shows a binary diff. Record
  the version in the script header. [structural, readiness, design]
- Contact facts will repeat between the data file and `portfolio.ts`, because Python cannot read
  TypeScript. One assertion that they are equal keeps them aligned. [structural, design, codebase]
- [kit.js](../concepts/2026-12/more/kit.js) line 35 holds a hand copy of the CV text for a design
  preview. It is not deployed and the single source will not cover it. [readiness, codebase]
- `.env.example` names `https://fhaj.vercel.app` and `seo.ts` defaults to `https://fhaj.dev`. The
  canonical follows the production value, which was not checked. [readiness]
- Phone layout: the PDF sets role headings and skills in two-column tables. The page needs no
  sideways scroll at 360 px and the Download button visible without scrolling. [comprehension]
- The existing work page does not set `twitter` metadata, so by the same merge rule it carries the
  homepage's. Not part of this change; noted. [codebase]

### Settled decisions that create a problem (not reopened)

- **English CV on all three language addresses, reachable from Google.** This is duplicate content by
  design and puts a left-to-right block inside right-to-left pages. One canonical (question 1) and
  the wrapper (M4) handle it. The labels "السيرة الذاتية" and "קורות חיים" lead to English text with
  no warning; one translated line saying the CV is in English would fix that, and it needs the
  owner's read.
- **One place, then the page and the PDF both follow.** True for the page. True for the PDF only
  after a local script run (B2).
- **Only one one-page PDF, built from the same file as the page.** The web page inherits the one-page
  limit, so some edits will mean cutting another line to fit.
- **The Full PDF stays where it is, unlinked.** Conflicts with "one place" until a reading is picked
  (B3).
- **Nothing paid.** Custom analytics events are billed per thousand on the current plan (M8).
- **Every résumé button leads to the page.** The file is now two taps from the homepage. The
  homepage design document's "one tap downloads the PDF" journey becomes stale.

### What could not be verified

- Git history: that the script changed twice, whether the PDFs are tracked, and what `main` contains.
  B1 rests on `TASKS.md`.
- Whether any of the three PDF addresses was ever sent to anyone. No file under `src/` links the
  `_One_Page` or `_Full` address.
- The contents and page count of the three committed PDFs. Reviewers read the script, not the files.
- All reportlab behaviour: whether a metadata field is stored as findable plain bytes, how the page
  count is read after a build, markup parsing, byte stability between runs.
- Vercel behaviour: whether config redirects apply to a path that used to be a static file as the
  local Next.js guide describes, whether the build can read `public/`, how deploys are triggered,
  whether `.vercelignore` applies to git-triggered deploys.
- Whether Web Analytics has been enabled since 2026-11-15.
- How search engines treat canonical, hreflang and duplicate English text at three addresses.
- Any rendering: fonts on `/ar/cv` and `/he/cv`, phone layout, reduced motion.
- The quality of the Arabic and Hebrew wording.
- Next.js behaviour beyond the guide passages cited (metadata merge, redirects, proxy order).
  [AGENTS.md](../../AGENTS.md) requires whoever writes the code to read the guides first.

### Checked after the review, by running commands (2026-12-06)

The session that owns this brief ran these after the reviewers finished. They replace the matching
lines above.

- **What `main` holds.** `main` is at `cea6c80`; `homepage-sheet` is 11 commits ahead of it. On `main`
  the résumé link appears once, in `src/components/portfolio-home.tsx` line 339, and reads the same
  `kind: "resume"` entry in `src/content/portfolio.ts` (line 148 on `main`). `main` has no
  `site-footer.tsx`, `home.ts` or `home-answers.ts`: the fold, the question box and the shared footer
  exist only on `homepage-sheet`. `scripts/verify-brand-deployment.mjs` exists on both. B1 is
  confirmed.
- **The PDFs.** All three are tracked in git. The kept file and the `_One_Page` file are both 5,499
  bytes and one page. The Full file is 8,005 bytes and two pages.
- **The script's history.** Two commits: 2026-08-27 (created) and 2026-09-16 (address changed to
  fhaj.dev). The CV text itself has never been edited since it was written.
- **reportlab.** Version 5.0.1 is installed on the owner's machine.
- **The deploy.** `.vercelignore` lists `scripts`, `design` and both test patterns. B2 stands.

## Goals vs. Non-Goals

* **In-Scope Goals:**
  * A server-rendered page at `/cv`, `/ar/cv` and `/he/cv`: page furniture in the visitor's language,
    CV block in English inside a `lang="en" dir="ltr"` wrapper, content readable without script, no
    loading screen, usable on a phone.
  * One data file holding every string the one-page PDF prints. The page imports it and the Python
    script reads it.
  * One one-page PDF at its existing address, linked by one Download PDF link on the page.
  * The `_One_Page` file deleted, its address permanently redirected to the kept file, and the script
    no longer writing it.
  * A stated fate for the Full PDF and the code that builds it.
  * Every résumé button opens the page in the visitor's language.
  * The page's own metadata and one sitemap entry, so it is indexed as itself.
  * A check that fails, and names the command to run, when the data file was edited and the PDF was
    not rebuilt. A check that the PDF is one page.
  * The deployment check, the answer sentence in three languages, and the event names updated in the
    same change.
  * A short "Updating the CV" note with the exact commands.

* **Out-of-Scope Non-Goals:**
  * Arabic or Hebrew translation of the CV text.
  * City, months in dates, phone, work authorisation, or any other new header fact.
  * Building the PDF on the host or in CI; a headless browser; a Node PDF library; a print
    stylesheet or print button.
  * hreflang alternates and three sitemap entries for `/cv` (if question 1 is settled as most
    reviewers recommend).
  * Structured data for the CV page, a new social image, a new header or footer component, a
    `generateStaticParams` on the page, any change to `robots.ts` or `proxy.ts`.
  * The roles strip and runbook ideas from section 14 of the
    [shop-windows research](../homepage/RESEARCH-2026-12-shop-windows.md) (lines 689-698).
  * Tracking the question-box link. The existing `ask` event already records the intent.
  * Any change to the PDF's layout or font size.
  * Rewriting the CV content. Whether the Argus section is refreshed before or after launch is the
    owner's call (M7), but it is a content edit, not part of the build.

## Alternatives Weighed

### 1. One address or three

- **Recommended by five of six: three visitor addresses, one indexed address.** The page lives at
  `src/app/[locale]/cv/page.tsx`. All three set the canonical to `/cv` with no hreflang. The sitemap
  gets one `/cv` entry outside the per-language expansion. Reason: the `[locale]` layout already
  renders every child in three languages with no extra code, the header's language switch works
  unchanged, and one canonical says the truth about an English text and keeps one indexed copy of a
  page that shows the email.
- **Three self-canonical addresses with hreflang, the work-page pattern verbatim.** Recommended by
  `egm-structural` for having no special case in the sitemap or metadata that someone must remember
  later; it named the single canonical as an acceptable fallback. Rejected by the other five because
  it declares Arabic and Hebrew versions of English content and puts three copies in the index. How
  search engines treat either shape was not verifiable from files.
- **A single address.** Rejected by all six. There is no layout outside `[locale]`, so removing
  `/ar/cv` and `/he/cv` needs redirects or a second root layout, the language switch would point at
  addresses that bounce, Arabic and Hebrew visitors lose their page furniture, and it contradicts the
  settled "on all three language addresses".
- **`noindex` on `/ar/cv` and `/he/cv`.** Rejected: it works, but the canonical is one field in the
  same metadata object.

### 2. Where the single source lives, and the drift check

- **Recommended by all six: `src/content/cv.json`.** Python reads it with the standard `json` module;
  the page imports it. Precedent: [now.json](../../src/content/now.json), imported at
  `src/lib/home-cards.ts` line 7, with `resolveJsonModule` on. It cannot sit under `scripts/` or
  `design/`, which are not deployed.
- **Drift check, recommended by all six: a stamp.** The script writes a SHA-256 of the data file into
  the PDF's metadata, with `\r\n` normalised to `\n` first because this repository already hit the
  Windows line-ending problem (deployment check lines 67-69). One vitest test recomputes it. If
  reportlab does not store the field as findable plain bytes (not verified), the script writes the
  hash to a small committed file instead. Limit: the stamp proves the PDF was built from the current
  file, not that both layouts print the same words.
- **Where the stamp check runs: reviewers split.**
  - `egm-implementation-readiness`: put the assertion in the CV content loader so `npm test`, a local
    build and the Vercel build all fail on a stale PDF.
  - `egm-design`: vitest, and move it to where the build runs if deploys are not preceded by
    `npm test`.
  - `egm-codebase-details`: build-time check is an option, not the default; it blocks unrelated
    deploys until the script is run, and that the Vercel build can read `public/` is inference.
  - `egm-zoom-out`: vitest only for now; add the build gate if drift is seen in practice.
  - `egm-structural` and `egm-comprehension`: say plainly the guard is manual, and add the PDF check
    to the deployment script the owner already runs.
- **TypeScript content with the PDF printed from the page.** Rejected by all six: it needs a headless
  browser (a new, heavy dependency) or a manual browser print whose output varies and does not
  guarantee one page.
- **Dropping Python for a Node PDF library.** Rejected: a new dependency and a rewrite of about 270
  lines of working layout.
- **Facts stay in Python and the script also writes the JSON.** The closest runner-up. Page and PDF
  cannot disagree because one run writes both. Rejected because no edit reaches even the page without
  Python, facts stay inside code, and a generated file in `src/content` invites hand edits the next
  run overwrites. Its failure is "both old" instead of "page new, PDF old".
- **A test that extracts text from the PDF.** Rejected: needs a PDF parser dependency or brittle
  stream decoding.
- **No PDF file, browser print only.** Rejected: the owner settled on one PDF at its own address, and
  sent applications use it.

### 3. Old PDF addresses

- **Recommended by all six for the `_One_Page` address:** one permanent redirect in `next.config.ts`
  to the kept PDF. The local Next.js guide (`redirects.md` line 39) says config redirects are checked
  before `/public` files.
- **Forwarding old PDF addresses to the `/cv` page.** Rejected by all six: a person or an
  applicant-tracking tool following a link that ends in `.pdf` expects a file.
- **Deleting the duplicate with no redirect.** Rejected: whether that address was ever sent cannot be
  verified, and the redirect is one config entry.
- **Leaving the duplicate file but no longer building it.** Rejected: a stale twin, against "only
  one".
- **Forwarding in `proxy.ts`.** Rejected: its matcher skips dotted paths.
- **The kept file's name: reviewers split.**
  - Four (`egm-zoom-out`, `egm-design`, `egm-implementation-readiness`, `egm-codebase-details`):
    never rename. Treat the name as an opaque identifier. A rename breaks links in sent applications
    and needs another redirect.
  - `egm-structural`: move once to a year-free name now, with both 2026 names forwarding, since the
    redirect table is being added anyway.
  - `egm-comprehension`: either, but decide before any redirect ships.
- **The Full PDF: reviewers split four ways.**
  - Freeze: stop building it, delete `full_story` and the long bullets from the script, leave the
    committed file as a snapshot, and say so (`egm-implementation-readiness`, `egm-structural`,
    `egm-design`; the last adds an `X-Robots-Tag: noindex` header for that file).
  - Delete and forward it like the duplicate (`egm-zoom-out`).
  - Keep building it, with the full-only text in the same data file (`egm-codebase-details`). Cost:
    every role keeps two wordings.
  - Ask the owner whether that address was ever sent: forward it if not, freeze it if so
    (`egm-comprehension`).

### 4. The `resume_download` event

- **Recommended by all six:** `resume_download` fires only from the Download PDF link on the CV page,
  with `{ placement: "cv-page", locale }`. Two fields, within the plan limit. The link is a normal
  anchor, so the download works without script; only the count needs script.
- **The buttons that open the page: reviewers split.** Five recommend a new `resume_open` event with
  the existing `{ placement, locale }`. `egm-zoom-out` recommends the existing `navigation` event
  with `{ target: "cv", locale }`, which is the convention for internal links but loses which button
  was used.
- **Keeping `resume_download` on the opening buttons.** Rejected by all six: page opens would be
  counted as downloads.
- **Firing it in both places.** Rejected: double counting.
- **No button events, page views only.** Rejected as the default because it loses placement. Named
  as an acceptable fallback if event volume or cost matters.
- **A third field.** Rejected: the plan limit.
- Limit to state: a PDF opened by direct address or through the redirect is counted by neither event,
  as today.

### 5. What is not needed

Agreed across reviewers: hreflang for `/cv`; structured data for the CV page; a print pipeline or PDF
library; a new header, footer or tracked-link component; the roles strip from the research; a
Python requirements file or CI. The Full PDF is the one part of the concept with no stated purpose.
The `_One_Page` redirect is only needed if that address was ever given out; reviewers kept it because
it costs one config entry and its use cannot be ruled out.

## Key Decisions & Staging for Next Steps

### Carried forward (reviewers agree)

1. The route is `src/app/[locale]/cv/page.tsx`, thin, with a component beside `project-page.tsx`. It
   reuses `SiteHeader` with `currentPath="/cv"`, `TrackedAnchor`, `localizedPath`, `siteUrl` and
   `isLocale`.
2. The single source is `src/content/cv.json`, holding every string the one-page PDF prints, created
   by dumping the Python values once.
3. The CV block is wrapped in `lang="en" dir="ltr"` with the Latin font and its own class names.
4. The page sets its own title, description, `alternates` and Open Graph fields.
5. `/Fathallah_Haj_DevOps_CV_2026.pdf` stays at its address and is the Download target. The
   `_One_Page` address gets a permanent redirect in `next.config.ts`. Deletion, redirect and script
   change land in one commit.
6. `resume_download` means "the PDF link on the CV page was used".
7. The script fails when the one-page PDF is not one page, escapes text from the data file, and
   stamps the hash. The PDF is built locally and committed.
8. The page shows exactly the contact items the PDF shows. No email in metadata or structured data,
   no WhatsApp or `tel:` link.

### How the ten open points are split (added 2026-12-06)

Ten gates would cost the owner more than the page is worth. Three points are his alone, because they
depend on facts or preferences no file holds: the base branch (1), the Full PDF (2) and the stale CV
content (7). The other seven have a smallest answer that most reviewers already chose. The draft will
state each with its reason, and the owner can overturn any of them at the section gate:

- 3: one canonical, `/cv`, no hreflang, one sitemap entry (five of six reviewers).
- 4: the stamp check runs in vitest and in the deployment check. Whether it also stops the build is
  put to the owner in the draft, since the reviewers split.
- 5: the 2026 file name stays for good. A rename breaks links in sent applications.
- 6: the opening buttons fire `resume_open` with the fields they already send.
- 8: the shared header and footer, unchanged. The deployment check already requires the header logo
  on every route.
- 9: the visible word is "CV" on the page and its button reads "Download PDF"; the answer sentence
  drops "as a PDF"; one translated line says the CV is in English. New Arabic and Hebrew strings are
  drafts until the owner reads them.
- 10: the page shows the contact items the PDF shows, and that one email address only.

### The owner's answers to points 1, 2 and 7 (2026-12-06)

- **7, the Argus projects:** "remove the argus projects". The one-page CV's "Selected Engineering
  Work" section holds only those three (script lines 197-220), so the section goes with them. The
  page and the one-page PDF then have five sections: summary, experience, skills, education and
  languages. Nothing is invented to fill the space. Two lines still describe that work and are left
  as written until the owner says otherwise: the summary's "Current focus" sentence (script lines
  60-61) and "AI Infrastructure Tooling" in the tagline (line 371).
- **2, the Full PDF:** "i want only the one page cv". The Full file is deleted, its address gets the
  same permanent redirect to the kept file as `_One_Page`, and `full_story`, the long bullets, the
  project list and the strengths list leave the script. B3 is closed. After this the script builds
  one file.
- **1, the base branch:** "still not decided, we have multiple design plans". So the plan must not
  wait for a homepage and must not belong to one. Stages 1 to 3 (PDF clean-up, single source, the
  page) touch no homepage file. The only homepage coupling is the one `kind: "resume"` entry in
  `portfolio.ts`, which every homepage design reads. The draft proposes a new branch off `main`,
  because `main` is what every design plan will merge with, and lists the per-homepage button
  changes as a separate stage 4 that is applied to whichever homepage is chosen. Where the work is
  built is put to the owner in the draft.

### Open for the owner before `/egm-draft` (as the reviewers left it; see the answers above)

1. **Base branch.** A new branch off `main` that touches only what `main` has, then ported to
   `homepage-sheet` (recommended by `egm-implementation-readiness`), or wait for the homepage
   decision. Someone must first check what `main` contains.
2. **The Full PDF.** Freeze, delete and forward, or keep building. Most reviewers lean to freeze. If
   the address was never sent, delete and forward is the smaller end state.
3. **Canonical shape.** One canonical `/cv` (five reviewers) or the work-page pattern (one).
4. **Where the stamp check runs.** Manual only (`npm test` and the deployment script), or also in the
   build so a stale PDF stops the deploy.
5. **The kept file's name.** Keep the 2026 name for good, or move once to a year-free name now.
6. **Opening-button event.** `resume_open`, the existing `navigation`, or none. Also whether events
   are wanted at all given the per-thousand billing.
7. **Stale CV content.** Whether the owner reads and updates the Argus section and the title line
   before launch or as the first edit after it. Doing it first also proves the edit path works.
8. **Header and footer on `/cv`.** Shared header with the "Start a project" call to action or not;
   shared footer with the self-link dropped or marked.
9. **Wording.** One English word for the visible labels (Resume, Résumé or CV); the reworded answer
   sentence; whether to add a translated line saying the CV is in English. Each new Arabic and Hebrew
   string needs the owner's read.
10. **The email rule.** Name the one address allowed on the page.

### Files the change must reach

| File | Change |
| --- | --- |
| `src/app/[locale]/cv/page.tsx` | New: page and `generateMetadata` |
| `src/components/cv-page.tsx` | New: the page component |
| `src/content/cv.json` | New: the single source |
| `src/content/cv.test.ts` | New: stamp, PDF exists, contacts equal `profile`, wrapper attributes, ASCII and years-only periods |
| `src/content/ui.ts` | Download PDF label and page title in three languages |
| `src/app/globals.css` | Rules for the CV block |
| [scripts/generate_resume.py](../../scripts/generate_resume.py) | Read the JSON; drop the duplicate output (lines 25, 485, 488); stamp; page-count check; escape; Full PDF per decision |
| `public/` PDFs | Kept file rebuilt; `_One_Page` deleted; Full per decision |
| [next.config.ts](../../next.config.ts) | `redirects()` |
| [src/content/portfolio.ts](../../src/content/portfolio.ts) | Line 148: address becomes `/cv` |
| [src/components/home/fold.tsx](../../src/components/home/fold.tsx) | Lines 19, 41, 43: localise, event name |
| [src/components/site-footer.tsx](../../src/components/site-footer.tsx) | Lines 18-24: localise the résumé case only, event name |
| [src/lib/home-answers.ts](../../src/lib/home-answers.ts) | Lines 33, 71: build the link inside `answersFor(locale)` |
| [src/content/home.ts](../../src/content/home.ts) | Lines 31, 174: reword in three languages |
| [src/app/sitemap.ts](../../src/app/sitemap.ts) | Add `/cv` |
| [scripts/verify-brand-deployment.mjs](../../scripts/verify-brand-deployment.mjs) | Lines 14, 26, 55: CV routes, new link assertion, PDF and redirect checks |
| `package.json`, `README.md`, `TASKS.md` | A `cv:build` script and the "Updating the CV" commands |

Checked and needing no change: `robots.ts`, `proxy.ts`, the locale layout, `seo.ts`,
`portfolio.test.ts`, `home-ask.test.ts`, `fold.test.tsx`. No existing unit test asserts the résumé
address or event, so none breaks and none protects the change. `home-sheet-page.test.tsx` should
still pass because both homepages take the link from the shared footer (inference; not run).

### Staging

The concept is four separable changes. Each stage builds on its own.

1. **PDF clean-up and redirect.** Depends only on the final-name decision. Can ship from `main`.
2. **Single source.** Data file, script reads it, stamp, page-count check, escape, Full PDF handled,
   kept PDF rebuilt. No visible site change.
3. **The page.** Depends on stage 2. Metadata, sitemap entry, tests. Reachable by address, not yet
   linked, reviewable on a preview.
4. **Buttons, event names, answer sentence, deployment check.** Depends on stage 3 and on the branch
   decision. This is the only stage tied to a homepage.

Rollback before the address is used: revert stage 4 or promote the previous deployment. After it is
used: roll forward only (M12).

### Acceptance checks that can be stated now

1. `/cv`, `/ar/cv` and `/he/cv` return 200 and the server HTML contains every company, period and
   bullet from the data file.
2. `<html>` has the locale's `lang` and `dir`; the CV block has `lang="en" dir="ltr"`.
3. The CV page has exactly one link to the kept PDF and no `tel:`, `wa.me`, `_Full` or `_One_Page`
   link.
4. Homepage résumé links equal `localizedPath(locale, "/cv")`; no homepage link ends in `.pdf`.
5. The kept PDF returns 200 as `application/pdf`; the `_One_Page` address returns 308 with the kept
   file as its location.
6. The duplicate file is absent from `public/`.
7. Editing the data file without re-running the script fails the stamp check, with a message that
   names the command.
8. The script exits with an error when the PDF is not one page.
9. The sitemap lists `/cv` once (if the single canonical is chosen), and the page's canonical is not
   the homepage.
10. On a Vercel preview with Web Analytics on, the download click records `resume_download`.
