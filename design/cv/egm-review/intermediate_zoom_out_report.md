# Stage 8: Intermediate Zoom Out

**Target:** `design/cv/DESIGN-2026-12.md` (full file, lines 1-645)
**Reviewer:** `egm-zoom-out`, completed. Nothing was run.

The document was not edited between stages, so this stage judged the additions that stages 6 and 7
recommend, before they are applied. "Comp n" is a finding in `comprehension_report.md`; "C n" and
"D/S/W N n" are findings in `critic_report.md`.

**Verdict:** drop 14, keep 14 in a smaller form, keep 6 as recommended. Followed as listed, the test
file stays at six cases or fewer and the document gets shorter.

## 1. Additions to the design

| Source | Recommendation | Verdict | Smallest form |
| --- | --- | --- | --- |
| C1 | Fold the script's hash into the stamp | Drop | Any edit to the script, even a comment, would fail the tests until the binary is rebuilt, and it still misses a reportlab upgrade. |
| C1 | Restore the character-set assertion | Keep | One `expect` in test case 1: the text of `cv.json` is ASCII. |
| C1 | List the script-change case under risks | Keep, smaller | Three words in the reworded goal ("or an older script"). |
| C3 | A visible "updated" date | Drop | A new CV fact against the Non-Goals; needs hand upkeep; shows recruiters the staleness. |
| D N3 | Anchors on sections and roles | Drop | Delete "It cannot be linked to a line" from the Problem. |
| D N4, S N7 | Page-count test on the committed PDF | Drop | The script is the only writer and already refuses a second page. Fix the wording drift only. |
| C7 | Extend the page check to all fields | Keep, smaller | Case 4 becomes "every string in `cv.json` except `pdfFooter`". |
| C7 | Assert the "CV is in English" line | Keep | One `expect` in case 4: present on `ar` and `he`, absent on `en`. |
| C7 | Assert the furniture language | Drop | The deployment check already asserts `lang` and `dir` per route; the header has its own test. |
| C7 | Assert no script, no loading screen, no motion | Drop | Nothing to assert in jsdom; the browser pass covers it. |
| C7 | Assert the Argus projects are gone | Drop | The data file has no projects field. |
| D N1 | `twitter` metadata and its assertion | Keep | One `expect` on `twitter.title` in case 5. |
| D N7 | Check the language switch on `/ar/cv` | Drop | `site-header.test.tsx` lines 25-34 already test `currentPath`. |
| C2 | Scope the one-link check, or move items 14 and 16 into group C | Keep the first | Query inside `main` in case 4. Moving the items enlarges the lift. |
| Comp 3 | Script entry in group A, or merge A and B | Keep, smaller | Move the two deletions into group B beside the script change; group A is the redirects alone. |

## 2. Additions to the document

| Source | Recommendation | Verdict | Smallest form |
| --- | --- | --- | --- |
| C5 | A new "Risks & Mitigations" section | Keep, smaller | Two lines added to "Risks that stay": the two 308 redirects are cached and cannot be retargeted; every finished edit still needs Python. |
| C3 | State the limit of the fix for Problem 2 | Keep | "The sentence is easier to find; the run is unchanged." |
| C3 | Restore the "Updating the CV" note | Drop | It exists as item 20. |
| C4 | Add unsupported skills to the Open Question | Keep, smaller | One sentence naming what the removal orphans: OpenTofu, External Secrets, Loki, TypeScript, Node.js, "LLM APIs, tool calling". |
| C6 | A goal for the button change | Keep, smaller | One bullet: every résumé button opens the CV page in the visitor's language. |
| C7 | List the rendered fields | Keep, smaller | One sentence: the page shows every field of `cv.json` except `pdfFooter`. |
| C7 | Name the manual check for 360 px | Drop | Already in the Verification Plan. |
| Comp 1, C2, Comp 5 | Explain the branches, the footer dependency, the waiting cost, the host | Keep, merged | One three-sentence paragraph before the owner's decisions; then correct lines 56, 68 and 275. |
| Comp 2, C9 | Identify the drafter, reviewers and experts | Keep, smaller | Delete the vote counts; "the drafter" becomes "not yet decided by the owner". |
| Comp 4 | State today's event behaviour | Keep | One clause: today both buttons fire `resume_download`. |
| Comp 12, C8 | Date the analytics claim; correct the cost line | Keep | "As of 2026-11-15, per `TASKS.md`"; fix "adds none per visit". |
| C8 | Say the untracked question-box link is deliberate | Drop | Item 17 says it. |
| Comp 6, C10 | Define site terms | Keep, smaller | One clause each for "the fold" and "the question box". |
| Comp 8 | Define the scratch folder, UpNote, `impeccable`, the guidelines | Drop | Session workflow, not design. Delete the UpNote sentence. |
| W 11-15 | Define technical terms | Keep, smaller | A clause for "canonical"; "308 (permanent redirect)". No glossary. |
| D N2 | Full `<title>` in the wording table | Drop | Item 10 specifies it. |
| D N5 | Name invariant mode's side effects | Keep, smaller | Check the document properties once; see F4. |
| D N7 | Name the costs of the shared header and footer | Keep, smaller | One sentence: the page carries them unchanged, including the header's call to action and the footer's link to this page. |
| D N9 | Say the PDF's look changes | Keep | One sentence: removing the section leaves white space at the foot, and it is not filled. |
| S N1 | The canonical is a drafter decision yet a Goal | Keep | Move it into Open Questions as one line. |
| S N2, N3 | Journey for the question box; the English note in CUJ 1 | Keep, smaller | Widen CUJ 1 to "a résumé link (fold, footer or question box)" and add the note clause. |

Apply as written: C1's rewording of the goal and CUJ 2; C11; Comp 7, 9, 10, 11, 13; S N4; S N8 and
N9 (both delete text).

## 3. Conflicts between recommendations

1.  C3, C7, D N2 and C8 ask the first half to gain what the detailed half already holds, which
    creates the second copies stage 5 recorded as drifting.
2.  C2's "move items 14 and 16 into group C" enlarges the lift the owner accepted. Scoping the check
    does not.
3.  C1's script hash adds occasions that need Python, which C3 complains about, and recreates the
    "unrelated change is blocked" cost the owner rejected.
4.  C3's "updated" date either makes the page and PDF differ by design or adds a new fact to the CV.
5.  C7's "assert Argus is gone" against stage 5's removal of a similar test.
6.  C5's mitigation pairs would reopen the owner's two accepted costs.
7.  D N3's anchors add permanent addresses, which the document treats as a risk.
8.  C10's "one term each": "résumé" (buttons) and "CV" (page) is a real distinction in the code, as
    is "test" and "deployment check". Merge only "forward/redirect", "the data file/the JSON/the one
    place" and "the PDF tool/reportlab".

## 4. New findings

*   **F1, Major.** Several stage 7 "missing" items are present in lines 407-645 (the README note, the
    360 px check, the title string, the untracked link, the kept PDF left untouched). State each
    once, with a pointer where the first half needs one.
*   **F2, Major.** Applied in full, the stage 7 additions are out of proportion to a one-page CV
    edited a few times a year. Only four assertions are worth their cost: ASCII, all strings on the
    page, the English note, `twitter.title`. All fit inside existing cases 1, 4 and 5.
*   **F3, Nit.** Item 10 retypes what `homeMetadata` already returns. Start from
    `homeMetadata(locale)` and override title, description, `alternates`, and the title, description
    and url inside `openGraph` and `twitter`.
*   **F4, Nit.** If invariant mode's fixed date is visible and unwanted, delete `invariant=1`.
    Nothing depends on byte-stable output.
*   **F5, Nit.** Put the ASCII rule in the test only. It is stricter than the font needs; widen it
    the first time a needed character is refused.

## 5. Not verified by the reviewer

Git state; reportlab behaviour; the three PDFs' contents; the host's redirect handling;
search-engine behaviour; the Arabic and Hebrew wording.

## 6. Checked by the author after this stage, by running (2026-12-06)

In a scratch folder with reportlab 5.0.1:

*   `invariant=1` makes two builds byte-identical and sets the PDF's creation date to 2000-01-01.
    Without it the date is the real build time. The committed PDF today carries its real date
    (2026-09-16). F4 therefore applies: the plan drops `invariant=1`.
*   A paragraph holding an arrow, an Arabic letter, a bullet, "é" and an en dash builds with no
    error. The silent-wrong-glyph risk in C1 is real for at least some of these, so the ASCII
    assertion stays.
*   `scripts/generate_resume.py` holds no non-ASCII character today, so the current text passes.
