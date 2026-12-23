"""Original Limitless scene: one seeded sample mean approaches its population mean."""
from __future__ import annotations

import random

from manim import Axes, Create, FadeIn, Scene, Text, VMobject, Wait


class LawOfLargeNumbers(Scene):
    def construct(self) -> None:
        title = Text("Law of large numbers", font_size=34).to_edge([0, 1, 0])
        subtitle = Text("Running mean of Bernoulli trials (p = 0.6)", font_size=22)
        subtitle.next_to(title, [0, -1, 0])
        axes = Axes(
            x_range=[0, 1000, 200], y_range=[0, 1, 0.2],
            x_length=10, y_length=4.8,
            axis_config={"include_numbers": True, "font_size": 18},
        ).shift([0, -0.8, 0])
        labels = axes.get_axis_labels(
            x_label=Text("Trials", font_size=18),
            y_label=Text("Sample mean", font_size=18),
        )
        target = axes.plot(lambda _x: 0.6, x_range=[0, 1000], color="#16a34a")
        target_label = Text("Population mean = 0.6", font_size=19, color="#16a34a")
        target_label.move_to(axes.c2p(720, 0.68))

        # Plot every running mean, not a handful of selected snapshots. This
        # makes the early volatility and later stabilization visible.
        rng = random.Random(2026)
        total = 0
        running_means = []
        for n in range(1, 1001):
            total += int(rng.random() < 0.6)
            running_means.append(total / n)

        points = [axes.c2p(n, mean) for n, mean in enumerate(running_means, start=1)]
        running_mean_path = (
            VMobject()
            .set_points_as_corners(points)
            .set_stroke(color="#0284c7", width=2.5)
        )
        final_mean = running_means[-1]
        result = Text(
            f"After 1,000 trials: sample mean = {final_mean:.3f}",
            font_size=18,
        ).to_edge([0, -1, 0])
        caveat = Text(
            "One seeded simulation — illustration, not a proof",
            font_size=15,
            color="#64748b",
        ).next_to(result, [0, 1, 0], buff=0.08)

        self.play(FadeIn(title), FadeIn(subtitle))
        self.play(Create(axes), FadeIn(labels))
        self.play(Create(target), FadeIn(target_label))
        self.play(Create(running_mean_path), run_time=5)
        self.play(FadeIn(result), FadeIn(caveat))
        self.play(Wait(2))
