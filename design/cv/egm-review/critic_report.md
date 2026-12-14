# Stage 7: Critic review

**Target:** `design/cv/DESIGN-2026-12.md` (FeatureRange, lines 1-406)

## Reviewer Status

| Reviewer | Status | Findings |
| --- | --- | --- |
| `egm-design` | completed | 0 Blocker, 4 Major, 9 Nit |
| `egm-structural` | completed | 0 Blocker, 6 Major, 10 Nit |
| `egm-style` | completed | 0 Blocker, 10 Major, 5 Nit, about 25 more of the same kinds |

Nothing was run by any reviewer. Findings that two reviewers raised are merged below and name both.
`D` is `egm-design`, `S` is `egm-structural`, `W` is `egm-style` (writing).

## Prioritized Findings

### C1. The "cannot disagree" goal is stronger than what the stamp proves - Severity: Major

*   **Reviewer Lens:** D (M1), S (M3), W (1)
*   **Affected Scope:** lines 50-51, 96-97, 109-111, 210-212, 257, 331-336
*   **Discrepancy:** line 50 says the page and the PDF "cannot disagree without something failing".
    Three ways they disagree with every check green: the script or reportlab changes and the PDF is
    not rebuilt (the stamp hashes `cv.json` only); a field is drawn by one side only (nothing checks
    the PDF side); a character the PDF's built-in Helvetica cannot draw renders on the page and as a
    wrong glyph in the PDF (reportlab behaviour from the reviewer's memory, not verified). The
    brief's "ASCII" assertion for the test was dropped without a reason. CUJ 2's "its text is the
    text on the page" has no check.
*   **Recommendation:** reword the goal and CUJ 2 to what is proven: a PDF built from an older
    `cv.json` fails a check. Restore the character-set assertion. List the script-change case under
    risks, or fold the script's hash into the stamp.

### C2. Groups A to C are not free of the homepage branch, and the staging fails its own check - Severity: Major

*   **Reviewer Lens:** D (M2), S (M4, N6)
*   **Affected Scope:** lines 56, 123-126, 177-179, 258-259, 270-275, 400
*   **Discrepancy:** group C's component renders `SiteFooter`, which per the brief's git check exists
    only on `homepage-sheet`, so lifting A to C onto `main` does not compile and line 56 is not true
    as written. The footer holds the résumé link, which points at the PDF until group D, so at the
    end of group C, after "revert group D", and after a lift that leaves D behind, the page has two
    PDF links and fails the "exactly one link to the PDF" check. The branch decision also has an
    unnamed cost: the live CV keeps the Argus section and all three PDFs until an undated merge,
    although A and B need no homepage.
*   **Recommendation:** say C depends on the shared footer, which exists only on this branch. Scope
    the one-link check to the download row and the CV block, or move the `portfolio.ts` address and
    the footer change into group C. Add the waiting cost beside the accepted lift cost.

### C3. Problem 2 (the CV is not kept current) is only partly solved, and the spec does not say so - Severity: Major

*   **Reviewer Lens:** D (M3)
*   **Affected Scope:** lines 29-32, 46-47, 105-111, 219-220, 322-329, 392
*   **Discrepancy:** today an edit is "edit Python, run Python". After the change it is "edit JSON,
    run Python, commit a binary". Alternative E is rejected for needing Python, yet the chosen design
    still needs Python and an unpinned local reportlab for every finished edit. Nothing makes
    staleness visible: neither the page nor the PDF carries a date. The "Updating the CV" note the
    brief listed as a goal is absent from this range.
*   **Recommendation:** state the limit under risks ("the sentence is easier to find; the run is
    unchanged") and restore the note. A visible "updated" date is the owner's call.

### C4. The Argus removal leaves skills with no supporting line, and the Open Questions miss them - Severity: Major

*   **Reviewer Lens:** D (M4)
*   **Affected Scope:** lines 54, 62, 72-76; `scripts/generate_resume.py` lines 159-165
*   **Discrepancy:** after the removal, OpenTofu, External Secrets and Loki appear only in the skills
    rows; TypeScript and Node.js were supported only by Argus bullets; "LLM APIs, tool calling" keeps
    only the thin "used AI tools/APIs" bullet. GKE and Hetzner have no supporting line today either.
*   **Recommendation:** add the skills rows to the first Open Question so the owner decides them
    together with the summary and tagline.

### C5. Risks and their mitigations are scattered, and three are stated only as arguments against alternatives - Severity: Major

*   **Reviewer Lens:** S (M1)
*   **Affected Scope:** lines 123-129, 277-284, 398-403, 79-80, 333, 362-363, 379
*   **Discrepancy:** there is no Risks & Mitigations section. A permanent redirect is cached by
    browsers and cannot be changed later (said against renaming the file, not about the two
    redirects the design ships). The stamp does not prove the same words. An edit on a machine
    without Python cannot rebuild the PDF. Most listed risks have no mitigation beside them.
*   **Recommendation:** one H2 "Risks & Mitigations" with risk and mitigation pairs; move "Risks that
    stay" and the rollback into it.

### C6. The button change has no goal - Severity: Major

*   **Reviewer Lens:** S (M2)
*   **Affected Scope:** lines 16, 87, 230-241, 382-387 against Goals 39-56
*   **Recommendation:** add a goal: every résumé button opens the CV page in the visitor's language,
    and `resume_download` counts only downloads.

### C7. Several goals have no stated check - Severity: Major

*   **Reviewer Lens:** S (M6), D (N8)
*   **Affected Scope:** Goals 41-45, 54, 56 against Checks 255-264
*   **Discrepancy:** not asserted anywhere: the furniture in the visitor's language and the "CV is in
    English" line; no script, no loading screen, no motion; the Argus projects being gone; the
    summary, skills, education and languages on the page (the check names only roles, years and
    bullets). "The page" never lists which data-file fields it shows. No sideways scroll at 360 px
    and the visible download link cannot be tested in jsdom; name the manual check.
*   **Recommendation:** list the rendered fields in "The page" and extend Checks.

### C8. The same analytics fact is both open and settled - Severity: Major

*   **Reviewer Lens:** S (M5), D (N6)
*   **Affected Scope:** lines 79-80 against 386-387 and 402-403
*   **Discrepancy:** Open Questions asks whether Web Analytics was ever on; Alternative M says "No
    event has ever been recorded". "Adds none per visit" is loose: a download now fires two events.
    The question-box link is untracked, so `resume_open` undercounts; say this is deliberate.
*   **Recommendation:** date the claim (as of 2026-11-15, per `TASKS.md`) and correct the cost line.

### C9. The people cited as evidence are never identified - Severity: Major

*   **Reviewer Lens:** W (2), S (N10)
*   **Affected Scope:** lines 26-28, 201, 298, 314, 349, 364, 386
*   **Recommendation:** one sentence near the top saying who the six reviewers, the three role-played
    readers and "the drafter" are. Give Alternative H a reason beyond the vote count.

### C10. One concept has several names, and site terms are undefined - Severity: Major

*   **Reviewer Lens:** W (5, 6)
*   **Affected Scope:** whole range
*   **Discrepancy:** "forward" against "redirect"; "the data file", "`cv.json`", "the JSON", "the one
    place"; "the PDF tool" against "reportlab"; "check" against "test"; "CV" against "résumé". "The
    fold", "the question box", "the roles strip" and "the runbook" are not explained.
*   **Recommendation:** one term each; a clause of definition at first use.

### C11. Wording that hides the actor, dangles, or stands in for a fact - Severity: Major

*   **Reviewer Lens:** W (3, 4, 7, 8, 9, 10)
*   **Affected Scope:** lines 25-26, 32, 35-36, 125, 212, 213-214, 268, 282, 297, 305, 311, 320,
    324-327, 334, 354-355, 363
*   **Discrepancy:** "byte-for-byte the same size"; "it deletes nothing"; "the work is lifted out by
    hand"; "checked on this machine"; "Kept in the build, every role needs two wordings"; "awkward to
    read", "heavy", "brittle", "more code for a worse result"; Alternative E's shorthand. The
    reviewer supplied a rewording for each.

### Nits

*   **D N1:** `twitter` metadata is not listed; `/cv` would inherit the homepage's card title.
*   **D N2:** the full `<title>` string is not specified in the wording table ("CV · Fathallah Haj").
*   **D N3:** Problem 1 says the PDF "cannot be linked to a line", but no goal gives the page
    anchors. Add ids on sections and roles, or drop the claim.
*   **D N4, S N7:** "one page or fail" does not say the kept PDF is left untouched; the test has no
    page-count check on the committed file (`/Count 1` is plain text in the current PDF).
*   **D N5:** two side effects are unnamed: invariant mode is believed to fix the PDF's dates at
    2000-01-01 (not verified), and the document properties will show the stamp as the Subject.
*   **D N7:** costs of the shared header and footer are unnamed: the footer's self-link on `/cv`, the
    "Start a project" call to action above an employee CV, the file now two taps from the homepage.
    No check asserts the language switch on `/ar/cv` targets the three CV addresses.
*   **D N9:** the PDF's look changes although changing it is a non-goal: the lower part of the page
    will probably be empty.
*   **S N1:** the single canonical is "decided by the drafter" yet is a Goal, a CUJ and a Check.
*   **S N2, N3:** CUJ 5's actor is a crawler; CUJ 1 omits the English-note line; no journey covers
    the question-box route.
*   **S N4:** the goal lists the English note on all three addresses; the plan shows it on two.
*   **S N8, N9:** "Order of work" sits in the architecture section and is repeated later; "Not built
    because nobody needs it" is a non-goals list under Alternatives.
*   **W 11-15:** idioms ("Git agrees", "for good", "fixing forward", "addresses that bounce"), "page
    furniture", sentences carrying several ideas, "a readable line length", loose wording in the
    Open Questions. About 25 further instances: undefined technical terms ("canonical", "Open
    Graph", "308", "invariant mode"), sentence fragments, agentless passives.

## Categories with no findings

Em dashes, wikilinks, promotional adjectives (W). Header hierarchy, malformed Markdown, link
compliance (S). Scalability, infrastructure cost, single points of failure, security beyond the
privacy note (D).

## Claims the design reviewer checked and found accurate

The layout gives every child the homepage metadata; metadata merges shallowly; config redirects run
before `/public` files and permanent means 308; the proxy skips dotted paths; exactly three readers
of the `kind: "resume"` entry; the answer sentence at `home.ts` line 174; `now.json` as the import
precedent; the deployment check's PDF assertion at line 26; the `cv.json` shape matches the script.

## Not verifiable by reading files

Git history and what `main` contains; reportlab glyph fallback, invariant dates and byte stability;
the host's redirect behaviour; search-engine handling; any rendering; the Arabic and Hebrew wording.
