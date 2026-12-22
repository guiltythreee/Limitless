# MT200 Practice Papers Handoff

**Last updated:** 2026-12-14 15:31 UTC  
**Repository:** `guiltythreee/Limitless`  
**Current main:** `87e45caf08dec7d9f370c3dfe724d4f65308c8ff`  
**Source implementation:** [PR #381](https://github.com/guiltythreee/Limitless/pull/381), merged as `853b3842bdf4505ceb13489fab6ffbe0b6da3f89`  
**Protected-main publisher:** [PR #395](https://github.com/guiltythreee/Limitless/pull/395), merged as `e07016f2df9af35c676f3eeb32b1dd56756003a4`  
**Generated production export:** [PR #396](https://github.com/guiltythreee/Limitless/pull/396), merged as `87e45caf08dec7d9f370c3dfe724d4f65308c8ff`  
**Cloudflare deployment:** [Run #49322177298](https://github.com/guiltythreee/Limitless/actions/runs/49322177298), completed successfully on main `87e45caf`  
**Export source marker:** `e07016f2df9af35c676f3eeb32b1dd56756003a4`

## Learner flow

1. Open Metallurgy → **MT200 · Testing of Materials**.
2. Choose one of the four practice-paper cards. Each card opens `/metallurgy/mt200/practice/?paper=I|II|III|IV` with that paper selected.
3. Read the current question in the in-course document reader, write working in the answer area, and move between questions.
4. Reveal the matching model solution or expand the complete companion marking scheme. Both stay inside the MT200 workspace.

## Document-reading standard reused

MT200 uses the existing Metallurgy document presentation rather than a bespoke Markdown renderer:

- `metallurgy-source/app/courses/LessonView.tsx` establishes the canonical `.prose` reading column.
- `metallurgy-source/app/lib/md.ts` is the existing Markdown-to-HTML renderer.
- `metallurgy-source/app/lib/tex.tsx` supplies the existing KaTeX renderer.
- `metallurgy-source/app/globals.css` owns lesson typography, readable text width, spacing, headings, equations, tables and callouts.

The MT200 `MarkdownMath` component is a compatibility wrapper around that shared pipeline. The renderer supports question identifiers, parenthesised subparts/options and local course figures without allowing arbitrary external image URLs.

No external renderer dependency was added. The existing local implementation already covered the core document requirements.

## Source data and preservation

- Course entry: `metallurgy-source/app/mt200/page.tsx`
- Practice workspace: `metallurgy-source/app/mt200/practice/page.tsx`
- Shared renderer: `metallurgy-source/app/lib/md.ts` + `metallurgy-source/app/lib/tex.tsx`
- MT200 renderer wrapper: `metallurgy-source/app/mt200/practice/MarkdownMath.tsx`
- Paper registry/parser/solution matcher: `metallurgy-source/app/lib/mt200-papers.ts`
- Source papers: `metallurgy-source/public/data/mt200/papers/`
- Companion marking schemes: `metallurgy-source/public/data/mt200/solutions/`

All four question papers and all four companion solution files remain the source of truth and were not rewritten. Existing answer-draft key `mm-mt200-practice-v1`, course-progress records, marking history, bookmarks and utilities are preserved.

## Validation and release

- PR #381 exact-head checks passed: Metallurgy regression, shared study engine and site navigation. The source checks covered all 87 parsed questions, question/solution matching, in-course routing, document rendering, existing course regressions and static build.
- The earlier main-branch run [#49320530760](https://github.com/guiltythreee/Limitless/actions/runs/49320530760) failed only because its old workflow attempted to push generated assets directly to protected `main`. No application test failed.
- PR #395 replaced that direct-push logic with a generated branch and pull request, adapting the existing Linear Algebra publication pattern.
- Source build [#49321563674](https://github.com/guiltythreee/Limitless/actions/runs/49321563674) passed all Metallurgy source, course, MT200 paper/solution, shared-progress and static-export checks.
- PR #396 published only generated `metallurgy/**` assets and `metallurgy/.source-commit`; its exact-head Cloudflare, content-engine and Agent PR evidence checks passed.
- Cloudflare deployment [#49322177298](https://github.com/guiltythreee/Limitless/actions/runs/49322177298) passed every deployment step on main `87e45caf`, including Worker/static-asset deployment, route/static checks for Bookkeys, iframe browser verification and search-index publication.

The export branch's `.source-commit` marker points to the source snapshot used to generate the static site. The new MT200 landing and practice HTML files are present in the merged `metallurgy/` export. Direct visual inspection of the two Metallurgy routes was not available from this session; no pixel-level UI sign-off is claimed.

## Next action

Open `/metallurgy/mt200/` and `/metallurgy/mt200/practice/?paper=I` in a connected browser or user session to visually confirm the deployed learner flow. Do not clear browser storage or change any existing data if a user reports a display issue; capture the exact console/network error first.
