# Consolidated review: /cv page design

**Target:** `design/cv/DESIGN-2026-12.md` (645 lines; feature spec 1-406, implementation plan 407-645)
**Date:** 2026-12-06
**Stages run:** 5 Zoom Out, 6 Comprehension, 7 Critic (design, structure, writing), 8 Intermediate
Zoom Out, 9 Implementation Readiness (readiness, code accuracy, writing). Ten reviewer passes, each a
fresh reader with read-only tools. Nothing was run by a reviewer; what the author ran afterwards is
recorded at the end of the stage 8 and stage 9 reports.

**Result:** 0 Blockers. 23 Major action items. 14 Nit action items. 15 recommendations dropped by
stage 8 or contested with evidence. No reviewer would cut a part of the design, and the code-accuracy
reviewer found the plan's statements about existing code accurate.

Stage reports: [zoom_out_report.md](zoom_out_report.md),
[comprehension_report.md](comprehension_report.md), [critic_report.md](critic_report.md),
[intermediate_zoom_out_report.md](intermediate_zoom_out_report.md),
[implementation_readiness_report.md](implementation_readiness_report.md). The proposed answer to each
item is in [goldfish_review_report.md](goldfish_review_report.md).

Source keys: `Z` stage 5, `Comp` stage 6, `C` / `D N` / `S N` / `W` stage 7, `F` stage 8, `I` / `R` /
`CB` / `W9` stage 9.

## 🔴 Blockers

None.

## 🟡 Major

### The design says more than it delivers

| ID | Action | Sources |
| --- | --- | --- |
| A1 | Reword the "cannot disagree" goal and CUJ 2 to what the stamp proves: a PDF built from an older `cv.json` fails a check. Add an ASCII assertion to the test. | C1, Comp 5, F5 |
| A2 | Say plainly what `main`, `homepage-sheet` and the host are, that the page depends on the shared header and footer (which exist only on `homepage-sheet`), and what waiting for that branch costs. Correct lines 56, 68, 126, 275 and 550. Scope the "exactly one PDF link" check to `main` so group C passes on its own. | Z M1, C2, Comp 1, Comp 5 |
| A5 | State the limit of the fix for "the CV is not kept current": the sentence is easier to find; the Python run is unchanged. | C3 |
| A6 | Add the skills the Argus removal leaves unsupported to the first Open Question. | C4 |
| A7 | Add two lines to "Risks that stay": the two 308 redirects are cached by browsers and cannot be retargeted; every finished edit still needs Python on the owner's machine. | C5 |
| A8 | Add a goal for the button change. | C6 |
| A10 | Date the analytics claim, state today's event behaviour, correct "adds none per visit". | C8, Comp 4, Comp 12, Z nit 5 |
| A11 | Remove the vote counts and "the drafter"; give Alternative H its actual reason. | C9, Comp 2 |

### The metadata and the checks

| ID | Action | Sources |
| --- | --- | --- |
| A3 | Put the page's metadata in `src/lib/seo.ts` as `cvMetadata(locale)`, starting from `homeMetadata(locale)` and overriding title, description, `alternates`, and the title, description and url inside `openGraph` and `twitter`. Add the risk line that the layout still hands homepage metadata to every new child page. | Z M2, D N1, F3, CB N2, R N7, R N8 |
| A9 | Widen the page check to every string in `cv.json` except `pdfFooter` and link addresses, and assert the "CV is in English" line on `ar` and `he` only. | C7, R N6 |
| A16 | Rewrite the deployment-check item as a numbered list of exact assertions, split so each part lands with the group it verifies. Add one test case for the three localised résumé links. | I3, R M3, CB M1, W9 9, CB N6, R N1 |
| A22 | Test file becomes `src/content/cv.test.tsx`, five cases: drop the "deleted files stay absent" case, read files from disk through `process.cwd()`, test `cvMetadata` not the route module. | Z nit 2, Z nit 7, CB N1, R N7 |

### The implementation plan leaves choices open

| ID | Action | Sources |
| --- | --- | --- |
| A4 | Move the two PDF deletions into group B beside the script change; group A is the redirects alone. | Comp 3, stage 8 |
| A14 | Specify the page's look with values: paper surface, shell class, column width, breakpoint, type sizes, bullet marker, download-link rule, underlined contact links. | I1, R M1, CB M2, W9 8 |
| A15 | Account for every `cv.json` field: its exact type, where the page renders it, which joins the script keeps. Decide link attributes. | I2, R M2, W9 7, CB N4, CB M3.6 |
| A17 | Remove `invariant=1` and the two verification steps that depend on it or on a "scratch copy"; reword to edit, confirm the failure, undo. | I4, R M4, CB N8, Z nit 3, W9 1, F4, D N5 |
| A18 | Rewrite the script item: explicit delete lists, the functions that change, where escaping applies and in what order, the in-memory build and page gate, the stamp format, the messages, the document title. | I5, CB M3, W9 3, W9 4, W9 10, R N2, R N3, R N4, D N4, S N7, Comp 10 |
| A19 | Say the dump covers module constants only, the function-body strings are copied by hand and checked, and the dump runs before the constants are deleted. | R N5 |
| A20 | `ui.ts`: give the literal draft comment, move the "render only when not empty" rule to the component, and count three unread strings per language, not four. | Z nit 1, W9 6, CB N9 |
| A21 | Answer sentence: "replace the `answer` of the `intent: "resume"` entry with the wording table's sentences". | W9 5 |
| A23 | Give the PDF's path one home in TypeScript after the résumé entry stops holding it. | CB N3 |

### Wording

| ID | Action | Sources |
| --- | --- | --- |
| A12 | Define "the fold", "the question box", "canonical" and "308" at first use; merge "forward/redirect", "the data file/the JSON/the one place" and "the PDF tool/reportlab". | C10, Comp 6, W 11-15 |
| A13 | Apply the reviewers' rewordings for sentences that hide the actor, dangle or stand in for a fact. | C11, Comp 9, Comp 10, Comp 11, Comp 13, W9 small |

## 🟢 Nits

| ID | Action | Sources |
| --- | --- | --- |
| A24 | Item 22 names the wrong file. `DESIGN-2026-12.md` is the record; `design_draft.md` is a duplicate. | Z nit 6, Comp 7 |
| A25 | Move the single-canonical decision into Open Questions as one line for the owner. | S N1 |
| A26 | Widen CUJ 1 to any résumé link and add the English-note clause; fix the goal that lists the note on three addresses. | S N2, S N3, S N4 |
| A27 | Delete the repeated "Order of work" detail and move "Not built because nobody needs it" into Non-Goals. | S N8, S N9, Z nit 4 |
| A28 | Say the PDF's look changes: white space at the foot, not filled. | D N9 |
| A29 | Name the cost of the shared header and footer on this page (the header's call to action, the footer's link to this page). | D N7, Z M1 |
| A30 | Delete "It cannot be linked to a line" from the Problem. | D N3 |
| A31 | Sitemap entry: `lastModified: new Date()` like the others. | CB N7, R N9 |
| A34 | Say the résumé buttons stay plain anchors on purpose. | CB N5 |
| A35 | README note: name Python and the install command; say a rebuild always changes the PDF's bytes. | R N11, CB N10, R M4 |
| A36 | Verification: one "then run" line per group; a height for "visible without scrolling"; a pass criterion for the design checks. | R N1, R N10, Comp 8 |
| A37 | Remove the UpNote sentence from the design (it is session workflow). | Comp 8, stage 8 |
| A38 | Update the comment at `site-footer.tsx` line 6. | CB |
| A39 | The root `concepts_brief.md` lists `resume_download` as a button event. | CB |

## Dropped or contested

| Recommendation | Source | Why |
| --- | --- | --- |
| Fold the script's hash into the stamp | C1 | Stage 8: any script edit, even a comment, would fail the tests until the binary is rebuilt. |
| A visible "updated" date | C3 | Stage 8: a new CV fact against the Non-Goals. |
| Anchors on sections and roles | D N3 | Stage 8: adds permanent addresses. A30 deletes the claim. |
| Page-count test on the committed PDF | D N4, S N7 | Stage 8: the script is the only writer and refuses a second page. |
| Assert the furniture language | C7 | Stage 8: the deployment check asserts `lang` and `dir` per route. |
| Assert no script, no loading screen, no motion | C7 | Stage 8: nothing to assert in jsdom. |
| Assert the Argus projects are gone | C7 | Stage 8: the data file has no projects field. |
| Check the language switch on `/ar/cv` | D N7 | Stage 8: `site-header.test.tsx` lines 25-34 test `currentPath`. |
| A new "Risks & Mitigations" section | C5 | Stage 8: two lines are enough (A7). |
| Move items 14 and 16 into group C | C2 | Stage 8: enlarges the lift the owner accepted. |
| One term for "CV" and "résumé", "check" and "test" | C10 | Stage 8: both are real distinctions in the code. |
| Define the scratch folder, `impeccable`, the guidelines | Comp 8 | Stage 8: session workflow, not design. |
| Restore the "Updating the CV" note | C3 | Contested: it is item 20, lines 595-600, outside the range that reviewer read. |
| Name the manual check for 360 px | C7 | Contested: Verification Plan, lines 632-635. |
| Full `<title>` string; "untracked link is deliberate" | D N2, C8 | Contested: item 10 lines 513-514; item 17 line 574. |

## Traceability matrix

Every raw finding maps to one row above.

| Raw finding | Maps to |
| --- | --- |
| Z M1 | A2, A29 |
| Z M2 | A3 |
| Z nits 1-7 | A20, A22, A17, A27, A10, A24, A22 |
| Comp 1, 2, 3 | A2, A11, A4 |
| Comp 4-13 | A10, A1/A2, A12, A24, A36/A37/dropped, A13, A13/A18, A13, A10, A13 |
| C1 | A1, dropped (script hash) |
| C2 | A2, dropped (move items) |
| C3 | A5, dropped (date), contested (README note) |
| C4, C5, C6 | A6, A7, A8 |
| C7 | A9, dropped (three assertions), contested (360 px) |
| C8 | A10, contested (untracked link) |
| C9, C10, C11 | A11, A12, A13 |
| D N1-N9 | A3, contested, A30, A18/dropped, A17, A10, A29/dropped, A9, A28 |
| S N1-N10 | A25, A26, A26, A26, n/a (merged into C8), A2, A18, A27, A27, A11 |
| W 11-15 | A12, A13 |
| F1-F5 | contested rows, A9/A22, A3, A17, A1 |
| I1 (R M1, CB M2, W9 8) | A14 |
| I2 (R M2, W9 7, CB N4) | A15 |
| I3 (R M3, CB M1, W9 9, CB N6) | A16 |
| I4 (R M4, CB N8, W9 1) | A17 |
| I5 (CB M3, W9 3, 4, 10, R N2-N4) | A18 |
| Stage 9 nits 1-13 | A19, A20, A3, A31, A22/A9, A23, A34, A21, A16/A36, A36, A35, A38, A13 |
| CB optional (root `concepts_brief.md`) | A39 |
