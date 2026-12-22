"""MT200 authoring helpers (LQAS-1.0). The key is written separately from the
distractors; build.py places it and keeps each explanation attached to its option."""
import math
from pathlib import Path

# teaching sentences appended to an explanation, keyed by stem: stem<TAB>sentence
EXTRA = {}
for _line in (Path(__file__).parent / "extra.tsv").read_text().splitlines():
    _m, _stem, _text = _line.split("\t")
    EXTRA[_stem] = _text

QS = []
MODULE = None

def q(level, kind, sub, src, stem, key, why, *wrong):
    """kind: concept|apply|numerical|data. wrong: 3 x (text, why_wrong, tag)."""
    assert len(wrong) == 3, stem
    why += EXTRA.get(stem, "")
    QS.append(dict(module=MODULE, level=level, kind=kind, sub=sub, src=src,
                   stem=stem, key=key, why=why, wrong=list(wrong)))
