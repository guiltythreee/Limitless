# How to Study This Repo

This repo is a Markdown book — 43 chapters, ~500 worked exercises, and a 70-term
anchored glossary, read directly on GitHub. There's no PDF, no website, and
nothing to install. The content rewards a deliberate reading method, which is
what this doc is.

## The Two-Speed Reading Model

Most chapters are layered:

- **Fast Path** — 5–10 bullets that give you minimum viable mastery. Use it
  when you're time-boxed (interview, refresh, or you already know the topic).
- **Deep Dive** — full intuition, derivations, and production caveats. Use it
  when you want durable understanding or you're building a system.

Practical workflow:

1. Read the **Fast Path** first, even if you think you know the chapter.
2. Skim headings to build a mental map.
3. Read the **Deep Dive** sections you actually need.
4. Do 2–5 **Exercises** without looking. Don't peek.
5. Use the **Solutions** for self-check after you've made an attempt.

Why "even if you think you know it": the Fast Path is engineered as a
load-bearing first pass. It surfaces the assumptions and notation the rest of
the chapter relies on. Skipping it costs more time than it saves.

## The chapter header tells you a lot

Every chapter opens with a small dashboard. Read it before deciding how deep
to go:

- **Reading time** — rough hours for a deliberate pass.
- **Difficulty** — four axes (Conceptual, Mathematical, Implementation,
  Production), star-rated. A chapter can be conceptually hard but
  implementation-easy (Ch 14 Girsanov), or the reverse (Ch 17 numerics).
- **Career relevance** — per role (Researcher, Trader, Developer, Risk).
  Tells you whether to read carefully or just be aware.
- **Prerequisites** — chapters this one assumes. Don't skip them; the math
  compounds.
- **"After this chapter, you can claim on your CV…"** — the concrete
  capability you'll have when done. Useful for interview prep and resume
  framing.

## What else you'll see in a chapter

A few recurring features show up across chapters. Knowing what each is for
saves rereading:

- **Quick Reference Card** (most chapters) — a one-page summary near the
  chapter's end with the 5 must-know facts, 3 common pitfalls, and a few
  interview questions. Useful as a pre-interview refresh or as a printable
  cheat sheet after you've read the chapter for real.
- **Sanity Check callouts** (most chapters) — short 5-7 item lists right
  after key formulas (units, limits, monotonicity). Use them to catch
  algebra mistakes before they propagate.
- **Interview Spotlight callouts** (in interview-heavy chapters like Ch 11
  BS, Ch 14 Girsanov, Ch 21 Heston) — a 60-second answer, a whiteboard
  sketch, follow-ups. These are the "if an interviewer opens with this,
  here's how to answer" form of the chapter's core idea.
- **Dev Corner callouts** (in implementation-heavy chapters) — short notes
  on common bugs, testing strategy, and the production pattern people
  actually ship.
- **"Section Roadmap"** at the top of long sections — a 30-second map of
  what the section will cover and why. Read it; it tells you where to slow
  down and where to skim.

## Exercises and Solutions (use them as the exam)

Treat exercises as the chapter's exam. Read first, then close the chapter,
then attempt them. Solutions are for *after* attempts.

- Do 2–5 right after reading the chapter, then 2–5 more the next day. Spaced
  repetition matters more than first-pass volume.
- When reading a solution, ask: "Could I reproduce this from a blank page?"
  If not, you haven't learned it yet.
- Some chapters split solutions across multiple files (Ch 14 has seven parts,
  `ch14_solutions_a..g`; Ch 3 has four). The split is by topic, not difficulty
  — read the part that matches the exercise you're working, not all parts at
  once.

If you get stuck:

- Re-read only the section that contains the missing idea.
- Write a 3–5 bullet error log: what you missed, why you missed it, how to
  avoid it.
- Re-try the exercise in 24–72 hours.

### Reading a solution well (the solutions are the second book)

The 502 worked solutions in `../solutions/` are written to *teach*, not just
to check. Each chapter's solution file follows a deliberate five-part order:
(1) **Warm-up** to recover fluency, (2) **Conceptual** to test the chapter's
intuitions, (3) **Mathematical** for derivations and proofs, (4) **Financial
applications** with concrete numerical examples, (5) **Advanced** for the
challenge-level work, and (6) **Computational** with runnable Python and
expected outputs. (See [`../solutions/README.md`](../solutions/README.md).)
Because of this layering, treating the solution like a worked example —
read step, ask "why this step before any other?", continue — is more
valuable than skimming for the final answer.

When a solution diverges from yours, the productive question is *why* the
two approaches differ, not which one is "right." Often both work; the
solution's path is the one that generalizes to the next chapter.

## The Glossary is a study aid, not just a reference

[`../chapters/GLOSSARY.md`](../chapters/GLOSSARY.md) is anchored core terms
with a reverse index. Three ways to use it:

1. Look up a term you've forgotten the precise definition of.
2. Use the reverse index to discover where a concept is *applied*, not just
   defined — this is where production-flavoured intuition lives. (For
   example: looking up *Girsanov* in the reverse index sends you to Ch 14
   for the theorem, Ch 15 for FTAP, Ch 21 for Heston pricing, and Ch 23
   for calibration — four very different uses of the same machinery.)
3. Treat each entry as a flashcard: cover the definition, recite from memory,
   check.

## A default weekly routine

If you're studying consistently (not cramming):

- **Day 1**: Fast Path + first half of Deep Dive.
- **Day 2**: Finish Deep Dive + 2–3 exercises.
- **Day 3**: 3–5 more exercises + solutions + summarize the chapter in your
  own words (60 seconds, out loud or written).
- **Day 4**: Quick review + one mixed set drawn from earlier chapters.

For a calendar covering all 43 chapters, see [PACING_GUIDE.md](PACING_GUIDE.md).

## When to jump ahead

It's OK to skip when your goal is specific:

- **Interview prep.** Start at
  [`../chapters/ch33_interview_index.md`](../chapters/ch33_interview_index.md).
  Ch 33 is the landing page that routes to ch34–ch43 (subject-focused
  interview chapters: foundations I/II, Black–Scholes & Greeks, vol surface
  & models, numerics I/II, calibration & production, American & exotics,
  risk/jumps/XVA, rates & cross-asset). Each entry in `ch34–ch43` is an
  intuition-first study note — definition, picture or table, worked
  example, pitfalls, memory hook, follow-ups, deep-dive link — so plan to
  read entries, not just skim them. Pick from the Top 30 or master index,
  follow each cross-link into ch34–ch43, and drill into the underlying
  ch01–ch32 chapter when you need depth.
- **Building a pricer or calibration system.** Skim proofs in early chapters
  and go deeper in Ch 17–28. See the Quant Developer Track in
  [LEARNING_PATHS.md](LEARNING_PATHS.md).

## Common pitfalls (book-specific)

- **Skipping the Fast Path because "I know this."** The Fast Path is the
  chapter's contract — it tells you what you'll be expected to derive. Don't
  skip it.
- **Starting Ch 14 (Girsanov) without Ch 6 (martingales) cold.** The
  Radon–Nikodym argument leans on martingale machinery you can't bluff. If
  Ch 6 feels shaky, go back.
- **Skimming Ch 4 (conditional expectation).** Ch 14–16 will not survive
  that. Conditional expectation is the most under-respected chapter in the
  book.
- **Memorizing formulas without explaining.** The interview chapters are
  written as intuition-first study notes — definition, picture, worked
  example, pitfalls, follow-ups — because that arc is what survives the
  interview follow-up question. If you cannot reproduce it in your own
  words, you have not learned the topic. Write the explanation first,
  memorize the formula second.
- **Reading proofs first.** The Fast Path comes first by design. Return to
  proofs after you can solve applied exercises — they land harder when you
  already know what they're proving.

## Studying with AI

If you'll have Claude or ChatGPT open while reading, see
[STUDYING_WITH_AI.md](STUDYING_WITH_AI.md). The short version: use AI to
quiz you, not to answer for you.

## Repo navigation

- Curriculum: [`../chapters/CHAPTER_OUTLINE.md`](../chapters/CHAPTER_OUTLINE.md)
  — full chapter list with prerequisites and dependencies.
- Glossary: [`../chapters/GLOSSARY.md`](../chapters/GLOSSARY.md).
- Interview hub: [`../chapters/ch33_interview_index.md`](../chapters/ch33_interview_index.md).
- Each chapter has a navigation header linking neighbours and its solutions.
- Solutions live under `../solutions/` and link back to their chapter.

## Code in the book

The book is Markdown-first: exercises live inside chapter prose with worked
solutions under `../solutions/`. When code is needed, it's embedded directly
so you can study end-to-end without hunting for separate scripts. The repo is
not a code project to clone and run. If you want to build a small pricing
system alongside the reading, see the Quant Developer Track in
[LEARNING_PATHS.md](LEARNING_PATHS.md).

Last reviewed: April 30, 2026.
