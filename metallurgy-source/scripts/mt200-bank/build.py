#!/usr/bin/env python3
"""Build the MT200 MCQ bank: place keys, run checks, write Markdown and manifest.
Run from this folder: python3 build.py"""
import importlib, json, random, re, sys
from collections import Counter
from pathlib import Path
import common

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
OUT = ROOT / "public/data/mt200/mcq/question-bank.md"
MANIFEST = HERE / "manifest.json"
MODULES = {1: "Introduction to Materials", 2: "Tension and Compression Testing",
           3: "Hardness Testing", 4: "Torsion, Impact, Fatigue and Creep Testing",
           5: "Practical Exposure"}
# L1..L5 per module; totals 30/50/60/40/20 (LQAS-1.0 section 4)
PLAN = {1: [5, 8, 9, 5, 3], 2: [9, 15, 18, 12, 6], 3: [7, 11, 14, 9, 4],
        4: [7, 14, 17, 12, 5], 5: [2, 2, 2, 2, 2]}
LABELS = "abcd"

def ok(seq):
    n = len(seq)
    if any(len(set(seq[i:i+4])) == 1 for i in range(n - 3)): return False
    for i in range(n - 7):
        w = seq[i:i+8]
        if len(set(w)) < 4 or max(Counter(w).values()) > 4: return False
    g = [tuple(seq[i:i+4]) for i in range(n - 3)]
    return len(g) == len(set(g))

def positions(n, seed):
    rng = random.Random(seed)
    base = [LABELS[i % 4] for i in range(n)]
    for _ in range(100000):
        rng.shuffle(base)
        if ok(base): return list(base)
    # fall back: grow one label at a time, restarting on dead ends
    for _ in range(20000):
        seq, c = [], Counter()
        while len(seq) < n:
            cand = [x for x in LABELS if c[x] < n // 4 + 1 and ok(seq + [x])]
            if not cand: break
            x = min(cand, key=lambda y: c[y] + rng.random() * 3)
            seq.append(x); c[x] += 1
        if len(seq) == n and max(c.values()) - min(c.values()) <= 2: return seq
    raise SystemExit("no balanced answer sequence")

def main():
    present = [m for m in MODULES if (HERE / f"m{m}.py").exists()]
    for m in present:
        common.MODULE = m
        importlib.import_module(f"m{m}")
    errors, warnings, stems = [], [], set()
    out = ["# MT200 Testing of Materials — MCQ bank", "",
           "Math is written in LaTeX between $ signs. Levels L1 (fundamental) to L5 (challenging).", ""]
    records, keys = [], Counter()
    for m in present:
        qs = [x for x in common.QS if x["module"] == m]
        qs.sort(key=lambda x: (x["sub"], x["level"]))
        got = [sum(x["level"] == l for x in qs) for l in range(1, 6)]
        if got != PLAN[m]: errors.append(f"m{m} level counts {got} != plan {PLAN[m]}")
        seq = positions(len(qs), 200 + m)
        out += ["", "---", "", f"# Module {m}. {MODULES[m]}", "", f"## Questions ({len(qs)})", ""]
        for i, (x, ans) in enumerate(zip(qs, seq), 1):
            qid = f"mt200-m{m}-{i:02d}"
            texts = [x["key"]] + [w[0] for w in x["wrong"]]
            norm = re.sub(r"\W+", " ", x["stem"].lower()).strip()
            if norm in stems: errors.append(f"{qid} duplicate stem")
            stems.add(norm)
            if len(set(texts)) != 4: errors.append(f"{qid} duplicate options")
            if len(x["why"].split()) < 15: errors.append(f"{qid} thin explanation")
            for t, why, tag in x["wrong"]:
                if len(why.split()) < 6: errors.append(f"{qid} thin distractor note: {why}")
                if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", tag): errors.append(f"{qid} bad tag {tag}")
            for s in texts + [x["stem"], x["why"]] + [w[1] for w in x["wrong"]]:
                if s.count("$") % 2: errors.append(f"{qid} unbalanced $: {s[:60]}")
            L = [len(t) for t in texts]
            if min(L) > 15 and L[0] > max(L[1:]) and L[0] >= 1.15 * sum(L[1:]) / 3:
                warnings.append(f"{qid} key is longest {L}")
            wrong = list(x["wrong"])
            random.Random(qid).shuffle(wrong)
            it = iter(wrong)
            opts = {l: (x["key"], None, None) if l == ans else next(it) for l in LABELS}
            out += [f"### Q{i} ({qid}) · L{x['level']} · {x['kind']}", "", x["stem"], ""]
            out += [f"- ({l}) {opts[l][0]}" + ("  ← **correct**" if l == ans else "") for l in LABELS]
            out += ["", f"**Why:** {x['why']}", ""]
            out += [f"- *({l}) wrong:* {opts[l][1]}" for l in LABELS if l != ans]
            out += ["", f"*Source:* Module {m} · {x['sub']} · {x['src']}", ""]
            keys[ans] += 1
            records.append({"id": qid, "module": m, "topic": x["sub"], "source": x["src"],
                            "level": x["level"], "type": x["kind"], "answer": ans,
                            "misconceptions": {l: opts[l][2] for l in LABELS if l != ans}})
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(out) + "\n")
    MANIFEST.write_text(json.dumps({"standard": "LQAS-1.0", "batch": "mt200-mcq-1",
        "status": "author-checked; independent review recorded in REVIEW.md",
        "questions": records}, indent=1) + "\n")
    print("questions", len(records), "keys", dict(sorted(keys.items())),
          "levels", [sum(r["level"] == l for r in records) for l in range(1, 6)])
    for w in warnings: print("WARN", w)
    for e in errors: print("ERROR", e)
    sys.exit(1 if errors else 0)

if __name__ == "__main__":
    main()
