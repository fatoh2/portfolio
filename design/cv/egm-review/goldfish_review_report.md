Status: resolved (2026-12-06). The owner replied "auto accept": all 36 PROPOSE FIX items were applied
to `design/cv/DESIGN-2026-12.md` with the four defaults below; the 4 contested items, the 1 declined
item and the 12 dropped recommendations were not applied.

# Goldfish Annotated Review Report

**Target:** `design/cv/DESIGN-2026-12.md` (full file, lines 1-645)

Item IDs are the action items of [consolidated_review_report.md](consolidated_review_report.md), which
also holds the traceability to each raw finding. Line numbers are those of the target before any edit.
Totals: 36 PROPOSE FIX, 1 DECLINE, 4 CONTEST, 12 dropped by the stage 8 reviewer (recorded, not
re-argued here), 0 ESCALATE. Four of the proposed fixes contain a choice that is the owner's; they are
listed first.

## Choices inside the fixes that are the owner's

| Item | Choice | What the fix assumes until told otherwise |
| --- | --- | --- |
| A25 | One canonical `/cv` for all three addresses, or three addresses that each name themselves | One canonical `/cv`, as drafted. |
| A14 | The CV zone on a light paper surface, or on the site's dark default | Paper with ink text, as `.section-paper` is. |
| A15 | The "Download PDF" link saves the file, or opens it in the browser | Saves it (`download` attribute), as the site's other file links do. |
| A24 | Delete the duplicate `design/cv/design_draft.md`, or keep it | Delete it after approval; `DESIGN-2026-12.md` is the record. |

## Prioritized Findings & AI Suggestions

### [A1] [`egm-design`, `egm-structural`, `egm-style`, `egm-comprehension`] - Severity: Medium

*   **Affected Scope:** [Lines 50-51](../DESIGN-2026-12.md#L50-L51) (Goals), 96-97 (CUJ 2), 257 (Checks)
*   **Discrepancy Description:** "The page and the PDF cannot disagree without something failing" is
    stronger than what the stamp proves. A changed script, a field drawn by one side only, or a
    character Helvetica cannot draw all leave every check green.
*   **Rationale:** the stamp hashes `cv.json` only, and the checks run only when the owner runs them.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the claim is false as written. The author's own run showed non-Latin
    characters build with no error.
*   ***Proposed Edit:***
    *   Location: line 50-51. Change to: "A PDF built from an older `cv.json`, or by an older script
        run, is caught: when the owner runs the tests or the deployment check, the check fails and its
        message names the command to run. The check proves the PDF was built from the current file,
        not that every word matches."
    *   Location: line 96-97. Change "Its text is the text on the page" to "It was built from the same
        `cv.json` the page reads."
    *   Location: item 13 case 1. Add: "The text of `cv.json` is ASCII. The rule is stricter than the
        PDF's font needs; widen it the first time a needed character is refused."

### [A2] [`egm-zoom-out`, `egm-design`, `egm-structural`, `egm-comprehension`] - Severity: Medium

*   **Affected Scope:** [Lines 56](../DESIGN-2026-12.md#L56), 68, 121-126, 177-179, 275, 550
*   **Discrepancy Description:** `homepage-sheet` and `main` are never explained. Line 56 says the
    page does not depend on the homepage, but `CvPage` renders `SiteFooter`, which exists only on
    `homepage-sheet`. At the end of group C the footer's résumé link still points at the PDF, so the
    "exactly one PDF link" check fails until group D. The cost of waiting for the branch is unnamed.
*   **Rationale:** a reader cannot tell what can be lifted onto `main` and what cannot.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** confirmed in the code (`site-footer.tsx` lines 16-24) and by the author's git
    check.
*   ***Proposed Edit:***
    *   Location: before line 121. Add: "`main` is the branch the host (Vercel) serves. `homepage-sheet`
        is an unmerged homepage rebuild, 11 commits ahead of `main`, on hold while the owner chooses
        between several homepage designs. The shared footer, the fold (the homepage's first screen) and
        the question box (the homepage's ask-a-question field) exist only on `homepage-sheet`."
    *   Location: line 56. Change to: "The data file, the PDF and the redirects do not depend on which
        homepage is chosen. The page depends on the shared header and footer."
    *   Location: line 68. Change to: "Choosing a homepage. The button changes are made on
        `homepage-sheet` only."
    *   Location: line 124-126. Add the second accepted cost: "Until this branch merges, the live CV
        keeps the Argus section and all three PDFs."
    *   Location: lines 275 and 550. Change "the only group tied to" to "the group that edits homepage
        files; group C also needs the shared footer".
    *   Location: item 13 case 4. Count the PDF link inside `main`.

### [A3] [`egm-zoom-out`, `egm-design`, `egm-codebase-details`, `egm-implementation-readiness`] - Severity: Medium

*   **Affected Scope:** [Lines 192-199](../DESIGN-2026-12.md#L192-L199), item 10 (509-517), item 13 case 5, line 617
*   **Discrepancy Description:** item 10 lists title, description, `alternates` and Open Graph but not
    `twitter`, so `/cv` would publish the homepage's title in its Twitter card. Open Graph values are
    unstated. An invalid locale is not handled in `generateMetadata`. No existing test imports a route
    module.
*   **Rationale:** the plan's own rule is "anything left out is the homepage's".
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** `src/lib/seo.ts` lines 40-45 set `twitter`. A function beside `homeMetadata`
    is the split the layout already uses and is testable without loading a route.
*   ***Proposed Edit:***
    *   Location: new item `src/lib/seo.ts` (Modify), and remove it from "Files checked and left
        alone". Text: "Add `cvMetadata(locale)`. It starts from `homeMetadata(locale)` and overrides:
        `title` ('<cv title> · Fathallah Haj'), `description` (the CV tagline), `alternates`
        (`{ canonical: "/cv" }`, no `languages`), and `title`, `description` and `url` inside
        `openGraph`, and `title` and `description` inside `twitter`. Everything else (site name,
        locale, type, image) stays as `homeMetadata` returns it."
    *   Location: item 10. Change to: "`generateMetadata` returns `cvMetadata(locale)`, falling back to
        `en` for an invalid locale as the layout does."
    *   Location: item 13 case 5. Change to: "For each locale, `cvMetadata` returns the canonical `/cv`,
        no `languages`, and a `twitter.title` and `openGraph.title` that hold the CV title."
    *   Location: "Risks that stay". Add: "The layout still hands the homepage's metadata to every new
        child page. Moving it to the homepage route is the root fix and is not done here."

### [A4] [`egm-comprehension`] - Severity: Medium

*   **Affected Scope:** [Lines 225-227](../DESIGN-2026-12.md#L225-L227), 270, 416-436
*   **Discrepancy Description:** the Technical Plan puts "the script no longer writing those files" in
    group A; the detailed group A holds only the redirects and the deletions, so after A the script
    can still recreate both files.
*   **Rationale:** the two halves of the document disagree.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the deletions and the script change must land together.
*   ***Proposed Edit:***
    *   Location: items 2 and 3. Move under group B, after the script item.
    *   Location: line 270. Change to: "**A. Redirects.** The two old addresses." and add the deletions
        to line 271-272.

### [A5] [`egm-design`] - Severity: Medium

*   **Affected Scope:** [Lines 29-32](../DESIGN-2026-12.md#L29-L32), 277-284
*   **Discrepancy Description:** an edit today is "edit Python, run Python"; after the change it is
    "edit JSON, run Python, commit a binary". The design does not say the run is unchanged.
*   **Rationale:** the owner named staleness as the problem; the reader should know how much of it
    this fixes.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** true, and one sentence states it.
*   ***Proposed Edit:***
    *   Location: "Risks that stay". Add: "This makes the sentence easier to find. The run is
        unchanged: every finished edit still needs Python and reportlab on the owner's machine, and a
        commit of the rebuilt PDF."

### [A6] [`egm-design`] - Severity: Medium

*   **Affected Scope:** [Lines 72-76](../DESIGN-2026-12.md#L72-L76)
*   **Discrepancy Description:** after the Argus removal, OpenTofu, External Secrets and Loki appear
    only in the skills rows; TypeScript and Node.js were supported only by Argus bullets; "LLM APIs,
    tool calling" keeps one thin bullet.
*   **Rationale:** a skills row with no supporting line is a question a reader of the CV will ask.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the content is the owner's; the design should put the question to him once.
*   ***Proposed Edit:***
    *   Location: end of the first Open Question. Add: "The removal also leaves these skills with no
        supporting line: OpenTofu, External Secrets, Loki, TypeScript, Node.js and 'LLM APIs, tool
        calling'. They stay as written until the owner changes them."

### [A7] [`egm-structural`] - Severity: Medium

*   **Affected Scope:** [Lines 277-284](../DESIGN-2026-12.md#L277-L284)
*   **Discrepancy Description:** two risks are stated only as arguments against alternatives: a
    permanent redirect is cached and cannot be changed, and an edit needs Python.
*   **Rationale:** the design ships two such redirects.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** two lines; a new section is not needed (stage 8).
*   ***Proposed Edit:***
    *   Location: "Risks that stay". Add: "The two redirects are 308 (permanent). Browsers cache them,
        so their target cannot be changed later for someone who has already followed one." The Python
        line is the A5 sentence.

### [A8] [`egm-structural`] - Severity: Medium

*   **Affected Scope:** [Lines 39-56](../DESIGN-2026-12.md#L39-L56)
*   **Discrepancy Description:** the button change is in the Overview, the plan and the alternatives
    but has no goal.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** it is what the owner asked for ("buttons in all").
*   ***Proposed Edit:***
    *   Location: Goals. Add: "Every résumé link on the site (the fold, the footer, the question box's
        answer) opens the CV page in the visitor's language. `resume_download` counts only downloads."

### [A9] [`egm-structural`, `egm-design`, `egm-implementation-readiness`] - Severity: Medium

*   **Affected Scope:** [Lines 255-260](../DESIGN-2026-12.md#L255-L260), item 13 case 4
*   **Discrepancy Description:** the page check names roles, years and bullets only. The summary,
    skills, education, languages and the "CV is in English" line are not asserted. "Every string"
    would wrongly include link addresses.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the wider check fits the existing case.
*   ***Proposed Edit:***
    *   Location: item 13 case 4. Change to: "the text of `main article[lang="en"][dir="ltr"]` contains
        every string in `cv.json` except `pdfFooter` and the contacts' `href` values; each `href` is
        the address of a link in the block; the English note is present on `ar` and `he` and absent on
        `en`."
    *   Location: "The page". Add: "The page shows every field of `cv.json` except `pdfFooter`."

### [A10] [`egm-structural`, `egm-design`, `egm-comprehension`, `egm-zoom-out`] - Severity: Medium

*   **Affected Scope:** [Lines 79-80](../DESIGN-2026-12.md#L79-L80), 238-241, 386-387, 402-403
*   **Discrepancy Description:** an Open Question asks whether Web Analytics was ever on, while
    Alternative M says "No event has ever been recorded". Today's event behaviour is not stated. "Adds
    none per visit" is not exact.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: line 238. Add first: "Today the fold and footer buttons both fire `resume_download`;
        the question-box link fires nothing."
    *   Location: line 386-387. Change to: "As of 2026-11-15, per `TASKS.md`, Web Analytics had not
        been turned on, so the rename loses no history."
    *   Location: line 402-403. Change to: "a visitor who opens the page and then downloads fires two
        events where one fired before."

### [A11] [`egm-style`, `egm-structural`, `egm-comprehension`] - Severity: Medium

*   **Affected Scope:** [Lines 26-28](../DESIGN-2026-12.md#L26-L28), 201, 298, 305-306, 314, 349, 364, 386, 506-507
*   **Discrepancy Description:** "six reviewers", "the drafter" and "the experts" are cited as
    evidence and never identified; a reader would take them for people. Alternative H's only reason is
    a vote count.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the counts are automated review passes, not evidence a reader can weigh.
*   ***Proposed Edit:***
    *   Location: lines 298, 305-306, 314, 349, 364, 386. Delete each "rejected by ... reviewers"
        clause.
    *   Location: line 349. Change to: "a link that ends in `.pdf` must return a file, for people and
        for applicant-tracking tools alike."
    *   Location: line 201. Change "Decided by the drafter, following five of the six reviewers; the
        owner can overturn it." to "Not yet decided by the owner (see Open Questions)."
    *   Location: line 26. Add after "role-played": "(played by the assistant that drafted this
        document)".
    *   Location: line 506-507. Change to "Why: the page must be plain, selectable and
        server-rendered."

### [A12] [`egm-style`, `egm-comprehension`] - Severity: Medium

*   **Affected Scope:** whole file
*   **Discrepancy Description:** one concept has several names; site terms are undefined.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** stage 8 limited this to three merges and four definitions; "CV" against
    "résumé" and "check" against "test" are real distinctions in the code and stay.
*   ***Proposed Edit:***
    *   Change: "forward(s)" becomes "redirect(s)"; "the data file", "the JSON" and "the one place"
        become "`cv.json`" after its first introduction; "the PDF tool" becomes "reportlab".
    *   Change: a clause at first use for "the fold" and "the question box" (in the A2 paragraph),
        "canonical" ("the one address a page tells search engines to index") and "308 (permanent
        redirect)".

### [A13] [`egm-style`, `egm-comprehension`] - Severity: Medium

*   **Affected Scope:** lines 25-26, 30, 32, 35-36, 125, 212, 213-214, 227, 281-282, 296-297, 311, 320, 324-327, 334, 354-355, 363, 471-472, 590-591, 606
*   **Discrepancy Description:** wording that hides the actor, dangles, or stands in for a fact.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   "byte-for-byte the same size and the same one-page CV" becomes "the same size (5,499 bytes) and
        the same one-page CV".
    *   "Git agrees." becomes "The git history shows the same:".
    *   "it deletes nothing" becomes "it leaves the kept PDF untouched" (and matches item 5).
    *   "the work is lifted out by hand" becomes "the owner or an assistant copies the changes onto
        another branch by hand".
    *   "Checked on this machine" becomes "Checked on the owner's machine on 2026-12-06".
    *   "for good" becomes "permanently"; "fixing forward" becomes "correcting the page in place";
        "addresses that bounce" becomes "addresses that redirect".
    *   "awkward to read", "heavy", "brittle", "more code for a worse result": each replaced by the
        fact behind it (7.5 pt type; a browser binary of several hundred megabytes; decoding
        compressed streams by hand; redirects or a second root layout).
    *   "Kept in the build, every role needs two wordings" becomes "If the script kept building it,
        every role would need two wordings in `cv.json`."
    *   "stale-proofed wrongly" (471-472) becomes "the script refuses to write a PDF without a stamp
        or with a second page."
    *   "without the third change" (590-591) becomes "without the change to the homepage's résumé
        assertion".
    *   "the two summary lines" (606) becomes "the summary's last sentence, the tagline and the
        unsupported skills rows".

### [A14] [`egm-implementation-readiness`, `egm-codebase-details`, `egm-style`] - Severity: Medium

*   **Affected Scope:** [Lines 519-526](../DESIGN-2026-12.md#L519-L526) (item 11), 496-507, 186-188
*   **Discrepancy Description:** the page's look is described in a sentence. Surface colour,
    breakpoint, sizes, bullet markers, link styling and the download link's rule are left to the
    implementer, and the obvious choice (the dark default) fails contrast with the tokens listed.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** confirmed in `globals.css` (lines 29-36, 189-212) and Tailwind's preflight.
*   ***Proposed Edit:***
    *   Location: item 11. Replace the prose with this table and one sentence ("Sizes may move by a
        step after the browser pass; the structure does not").

        | Part | Rule |
        | --- | --- |
        | Shell | the `div` reuses `.site-shell` |
        | Surface | `main.cv-main`: `background: var(--paper); color: var(--ink)`, inline padding `var(--page-gutter)`, block padding 56px top and 96px bottom (32px and 64px at 620px and below) |
        | Column | `max-inline-size: 70ch`, centred with `margin-inline: auto` |
        | Actions row | flex, wraps, gap 12px 20px, 32px below it; in the page's own font and direction |
        | Download link | new `.cv-download`: ink background, paper text, `min-height: 44px`, padding 0 18px, radius 4px, 14px weight 800; no transform, no transition; hover swaps the two colours |
        | Note | 15px, `var(--muted-light)` |
        | CV block | `font-family: var(--font-latin), Arial, sans-serif`; 16px, line height 1.6 |
        | Name (`h1`) | 34px (28px at 620px and below), weight 800, line height 1.1 |
        | Tagline | 16px, weight 600 |
        | Contacts | a wrapping row, 15px; links underlined with a 3px offset; `overflow-wrap: anywhere` |
        | Section title (`h2`) | 18px, weight 800, a 1px `var(--line-light)` rule above, 32px space above the rule |
        | Role row | title (`h3`, 16px, weight 700) and period (15px, `var(--muted-light)`) on one line, space between; stacked at 620px and below |
        | Bullets | `list-style: disc`, `padding-inline-start: 1.2em` |
        | Skills (`dl`) | two columns, label 14ch and weight 700; stacked at 620px and below |
        | Focus | the site's existing focus outline, unchanged |

    *   Location: line 186-188. Add: "The CV sits on the site's light paper surface with ink text."

### [A15] [`egm-implementation-readiness`, `egm-style`, `egm-codebase-details`] - Severity: Medium

*   **Affected Scope:** [Lines 151-165](../DESIGN-2026-12.md#L151-L165), item 4 (440-449), item 9 (496-507)
*   **Discrepancy Description:** field types and the markup for `location`, `languages`, the role
    heading and the links are not stated; neither are the joins the script keeps.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: lines 151-165. Add: "`skills[].items` is one comma-joined string, as the script holds
        it today. Every other value is a string or a list of strings. Separators (' | ', ' - ',
        '| Page N') stay in Python."
    *   Location: item 9. Replace the sentence about the `article` with a numbered list:
        1.  `name` is the `h1`.
        2.  `tagline` is a paragraph under it.
        3.  `contacts` is a `ul`; each item is a plain untracked `<a>` whose text is the label.
            `https` addresses get `target="_blank" rel="noreferrer"` as the footer's external links
            do; the `mailto:` does not.
        4.  `location` is the last item of that list, as text.
        5.  `headings.summary` and `summary`: an `h2` and one paragraph.
        6.  `headings.experience` and `experience`: an `h2`, then per role an `h3` reading
            "title - company" as the PDF prints it, the period in a `p`, and a `ul` of bullets.
        7.  `headings.skills` and `skills`: an `h2` and one `dl` (`dt` label, `dd` items).
        8.  `headings.education`, `education` and `languages`: an `h2`, a `p`, and a `ul` of the three
            languages. The PDF joins them on one line with " | ".
        9.  `pdfFooter` is not rendered.
    *   Location: item 9, the download link. Add: "It carries the `download` attribute, as the site's
        other file links do (`project-page.tsx` lines 73-83). The note renders only when `englishNote`
        is not empty."

### [A16] [`egm-implementation-readiness`, `egm-codebase-details`, `egm-style`] - Severity: Medium

*   **Affected Scope:** [Lines 582-591](../DESIGN-2026-12.md#L582-L591) (item 19), items 15-17, line 400
*   **Discrepancy Description:** three assertions pass when the thing they guard is wrong (canonical
    "ending in `/cv`", homepage link "ending in `/cv`", an English-block selector that matches
    `<html>`). Group D has no automated test. Item 19 sits in group D but checks groups A to C.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** `layout.tsx` line 70 confirms the selector trap.
*   ***Proposed Edit:***
    *   Location: item 19. Replace with a numbered list, each step landing with the group named:
        1.  (A) Fetch both old addresses with `redirect: "manual"`. Assert status 308 and that the
            `Location` header's pathname is `/Fathallah_Haj_DevOps_CV_2026.pdf`.
        2.  (B) Fetch the kept PDF. Assert status 200, a content type containing `application/pdf`,
            and that the body contains `cv-source-sha256:` followed by the SHA-256 of the local
            `src/content/cv.json`. Line endings are normalised with the script's existing `lf` helper,
            whose condition is widened to cover `.json`.
        3.  (C) Add `/cv`, `/ar/cv` and `/he/cv` to the route list. Route them to a new `checkCv`
            and keep `checkHome` for homepage routes only.
        4.  (C) `checkCv` asserts: exactly one `h1`; exactly one
            `main article[lang="en"][dir="ltr"]`; exactly one link inside `main` whose address ends in
            the kept PDF's name; the canonical link's pathname equals `/cv`; no `hreflang` alternates.
        5.  (D) In `checkHome`, replace the PDF assertion (line 26) with: a link whose pathname equals
            `/cv` on `/`, `/ar/cv` on `/ar`, `/he/cv` on `/he`.
    *   Location: item 15. Add `src/components/home/home-sheet-page.test.tsx` (Modify): "one
        `it.each(locales)` case: the first-screen résumé link, the footer's résumé link and
        `answersFor(locale)`'s résumé link all equal `localizedPath(locale, "/cv")`, and the footer's
        GitHub and LinkedIn addresses still start with `https://`."
    *   Location: line 400. Change "revert group D" to "revert group D (the buttons and step 5 of the
        deployment check)".

### [A17] [`egm-implementation-readiness`, `egm-codebase-details`, `egm-zoom-out`, `egm-style`] - Severity: Medium

*   **Affected Scope:** [Lines 215-216](../DESIGN-2026-12.md#L215-L216), 466, 625-629
*   **Discrepancy Description:** `invariant=1` sets the PDF's creation date to 2000-01-01 (author's
    run). Without it every rebuild changes the bytes, so "a second run leaves `git status` clean"
    cannot pass. "A scratch copy" implies an input-path option that does not exist.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: lines 215-216 and line 466. Delete.
    *   Location: lines 625-627. Change to: "`npm run cv:build` succeeds and prints the path and
        `1 page`. Then repeat one bullet in `cv.json` until the script exits with the one-page error,
        confirm the kept PDF is unchanged, and undo the edit."
    *   Location: lines 628-629. Change to: "Change one character in `cv.json` without rebuilding,
        confirm case 1 fails with the command in its message, and undo the edit."

### [A18] [`egm-codebase-details`, `egm-style`, `egm-implementation-readiness`] - Severity: Medium

*   **Affected Scope:** [Lines 451-472](../DESIGN-2026-12.md#L451-L472) (item 5), 207-220
*   **Discrepancy Description:** item 5 lists what to delete but not the functions that must change;
    escaping has two traps (plain-string sinks, `.upper()` order); the page count's source, the
    temporary file's place, the stamp's format, the messages and the document title are unstated.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the author ran the in-memory build, the page count and the escape order on
    2026-12-06 (stage 9 report).
*   ***Proposed Edit:***
    *   Location: item 5. Replace the bullets with:
        1.  Load `cv.json` once at module scope: `ROOT / "src" / "content" / "cv.json"`, read as
            UTF-8 with the `json` module. The `footer` callback has a fixed signature, so it reads the
            loaded data, not an argument.
        2.  Delete: `CONTACTS`, `SUMMARY`, `ROLES`, `SKILLS`, `ONE_PAGE_EXPERIENCE` (now in
            `cv.json`); `PROJECTS`, `ONE_PAGE_PROJECTS` (dropped); the `Role` and `Project` classes;
            `full_story`; `ONE_PAGE_OUTPUT` and `FULL_OUTPUT`; the `body` and `footer` paragraph
            styles; `skill_table`'s `compact` parameter; the `PageBreak` and `dataclass` imports.
        3.  Change to read `cv.json`: `contact_line()`, `role_heading()` (takes the role's dictionary),
            `skill_table()`, `header()`, `one_page_story()` and `footer()`. The "Selected Engineering
            Work" section is removed from `one_page_story()`.
        4.  Escaping. Text placed in a `Paragraph` is passed through `xml.sax.saxutils.escape` at the
            call site, after any `.upper()`. Link addresses use `escape(href, {'"': "&quot;"})`.
            Three strings are not markup and are not escaped: the footer text (drawn with
            `drawCentredString`) and the document's `title` and `author`.
        5.  The stamp: `subject="cv-source-sha256:<64 lowercase hex characters>"` passed to
            `SimpleDocTemplate`, where the hash is the SHA-256 of the file's bytes after `\r\n`
            becomes `\n`.
        6.  The document `title` becomes "Fathallah Haj DevOps CV 2026" and `author` is `name` from
            `cv.json`.
        7.  The one-page gate: build into `io.BytesIO`. If `doc.page` is not 1, print
            `The CV no longer fits on one page (N pages). The PDF was not changed.` to standard error
            and exit with status 1. Otherwise write the buffer to the kept path and print the path
            and `1 page`. No temporary file exists at any point.
        8.  A header comment: "Python 3 with reportlab 5.0.1. Run: npm run cv:build".
    *   Location: lines 213-214. Change to: "If it is not 1, it leaves the kept PDF untouched, exits
        with an error and says the CV no longer fits on one page."

### [A19] [`egm-implementation-readiness`] - Severity: Medium

*   **Affected Scope:** [Lines 443-448](../DESIGN-2026-12.md#L443-L448) (item 4), 167
*   **Discrepancy Description:** a dump reaches module constants only. Nine strings sit inside
    function bodies and must be copied by hand, so "not retyped" cannot hold for them. The dump must
    run before item 5 deletes the constants.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 4. Add: "The dump runs before item 5. The strings inside function bodies are
        copied by hand, then a throwaway check confirms that every string in `cv.json` appears in the
        old script's source."

### [A20] [`egm-zoom-out`, `egm-style`, `egm-codebase-details`] - Severity: Medium

*   **Affected Scope:** [Lines 488-494](../DESIGN-2026-12.md#L488-L494) (item 8), 77-78, 245-250
*   **Discrepancy Description:** `ui.ts` has no comments, so "the same comment the other drafts carry"
    points at nothing. The Arabic and Hebrew page titles are the live résumé labels, so three strings
    per language are unread, not four.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 8. Change the last sentence to: "Above the Arabic and Hebrew `download` and
        `englishNote` values, add the comment `// Draft: not yet read by the owner.`"
    *   Location: line 77 and the table header. Change "Four" to "Three" and mark the title row
        "(already live as the résumé label)".

### [A21] [`egm-style`] - Severity: Medium

*   **Affected Scope:** [Lines 576-580](../DESIGN-2026-12.md#L576-L580) (item 18), 237
*   **Discrepancy Description:** "loses 'as a PDF' in the three languages" cannot be carried out; the
    phrase exists only in English.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 18 and line 237. Change to: "replace the `answer` of the `intent: "resume"`
        entry (line 174) with the three sentences in the wording table."

### [A22] [`egm-zoom-out`, `egm-codebase-details`, `egm-implementation-readiness`] - Severity: Medium

*   **Affected Scope:** [Lines 535-548](../DESIGN-2026-12.md#L535-L548) (item 13), 145, 257
*   **Discrepancy Description:** a `.ts` file cannot hold JSX. Case 2 guards nothing once the script
    cannot write the files. The file-read precedent that was cited runs in the node environment, which
    removes `DOMParser`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 13. Rename to `src/content/cv.test.tsx`. Delete case 2 (five cases remain). Add:
        "`cv.json` and the PDF are read from disk with `readFileSync(join(process.cwd(), ...))` as
        `src/content/portfolio.test.ts` does, with no environment comment. Case 1 hashes the file as
        read from disk, not the imported object."
    *   Location: lines 145 and 257. Update the file name and remove "the two deleted files are
        absent".

### [A23] [`egm-codebase-details`] - Severity: Medium

*   **Affected Scope:** items 9, 13, 14
*   **Discrepancy Description:** after item 14 no TypeScript file holds the PDF's path, and the page
    and the test both need it.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 14. Add: "Export `cvPdfPath = "/Fathallah_Haj_DevOps_CV_2026.pdf"` beside
        `profile`. The page and the test import it. `next.config.ts` and the deployment script keep
        literals, as the script does today."

### [A24] [`egm-zoom-out`, `egm-comprehension`] - Severity: Low

*   **Affected Scope:** [Lines 610-613](../DESIGN-2026-12.md#L610-L613) (item 22)
*   **Discrepancy Description:** the item names `design_draft.md`, which is a duplicate of this file.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 22. Change to: "`design/cv/DESIGN-2026-12.md` and `design/cv/concepts_brief.md`
        (Keep). `design/cv/design_draft.md` is an identical working copy and is deleted after
        approval."

### [A25] [`egm-structural`] - Severity: Low

*   **Affected Scope:** [Lines 55](../DESIGN-2026-12.md#L55), 201-203
*   **Discrepancy Description:** the single canonical is "decided by the drafter" yet stands as a
    Goal, a CUJ and a Check.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: Open Questions. Add: "**One canonical or three.** The plan names `/cv` as the one
        address to index for all three. The other option is three addresses that each name themselves,
        as the case-study pages do; that tells search engines there are Arabic and Hebrew versions of
        a text that is English. The plan assumes one until the owner says otherwise."

### [A26] [`egm-structural`] - Severity: Low

*   **Affected Scope:** [Lines 41-43](../DESIGN-2026-12.md#L41-L43), 84-90
*   **Discrepancy Description:** CUJ 1 covers one button and omits the English note; the goal lists
    the note on all three addresses while the plan shows it on two.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: line 87. Change to "they tap a résumé link (the fold, the footer or the question
        box's answer)". Line 90: add "On the Arabic and Hebrew pages one line says the CV is in
        English."
    *   Location: line 42-43. Change to "(site header, footer, the download label and, on the Arabic
        and Hebrew addresses, one line saying the CV is in English)".

### [A27] [`egm-structural`, `egm-zoom-out`] - Severity: Low

*   **Affected Scope:** [Lines 266-275](../DESIGN-2026-12.md#L266-L275), 389-392
*   **Discrepancy Description:** "Order of work" restates the detailed plan's groups; "Not built
    because nobody needs it" is a non-goals list under Alternatives.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: 266-275. Reduce to one sentence naming the four groups and pointing at the detailed
        plan.
    *   Location: 389-392. Move the items not already listed into Non-Goals and delete the heading.

### [A28] [`egm-design`] - Severity: Low

*   **Affected Scope:** [Line 65](../DESIGN-2026-12.md#L65), 207-208
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: line 207-208. Add: "Removing the section leaves white space at the foot of the
        page. It is not filled."

### [A29] [`egm-design`, `egm-zoom-out`] - Severity: Low

*   **Affected Scope:** [Lines 177-179](../DESIGN-2026-12.md#L177-L179)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: line 179. Add: "The page carries them unchanged, including the header's call to
        action and, after group D, a footer link that points at this page."

### [A30] [`egm-design`] - Severity: Low

*   **Affected Scope:** [Line 25](../DESIGN-2026-12.md#L25)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: line 25. Delete "It cannot be linked to a line," (no goal gives the page anchors).

### [A31] [`egm-codebase-details`, `egm-implementation-readiness`] - Severity: Low

*   **Affected Scope:** [Lines 528-533](../DESIGN-2026-12.md#L528-L533) (item 12)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 12. Add "`lastModified: new Date()`, as the other entries have".

### [A34] [`egm-codebase-details`] - Severity: Low

*   **Affected Scope:** items 15-17
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 15. Add: "The résumé links stay `TrackedAnchor` (a plain link and a full page
        load). The footer maps internal and external links through one component, and the smallest
        change keeps it."

### [A35] [`egm-implementation-readiness`, `egm-codebase-details`] - Severity: Low

*   **Affected Scope:** [Lines 595-600](../DESIGN-2026-12.md#L595-L600) (item 20)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the author confirmed `python` is 3.12.10 with reportlab 5.0.1 on this
    machine.
*   ***Proposed Edit:***
    *   Location: item 20. Change the last sentence to: "It names the local requirement (Python 3 and
        `pip install reportlab==5.0.1`) and says a rebuild always changes the PDF's bytes, so the PDF
        is committed only when `cv.json` changed."

### [A36] [`egm-implementation-readiness`, `egm-comprehension`] - Severity: Low

*   **Affected Scope:** [Lines 623-641](../DESIGN-2026-12.md#L623-L641)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: after each group heading. Add one "Then run" line: A, `npm run build`; B,
        `npm run cv:build`; C, `npm test` and `npm run lint`; D, `npm test`, then the deployment check
        against `npm run start`.
    *   Location: line 632-633. Change to "at 360 x 640 and at 1440 x 900 ... the download link
        inside the first 640 px".
    *   Location: line 638-639. Change to: "the two design-review skills the owner approved for this
        task (`impeccable` and `web-design-guidelines`) are run over the changed UI files; every
        finding is fixed or answered in the report."

### [A37] [`egm-comprehension`] - Severity: Low

*   **Affected Scope:** [Line 608](../DESIGN-2026-12.md#L608)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** the journal entry is a rule of the workstation, not a part of this design; it
    is still sent.
*   ***Proposed Edit:***
    *   Location: line 608. Delete "An UpNote journal entry is sent with the `upnote` skill."

### [A38] [`egm-codebase-details`] - Severity: Low

*   **Affected Scope:** item 16
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: item 16. Add: "The comment at line 6 ('the footer both homepages use') becomes 'the
        footer the homepages and the CV page use'."

### [A39] [`egm-codebase-details`] - Severity: Low

*   **Affected Scope:** `concepts_brief.md` at the repository root, lines 63 and 423
*   **Discrepancy Description:** the homepage rebuild's brief lists `resume_download` as a button
    event.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** it is the committed record of another piece of work, not code, and it was
    true when written.

## Contested

### [C3, part] [`egm-design`] - Severity: Medium

*   **Discrepancy Description:** "The 'Updating the CV' note the brief listed as a goal is absent."
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** it is item 20, [lines 595-600](../DESIGN-2026-12.md#L595-L600). That reviewer
    read lines 1-406 only.

### [C7, part] [`egm-structural`] - Severity: Medium

*   **Discrepancy Description:** "No sideways scroll at 360 px cannot be tested in jsdom; name the
    manual check."
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** named in the Verification Plan, [lines 632-635](../DESIGN-2026-12.md#L632-L635).

### [C8, part] [`egm-structural`] - Severity: Medium

*   **Discrepancy Description:** "The question-box link is untracked; say this is deliberate."
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** item 17, [line 574](../DESIGN-2026-12.md#L574): "The link in the answer stays
    an ordinary untracked link."

### [D N2] [`egm-design`] - Severity: Low

*   **Discrepancy Description:** "The full `<title>` string is not specified."
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** item 10, [lines 513-514](../DESIGN-2026-12.md#L513-L514).

## Recommendations dropped by the stage 8 reviewer

Recorded in the "Dropped or contested" table of the consolidated report with the reason for each.
None is applied.
