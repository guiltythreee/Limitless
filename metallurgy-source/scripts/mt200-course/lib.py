"""Writes one MT200 lesson file in the shape app/platform/lesson-content.ts reads."""
import json
from pathlib import Path

OUT = Path(__file__).parent.parent.parent / "public/data/mt200/lessons"


def fig(name, alt):
    return f"\n\n![{alt}](/data/mt200/figures/{name}.svg)\n\n"


def lesson(topic, title, aim, sections, formulas, examples, memorise):
    OUT.mkdir(parents=True, exist_ok=True)
    data = {
        "title": title,
        "aim": aim,
        "sections": [{"heading": h, "body": b.strip()} for h, b in sections],
        "formulas": [dict(zip(("name", "expr", "vars", "note"), f)) for f in formulas],
        "examples": [{"title": t, "problem": p, "steps": s} for t, p, s in examples],
        "memorise": memorise,
    }
    (OUT / f"{topic}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
    print(topic, len(sections), "sections", len(formulas), "formulas", len(examples), "examples")
