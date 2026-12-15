# Manim scene rendering

Pinned environment: Manim Community 0.22.1, MIT.

Install with Python 3.12 and the platform prerequisites documented by Manim (FFmpeg, Cairo and Pango). Then render:

\`\`\`sh
python -m pip install -e tools/manim
manim -ql tools/manim/scenes/linear_transformation.py LinearTransformation
\`\`\`

The GitHub Actions workflow renders this scene and stores the MP4 as a 30-day artifact. It is not automatically copied into the static site: review rendered text, timing, equations and accessibility/contrast before publishing an animation.
