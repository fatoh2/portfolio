# Stage 6: Comprehension test

**Target:** `design/cv/DESIGN-2026-12.md` (FeatureRange 1-406, DetailedRange 407-645)
**Reviewer:** `egm-comprehension`, completed. It read the whole target and the two documents it
links. Nothing was run. No Blockers: every section could be paraphrased. 3 Major, 9 Nit (numbered
4 to 13 by the reviewer, kept here).

## What this proposes

**FeatureRange (1-406).** The site fhaj.dev gets a CV page at `/cv`, `/ar/cv` and `/he/cv`. The CV
text is English on all three, shown as plain server-rendered text inside a left-to-right English
block; only the surrounding header, footer, download label and a "this CV is in English" note follow
the visitor's language. The CV wording moves out of the Python script into one file,
`src/content/cv.json`, which the page imports and the script reads to rebuild the one PDF with
`npm run cv:build`. The PDF carries a hash of the JSON, and a unit test plus the deployment check
fail with "run npm run cv:build" when the two differ. The script also refuses to produce a PDF that
is not one page. The `_One_Page` and `_Full` PDFs are deleted and their addresses permanently
redirect to the kept PDF. The Argus project section leaves the CV with nothing invented in its place.
The three résumé links on the homepage point at the page instead of the PDF. Search engines are told
`/cv` is the only address to index. The reasons given: a 7.5 pt PDF is poor on a phone, the CV is not
kept current because an edit means digging through layout code, and the CV still shows work the site
removed.

**DetailedRange (407-645).** Twenty-two file entries in four groups plus records. A: two redirects in
`next.config.ts` and the two PDF deletions. B: create `cv.json` by dumping the script's values, strip
the script to layout only, add escaping, the stamp, invariant output and the one-page gate, rebuild
the PDF, add the npm script. C: dictionary strings, the `CvPage` server component, the route with its
own metadata, `cv-` prefixed CSS, one sitemap entry, a six-case test. D: the `resume` entry's
address, localising it in the fold, footer and question-box answers, rewording the answer, extending
the deployment check. Records and verification: README and TASKS.md notes, then the PDF build, tests,
lint, build, a browser pass at 360 px, and the deployment check run locally. Redirect handling by the
host and search-engine behaviour are reported as unverified.

## How the existing system works, per this document

A 490-line Python script (`scripts/generate_resume.py`, using reportlab) holds the CV text mixed with
drawing code and writes three PDFs into `public/`: the kept one, an identical-size `_One_Page` twin,
and a two-page `_Full` version with different wording. The PDFs are built on the owner's machine and
committed; `scripts/` and `design/` are not deployed. The site is a Next.js app where every page sits
under a `[locale]` segment, with English served at unprefixed addresses through a rewrite. The
`[locale]` layout gives every child page the homepage's metadata unless the page overrides it. One
`kind: "resume"` entry in `src/content/portfolio.ts` holds the résumé address, read by the homepage's
first screen, the shared footer and the question-box answer. The owner runs `npm test` and
`scripts/verify-brand-deployment.mjs` by hand; the build checks nothing about the CV. Analytics
events exist in code but may never have been recorded.

The reviewer had to assemble parts of this second paraphrase from the predecessor brief and the code
rather than from the document. Those gaps are the findings below.

## Findings

### Major

**1. The branch and homepage situation is never explained, and the document contradicts itself about
it.** Lines 56, 68, 121-126, 178-179, 230, 275, 367-373, 409, 550. `homepage-sheet` first appears
inside a quoted owner answer with no statement of what it is: a branch holding an unmerged homepage
rebuild that is on hold, while `main` is what is live. Line 68 says the button changes "apply to any
of" the homepages; lines 275 and 550 say group D is "the only group tied to this homepage". Line 56
says the page does not depend on which homepage is chosen, but the page renders the shared header and
footer. Recommendation: two or three sentences before line 121 saying what `homepage-sheet` and
`main` are; fix line 68; say whether the shared header and footer count as homepage files.

**2. Who decided and who reviewed is not identifiable.** Lines 3, 26-28, 201, 298, 305-306, 314, 349,
364, 386, 506-507, 645. The author line names the owner, yet the text speaks of "the owner" and "the
drafter". "Six reviewers" is cited ten times and never identified; a reader would take them for six
people. "The experts" and "EGM" are undefined. Recommendation: one short paragraph near the top
saying the drafter is an assistant working for the owner, the six reviewers are automated review
passes that only read files, and the experts are the three role-played readers. Where a rejection
reason is only the vote count, add the actual reason.

**3. The order of work and the detailed plan disagree on when the script stops writing the two
deleted PDFs.** Lines 225-227 and 270 against 416-436 and 451-459. The Technical Plan puts "the
script no longer writing those files" in group A. The detailed group A holds only the redirects and
the deletions; the only script entry is item 5, in group B. Following the detailed plan lands A with
the script still able to recreate both files. Recommendation: add a script entry to detailed group A,
or merge A and B.

### Nit

4.  **The current event behaviour is not stated.** Lines 238-241, 382-387, 402-403. Say that today
    both buttons fire `resume_download`; they change to `resume_open`, and `resume_download` is
    reused for the new Download link.
5.  **The goal on line 50 is stronger than what the plan delivers.** "Cannot disagree without
    something failing" holds only when the owner runs the tests or the deployment check by hand. The
    host is never named. Reword along "one edit plus one command, with a check that names the command
    when it was skipped", and name the host and how a change goes live.
6.  **Terms used before they are defined.** "The fold", "the question box", "the existing rewrite",
    "`profile`". One clause each at first use.
7.  **Record entry 22 names a different file from this document.** Name this file and say what
    happens to the other copy.
8.  **Tooling not defined or linked.** "The scratch folder", "UpNote", "the `impeccable` detector",
    "the web interface guidelines".
9.  **A phrase that could not be paraphrased.** Lines 471-472, "stale-proofed wrongly".
10. **Two descriptions of the one-page failure differ.** "Deletes nothing" against "removes the
    temporary file".
11. **A reason that requires counting clauses.** Lines 590-591, "without the third change". Name the
    change.
12. **An open question is stated as fact elsewhere.** Lines 79-80 against 386-387. Qualify with "as
    of 2026-11-15, per `TASKS.md`".
13. **Unclear claim about the twin PDFs.** Lines 35-36, "byte-for-byte the same size". Say "the same
    size and the same one-page CV".

## What the reviewer could not verify

Anything requiring execution; what `main` contains; the three PDFs' contents; whether
`design_draft.md` matches the target throughout; the Next.js, reportlab, host and search-engine
claims, taken as written; the Arabic and Hebrew wording.

Confirmed against code: the three résumé readers and their current event names, the line 174 answer
sentence, the script's constants and output paths, the proxy matcher skipping dotted paths,
`profile.email`, and that section 14 of the research defines the roles strip and runbook.
