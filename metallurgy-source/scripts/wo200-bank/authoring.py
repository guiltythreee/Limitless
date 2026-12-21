"""WO200 question authoring helpers (LQAS-1.0).

Authors write questions with the correct option separate from the three
distractors. The generator then places the key at a position chosen by a seeded
search that obeys the repository's answer-sequence rules, and re-keys every
option-specific explanation so it stays attached to the right option.
"""
import json, random, itertools
from dataclasses import dataclass, field

LABELS = "abcd"

@dataclass
class Q:
    num: int                    # 1-based number inside the topic -> id t<k>-NN
    type: str                   # recall|concept|compare|apply|numerical|statement|graph|higher
    diff: int                   # 1..4 (basic..exam challenge)
    qs: int                     # LQAS level 1..5
    sub: str                    # subtopic id, e.g. "1.2"
    text: str
    correct: str = ""
    wrong: list = field(default_factory=list)   # 3 x (text, why_wrong, tag, kind)
    why: str = ""
    concept: str = ""
    tags: list = field(default_factory=list)
    statements: list = None     # [(n, text)]
    table: list = None          # rows of cells
    fixed: list = None          # fixed-order options [(text)...] (statement items)
    fixed_answer: str = ""
    fixed_wrong: dict = field(default_factory=dict)  # label -> (why_wrong, tag, kind)

def _ok_sequence(seq, fixed):
    n = len(seq)
    # no run longer than 3
    for i in range(n - 3):
        if seq[i] == seq[i+1] == seq[i+2] == seq[i+3]:
            return False
    # eight-question windows: all four positions, none more than four times
    if n >= 8:
        for i in range(n - 7):
            w = seq[i:i+8]
            if len(set(w)) < 4 or max(w.count(c) for c in LABELS) > 4:
                return False
    # no repeated four-answer sequence
    grams = [tuple(seq[i:i+4]) for i in range(n - 3)]
    return len(grams) == len(set(grams))

def choose_positions(n, fixed, seed):
    """fixed: {index: label}. Returns list of labels."""
    rng = random.Random(seed)
    for attempt in range(20000):
        seq = []
        counts = {c: 0 for c in LABELS}
        cap = n // 4 + 1
        ok = True
        for i in range(n):
            if i in fixed:
                c = fixed[i]
            else:
                choices = [c for c in LABELS if counts[c] < cap]
                # avoid a 4-run and favour the least-used labels
                choices.sort(key=lambda c: (counts[c], rng.random()))
                c = choices[0] if rng.random() < 0.55 else rng.choice(choices)
                if len(seq) >= 3 and seq[-1] == seq[-2] == seq[-3] == c:
                    alt = [x for x in choices if x != c]
                    if not alt: ok = False; break
                    c = rng.choice(alt)
            seq.append(c); counts[c] += 1
        if ok and _ok_sequence(seq, fixed):
            spread = max(counts.values()) - min(counts.values())
            if spread <= 2:
                return seq
    raise RuntimeError("no balanced answer sequence found")

def build_topic(topic_id, qs, seed):
    fixed = {i: q.fixed_answer for i, q in enumerate(qs) if q.fixed}
    seq = choose_positions(len(qs), fixed, seed)
    out = []
    for i, q in enumerate(qs):
        qid = f"{topic_id}-{q.num:02d}"
        rec = {"id": qid, "type": q.type, "diff": q.diff, "qsLevel": q.qs, "sub": q.sub, "text": q.text}
        if q.statements: rec["statements"] = [{"num": n, "text": t} for n, t in q.statements]
        if q.table: rec["tableRows"] = q.table
        mis = {}; dist = {}
        if q.fixed:
            assert len(q.fixed) == 4
            rec["options"] = [{"label": LABELS[k], "text": t} for k, t in enumerate(q.fixed)]
            rec["answer"] = q.fixed_answer
            for lab, (why, tag, kind) in q.fixed_wrong.items():
                dist[lab] = why; mis[lab] = {"tag": tag, "kind": kind}
            assert set(dist) == set(LABELS) - {q.fixed_answer}, qid
        else:
            assert len(q.wrong) == 3, qid
            pos = LABELS.index(seq[i])
            texts = [None] * 4
            texts[pos] = q.correct
            wi = iter(q.wrong)
            for k in range(4):
                if k == pos: continue
                t, why, tag, kind = next(wi)
                texts[k] = t
                dist[LABELS[k]] = why; mis[LABELS[k]] = {"tag": tag, "kind": kind}
            rec["options"] = [{"label": LABELS[k], "text": texts[k]} for k in range(4)]
            rec["answer"] = LABELS[pos]
        rec["why"] = q.why
        rec["distractors"] = dist
        if q.concept: rec["concept"] = q.concept
        if q.tags: rec["tags"] = q.tags
        rec["misconceptions"] = mis
        out.append(rec)
    return out

def to_ts(topic_id, module_id, title, subtitle, subs, records):
    def js(v, ind=0):
        return json.dumps(v, ensure_ascii=False)
    lines = []
    lines.append('import type { TopicSource } from "../types";')
    lines.append("")
    lines.append(f"/** WO200 — {title}. Generated by scripts/wo200-bank/build.py from the authoring files; edit those, not this file. */")
    lines.append(f"const T: TopicSource = {{")
    lines.append(f"  id: {js(topic_id)},")
    lines.append(f"  module: {js(module_id)},")
    lines.append(f"  title: {js(title)},")
    lines.append(f"  subtitle: {js(subtitle)},")
    lines.append("  subs: [")
    for sid, st in subs: lines.append(f"    {{ id: {js(sid)}, title: {js(st)} }},")
    lines.append("  ],")
    lines.append("  questions: [")
    for r in records:
        lines.append("    {")
        for k, v in r.items():
            lines.append(f"      {k}: {js(v)},")
        lines.append("    },")
    lines.append("  ],")
    lines.append("};")
    lines.append("")
    lines.append("export default T;")
    return "\n".join(lines) + "\n"

def fmt(x, nd=2):
    s = f"{x:,.{nd}f}".rstrip("0").rstrip(".") if nd else f"{x:,.0f}"
    return s.replace(",", "\\,") if False else s
