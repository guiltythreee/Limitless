# MT200 Practice Papers Handoff

**Last updated:** 2026-12-14  
**Main baseline before final reconciliation:** `8e3f19c52f4d60bdf396e19f15ebdc05f40ee55f`  
**Active change:** [PR #381](https://github.com/guiltythreee/Limitless/pull/381), branch `fix/mt200-in-page-practice-entry-20261214`

## Learner flow

1. Open Metallurgy → **MT200 · Testing of Materials**.
2. Choose one of the four practice-paper cards. Each card opens `/metallurgy/mt200/practice/?paper=I|II|III|IV` with that paper selected.
3. Read the current question in the in-page document reader, write working in the answer area, and move between questions.
4. Reveal the matching model solution or expand the complete companion marking scheme. Both stay inside the MT200 workspace.

## Document-reading standard reused

MT200 now uses Limitless's existing Metallurgy document presentation rather than a bespoke Markdown renderer:

- `metallurgy-source/app/courses/LessonView.tsx` establishes the canonical `.prose` reading column used by course lessons.
- `metallurgy-source/app/lib/md.ts` is the existing Markdown-to-HTML renderer.
- `metallurgy-source/app/lib/tex.tsx` supplies the existing KaTeX renderer.
- `metallurgy-source/app/globals.css` owns the lesson typography, readable text width, spacing, headings, equations, tables and callout styles.

The MT200 `MarkdownMath` component is now a compatibility wrapper around that shared pipeline. It renders the same `.prose` document layout for both question text and model solutions.

The shared renderer was extended only for constructs already used by the MT200 sources:
- Question identifiers such as `A1.` render as structured question headings.
- Parenthesised subparts/options such as `(a)`, `(A)` and `(1)` render as labelled ordered lists instead of being flattened into body paragraphs.
- Local course figures such as Paper IV's five stress–strain plots render in the document with captions. The renderer prefixes the configured base path for the deployed `/metallurgy` route and does not emit arbitrary external image URLs.

No external renderer dependency was added. The existing local implementation already covered the core document requirements, so adding another Markdown package would have duplicated functionality.

## Source data and preservation

- Course entry: `metallurgy-source/app/mt200/page.tsx`
- Practice workspace: `metallurgy-source/app/mt200/practice/page.tsx`
- Shared renderer: `metallurgy-source/app/lib/md.ts` + `metallurgy-source/app/lib/tex.tsx`
- MT200 renderer wrapper: `metallurgy-source/app/mt200/practice/MarkdownMath.tsx`
- Paper registry/parser/solution matcher: `metallurgy-source/app/lib/mt200-papers.ts`
- Source papers: `metallurgy-source/public/data/mt200/papers/`
- Companion marking schemes: `metallurgy-source/public/data/mt200/solutions/`

All four question papers and all four companion solution files remain the source of truth and were not rewritten. The existing answer-draft key `mm-mt200-practice-v1`, course-progress records, marking history, bookmarks and utilities are preserved.

## Validation

- Paper-coverage test: 87 parsed questions across Papers I–IV, unique IDs, and a matching model-solution heading for every question.
- Lesson-content test: now includes renderer assertions for question headings, parenthesised subparts, numbered options, local figure base-path handling, common Markdown formatting and rejection of external images.
- MT200 landing test: guards course routing, in-course paper selection, shared renderer use, `.prose` layout and document figure/question styles.
- Metallurgy CI also runs manifest validation, MT201/MT202/MT203/WO200 regressions and the production static-export build.
- Cloudflare deployment and direct route verification remain pending until this PR is merged.

## Next action

Complete exact-head CI for PR #381, reconcile any unrelated site-navigation baseline failure, then merge only after Metallurgy regression and production static export pass. Verify `/metallurgy/mt200/` and `/metallurgy/mt200/practice/` on Cloudflare after deployment.
