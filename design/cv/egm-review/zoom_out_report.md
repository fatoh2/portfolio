# Stage 5: Zoom Out review

**Target:** `design/cv/DESIGN-2026-12.md` (full file, lines 1-645)
**Reviewer:** `egm-zoom-out`, completed. Nothing was run; every finding comes from reading files.
**Verdict:** no Blockers, 2 Major, 7 Nits. The reviewer would not cut any part of the design.

## Major

### M1. Group C is not independent of group D or of the homepage, though the document says it is

*   **Affected scope:** Goals line 56; lines 123-126; "The page" lines 177-179; Checks lines 257-260;
    Order of work lines 273-275; item 9; item 13 case 4; item 16.
*   **Discrepancy:** `CvPage` (group C) renders `SiteFooter`. `src/components/site-footer.tsx` lines
    16-24 print the résumé link from `profile.contactLinks`, which points at the PDF until item 14
    (group D) changes it. Test case 4 demands exactly one link ending in the kept PDF's name; at the
    end of group C the page has two (the download link and the footer link), so the case fails until
    items 14 and 16 land. The document files `site-footer.tsx` under group D, "the only group tied to
    this homepage", yet group C imports it. After D, the footer on `/cv` also carries a résumé link
    to the page itself, which the document does not mention.
*   **Recommendation:** scope case 4's link count to the `main` element, or say that C's tests go
    green only with items 14 and 16. Reword line 56 and line 275 to say the page depends on the
    shared header and footer. Add one sentence accepting or dropping the footer's self-link.
*   **Unverified by the reviewer:** that `site-footer.tsx` is absent on `main`.

### M2. The metadata fix patches one page, and by the document's own rule it leaves a field out

*   **Affected scope:** "Being indexed as itself" lines 192-199; item 10; item 13 case 5.
*   **Discrepancy:** the layout returns `homeMetadata` for every child. The design overrides per page
    and states the rule "anything left out is the homepage's". Item 10 lists title, description,
    `alternates` and Open Graph, but not `twitter`. `src/lib/seo.ts` lines 40-45 set
    `twitter.title`, `twitter.description` and the image, so `/cv` would publish the homepage's title
    and description in its Twitter card tags. Case 5 checks only the canonical and `languages`.
*   **Recommendation:** add `twitter` to item 10. Assert it in case 5 or in the deployment check's CV
    block, which reads the merged HTML. Add one line under "Risks that stay": the layout still hands
    homepage metadata to every new child page; moving it to the homepage route is the root fix,
    deliberately not done here.
*   **Unverified by the reviewer:** the rendered tags.

## Nits

1.  **Item 8.** `src/content/ui.ts` has no comments; the draft notice is in `src/content/home.ts`
    line 4. Say "add a comment", or point at `home.ts`.
2.  **Test case 2.** A permanent test that two deleted files stay absent guards nothing once item 5
    removes the code that wrote them. The 308 check in the deployment script is the one that proves
    the old addresses work. Drop it, or keep it knowingly.
3.  **Verification plan.** "A scratch copy of the JSON" implies an input-path option the script does
    not have and should not gain. The temporary-path build already makes it safe to edit the real
    file, run, and revert.
4.  **Duplication.** The Technical Plan and the Detailed Implementation Plan restate each other and
    have drifted: lines 213-214 say the script "deletes nothing", lines 467-469 say it removes the
    temporary file. The commit rule, the rollback and the checks each appear twice. Alternatives G,
    I, K and L restate owner decisions.
5.  **Cost.** "Adds none per visit" is not exact: a visitor who opens the page and then downloads
    fires two events where one fired before.
6.  **Item 22.** `design_draft.md` and `DESIGN-2026-12.md` are the same text in two files. Decide
    which is the record.
7.  **`src/content/cv.test.ts`.** A `.ts` file cannot hold JSX: name it `.tsx`, or call the component
    as a function as `home-sheet-page.test.tsx` line 55 does. `src/lib/brand-assets.test.ts` is the
    existing precedent for "a generated asset matches its source".

## Categories with no findings

Context insufficiency, YAGNI beyond Nit 2, reinventing the wheel, premature optimisation,
architectural dead-ends beyond the two the document already accepts, and project alignment. The reuse
the document claims was checked and holds: `TrackedAnchor`, `localizedPath`, `isLocale`, `siteUrl`,
`SiteHeader` with `currentPath`, the `now.json` import precedent, `createHash` in the deployment
check, the five CSS tokens. The résumé entry has exactly three readers on this branch.

## Not verified by the reviewer

Git state; reportlab behaviour (subject field, `invariant`, page count); the host's handling of a
redirect over a former file; search-engine behaviour; whether a page module imports cleanly under
vitest for case 5.
