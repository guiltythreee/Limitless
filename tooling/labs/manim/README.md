# Manim source for Limitless

This is an original, reproducible mathematics animation source. It plots all 1,000 running means from one seeded Bernoulli(0.6) experiment, making early sample volatility and later stabilization visible. The on-screen result identifies the final sample mean and explicitly labels the animation as one simulation, not a proof. It imports only the Manim Community engine; it does not copy third-party scenes or 3Blue1Brown footage/assets.

Install the native Cairo, Pango, FFmpeg and TeX prerequisites (`texlive-latex-extra`, `texlive-fonts-recommended`, `dvisvgm`, and `lmodern` on Ubuntu), then run:

`python -m pip install -r tooling/labs/manim/requirements.txt`

`manim -ql --fps 15 --format mp4 tooling/labs/manim/scenes/law_of_large_numbers.py LawOfLargeNumbers`

The Probability static-export workflow renders this existing scene and publishes the MP4 plus a WebP poster at `/probability/media/`. The asset is linked from the existing Law of Large Numbers lesson; it does not create a new lesson or lab. The lesson caption identifies it as one seeded Bernoulli(0.6) simulation, not a proof of the theorem.
