# MT200 Practice Papers Handoff

**Last updated:** 2026-12-14  
**Current base:** `main` at `2a38611ef805c532f99a1db1c44f82658d96cf00`  
**Active change:** [PR #381](https://github.com/guiltythreee/Limitless/pull/381), branch `fix/mt200-in-page-practice-entry-20261214`

## Learner flow

1. Open Metallurgy → **MT200 · Testing of Materials**.
2. Choose one of the four practice-paper cards. Each card opens `/metallurgy/mt200/practice/?paper=I|II|III|IV` with the selected paper active.
3. Read the current question in the in-page Markdown/KaTeX renderer, write working in the answer area, and move between questions.
4. Reveal that question's model solution, or expand the complete companion marking scheme. Both are rendered inside the MT200 workspace; no raw Markdown file needs to open in a separate tab.

## Existing implementation reused

- Course entry: `metallurgy-source/app/mt200/page.tsx`
- Practice workspace: `metallurgy-source/app/mt200/practice/page.tsx`
- Markdown and equation rendering: `metallurgy-source/app/mt200/practice/MarkdownMath.tsx`
- Paper registry, parser and solution matcher: `metallurgy-source/app/lib/mt200-papers.ts`
- Paper/solution source data: `metallurgy-source/public/data/mt200/papers/` and `metallurgy-source/public/data/mt200/solutions/`

The four papers and their four companion solutions remain the source of truth. The question-by-question workspace and the existing local answer-draft key `mm-mt200-practice-v1` are preserved. No content files, progress keys, saved answers, marking data, or course utilities are migrated or rewritten by PR #381.

## Validation

- Existing paper-coverage test verifies 87 parsed questions across Papers I–IV, unique IDs, and a matching model-solution heading for every question.
- The MT200 landing/routing test now also guards per-paper deep links, query selection, and in-page rendering of question, individual solution and full marking scheme.
- The Metallurgy workflow runs those tests and the production static-export build, including `/mt200/` and `/mt200/practice/`. Check exact-head results on PR #381 before merge.
- Production Cloudflare route verification remains pending until the PR is merged and deployed.

## Next action

Review the exact-head Metallurgy regression and static-export results on PR #381. After a successful merge, verify both `/metallurgy/mt200/` and `/metallurgy/mt200/practice/` on Cloudflare.
