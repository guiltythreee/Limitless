# Manim source for Limitless

This is an original, reproducible mathematics animation source. It imports only the Manim Community engine; it does not copy third-party scenes or 3Blue1Brown footage/assets.

Install the native Cairo, Pango, FFmpeg and TeX prerequisites (`texlive-latex-extra`, `texlive-fonts-recommended`, `dvisvgm`, and `lmodern` on Ubuntu), then run:

`python -m pip install -r tooling/labs/manim/requirements.txt`

`manim -ql --fps 15 --format mp4 tooling/labs/manim/scenes/law_of_large_numbers.py LawOfLargeNumbers`

Review the rendered equations, labels, visual density, narration/pacing and export before publication. Generated video is a build artifact and is not added to the live site automatically.
