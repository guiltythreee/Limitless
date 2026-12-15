"""Original Limitless scene: a sample mean approaches its population mean."""
from __future__ import annotations

import random

from manim import Axes, Create, Dot, FadeIn, Line, Scene, Text, VGroup, Wait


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

        rng = random.Random(2026)
        total = 0
        samples = []
        for n in range(1, 1001):
            total += int(rng.random() < 0.6)
            if n in {1, 2, 3, 5, 10, 20, 50, 100, 200, 400, 600, 800, 1000}:
                samples.append((n, total / n))
        points = [axes.c2p(n, mean) for n, mean in samples]
        dots = VGroup(*[Dot(point, radius=0.035, color="#0284c7") for point in points])
        segments = VGroup(*[
            Line(points[index], points[index + 1], stroke_width=2.5, color="#0284c7")
            for index in range(len(points) - 1)
        ])
        self.play(FadeIn(title), FadeIn(subtitle))
        self.play(Create(axes), FadeIn(labels))
        self.play(Create(target), FadeIn(target_label))
        self.play(Create(segments), FadeIn(dots, lag_ratio=0.04), run_time=4)
        self.play(Wait(2))
