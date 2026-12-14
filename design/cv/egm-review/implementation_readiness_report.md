# Stage 9: Implementation Readiness

**Target:** `design/cv/DESIGN-2026-12.md` (DetailedRange, lines 407-645; lines 1-406 read as context)

## Reviewer Status

| Reviewer | Status | Findings |
| --- | --- | --- |
| `egm-implementation-readiness` (R) | completed | 0 Blocker, 4 Major, 11 Nit |
| `egm-codebase-details` (CB) | completed | 0 Blocker, 3 Major, 10 Nit |
| `egm-style` (W9) | completed | 0 Blocker, 10 Major, about 24 smaller |

Nothing was run by any reviewer. Findings already raised in stages 5 to 8 are not repeated. Where two
reviewers raised the same point it is merged and names both.

**Verdict:** an implementer could build from the plan, but not without making choices the plan leaves
open. The plan's statements about existing code were checked by CB and are accurate.

## Major

### I1. The page's look is described, not specified (R M1, CB M2, W9 8)

*   **Affected scope:** item 11 (519-526), item 9 (496-507), lines 186-188.
*   **Discrepancy:** `body` is ink with paper text (`src/app/globals.css` 29-36). The plan lists the
    light-surface tokens `--line-light` and `--muted-light` without saying the CV sits on a paper
    surface; on the default dark page `#55554f` is about 2.6:1 and the rule line is invisible.
    Tailwind's preflight removes list markers and makes every heading body-sized, so the bullets and
    the three heading levels render unmarked unless the `cv-` rules say otherwise. "A tablet width",
    "a phone" and "near 70 characters" are not values; the stylesheet's breakpoints are 1180, 900 and
    620 px. `.home-button` is scoped to the homepage; `.button.button-ink` has a hover lift, which
    collides with "no animation or transition". The global `a` rule removes underline and colour, so
    the contact links would not look like links.
*   **Recommendation:** a short value table: surface, shell class (`site-shell`), column width
    (`max-inline-size: 70ch`), breakpoint (620 px), type sizes, bullet marker, download-link rule,
    underlined contact links.

### I2. The `cv.json` shape and the markup for several fields are not exact (R M2, W9 7, CB N4, CB M3.6)

*   **Affected scope:** item 4 (440-449), lines 151-165, item 9 (496-507).
*   **Discrepancy:** not stated: whether `skills[].items` is a string or a list; that education and
    languages are one literal joined by " | " in the script and must be re-joined by it; where
    `location` and `languages` render on the page; the `h3` separator and the element holding the
    period; that `pdfFooter` is not rendered; whether contact links are tracked or open a new tab;
    whether the download link carries a `download` attribute.
*   **Recommendation:** account for every field in item 9 as a numbered list and name each join the
    script keeps.

### I3. Several checks pass when the thing they guard is wrong (R M3, CB M1, W9 9, CB N6)

*   **Affected scope:** item 19 (585-591), item 13 case 4, items 15-17.
*   **Discrepancy:** "canonical ending in `/cv`" is also true of `/ar/cv`. "A link ending in `/cv`" is
    true of an unlocalised `/cv` on `/ar`, the bug items 15-17 exist to prevent.
    `[lang="en"][dir="ltr"]` matches `<html>` itself on `/cv` (`src/app/[locale]/layout.tsx` line 70),
    so in the deployment script an "exists" assertion passes with the block missing. Nothing automated
    covers the three localisations in group D or the `/ar/https://...` risk item 16 names.
*   **Recommendation:** rewrite item 19 as a numbered list with exact assertions: canonical pathname
    equals `/cv`; the homepage link equals `/cv`, `/ar/cv` or `/he/cv` for the route; the selector is
    `main article[lang="en"][dir="ltr"]`; redirects fetched with `redirect: "manual"` and compared by
    pathname; reuse the script's `lf` helper for `cv.json`. Add one `it.each(locales)` case to
    `src/components/home/home-sheet-page.test.tsx` for the fold, footer and answer links.

### I4. Two verification steps cannot be carried out (R M4, CB N8, W9 1, R N10)

*   **Affected scope:** lines 625-629, item 5 line 466, lines 215-216.
*   **Discrepancy:** "a second run with no edit leaves `git status` clean" depends on `invariant=1`,
    which stage 8 drops, so every rebuild changes the PDF's bytes. "A scratch copy of the JSON" and
    "a scratch copy of the stamp input" imply an input-path option that neither the script nor the
    test has.
*   **Recommendation:** delete the second-run step and lines 215-216. Reword both scratch-copy steps
    to: edit the real `cv.json`, confirm the failure, undo. Say in the README note that a rebuild
    always changes the PDF's bytes.

### I5. Item 5 names what to delete but not what must change, and three changes have traps (CB M3, W9 3, 4, 10, R N2, N3, N4)

*   **Affected scope:** item 5 (451-472); `scripts/generate_resume.py`.
*   **Discrepancy:**
    1.  `PROJECTS` and `ONE_PAGE_PROJECTS` are listed as "now in the JSON" although they are dropped.
        "The styles only the Full version used" is `body` alone; the `footer` style is unused today;
        `PageBreak` and `dataclass` become unused imports; `skill_table`'s `compact` parameter is
        dead.
    2.  Functions that read removed names are not listed: `contact_line()`, `role_heading(role)`,
        `skill_table()`, `header()`.
    3.  `footer()` draws with `drawCentredString`, and `title=` and `author=` are plain strings.
        Escaping those prints a literal `&amp;`.
    4.  `section()` upper-cases its title; escaping first turns `&amp;` into `&AMP;`.
    5.  `footer(canvas, doc)` is a callback with a fixed signature, so `pdfFooter` cannot be an
        argument. The plan does not say the JSON is loaded at module scope from the existing `ROOT`.
    6.  How the page count is read and where the temporary file lives are not stated. Inside
        `public/`, an aborted run leaves a file that deploys.
    7.  The PDF's document title reads "... - One Page" today; the plan does not say what it becomes.
    8.  The stamp's exact format, the failure message and the success output are not given.
*   **Recommendation:** rewrite item 5 with explicit delete lists, the functions that change, "escape
    at each markup call site, after `.upper()`", `escape(href, {'"': "&quot;"})` for link addresses,
    and a build into memory that needs no temporary file.

## Nit

1.  **Item 4 (R N5).** A dump reaches only module constants; nine strings are literals inside
    functions and education and languages must be split by hand. The dump must run before item 5
    deletes the constants.
2.  **Item 8 (W9 6, CB N9).** `ui.ts` has no comments; give the literal comment. The rule "render
    only when the note is not empty" belongs in item 9. The two page titles are the live résumé
    labels, so three strings per language need the owner's read, not four.
3.  **Item 10 (R N8, CB N2, R N7).** `generateMetadata` for an invalid locale is not stated; Open
    Graph values are unstated. No existing test imports a route module; put the metadata in
    `src/lib/seo.ts` as `cvMetadata(locale)` and test that.
4.  **Item 12 (CB N7, R N9).** `lastModified` is not stated; the existing entries use `new Date()`.
5.  **Item 13 (CB N1, R N6).** Read `cv.json` and the PDF with `readFileSync(join(process.cwd(),
    ...))` as `portfolio.test.ts` does, with no environment comment (the node environment removes
    `DOMParser`). "Every string in `cv.json`" includes the contacts' `href` values, which are never
    text content.
6.  **PDF path (CB N3).** After item 14 no source file holds the PDF's path; name one place.
7.  **Items 15-17 (CB N5).** The résumé buttons become internal links but stay plain anchors; say it
    is on purpose.
8.  **Item 18 (W9 5).** "As a PDF" exists only in the English sentence; say "replace the `answer` of
    the `intent: "resume"` entry".
9.  **Phasing (R N1).** Item 19 sits in group D but checks groups A to C, so "revert group D" removes
    the redirect, stamp and CV-route checks. No group has a stated checkpoint.
10. **Verification Plan (R N10).** "Visible without scrolling" gives no height; the design checks
    have no pass criterion.
11. **Item 20 (R N11, CB N10).** The README note names reportlab but not Python or the install
    command.
12. **Item 16 (CB).** The comment at `site-footer.tsx` line 6 says "the footer both homepages use",
    which stops being true.
13. **Wording (W9).** "The two summary lines" is inaccurate (one is the tagline); "the experts",
    "session", "UpNote" and "the `impeccable` detector" are undefined; several passives hide the
    actor.

## Categories with no findings

Wrong paths; files the change must reach that the plan omits (CB searched for every reader of the
résumé entry, the PDF name and the event name and found only the listed ones); dependencies and
commands; contradictions with the code.

## Checked by the author after this stage, by running (2026-12-06)

*   `python --version` gives 3.12.10 and `reportlab.Version` gives 5.0.1 on this machine, so
    `python scripts/generate_resume.py` resolves to an interpreter that has reportlab.
*   In the scratch folder: `SimpleDocTemplate` built into `io.BytesIO` with `subject=` set. `doc.page`
    was 1 for a one-page story and 4 for a four-page story, and the stamp was found as plain bytes in
    the buffer. So the one-page gate needs no temporary file.
*   `escape("R&D").upper()` gives `R&AMP;D`; `escape("R&D".upper())` gives `R&amp;D`. The order trap
    in I5.4 is real.

## Not verified

How much text overflows one page after the Argus section is removed; whether `next/navigation`
imports unmocked under vitest (avoided by testing `cvMetadata`); the lint rule's behaviour on the new
links; any rendering; the host; search engines; the Arabic and Hebrew wording.
