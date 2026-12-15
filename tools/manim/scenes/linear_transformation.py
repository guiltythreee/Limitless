from manim import *


class LinearTransformation(Scene):
    """Animate a shear matrix acting on the coordinate plane and basis vectors."""

    def construct(self):
        title = Text("A linear transformation", font_size=34)
        title.to_edge(UP)
        subtitle = Text("T(x, y) = (x + y, y)", font_size=22)
        subtitle.next_to(title, DOWN, buff=0.2)

        plane = NumberPlane(
            x_range=[-4, 4, 1],
            y_range=[-3, 3, 1],
            background_line_style={"stroke_opacity": 0.45},
        )
        plane.shift(DOWN * 0.3)
        e1 = Arrow(ORIGIN, RIGHT, buff=0, color=BLUE)
        e2 = Arrow(ORIGIN, UP, buff=0, color=ORANGE)
        labels = VGroup(
            Text("e₁", font_size=22, color=BLUE).next_to(e1.get_end(), DOWN),
            Text("e₂", font_size=22, color=ORANGE).next_to(e2.get_end(), LEFT),
        )

        self.play(Write(title), FadeIn(subtitle))
        self.play(Create(plane), GrowArrow(e1), GrowArrow(e2), FadeIn(labels))
        self.wait(0.8)

        transform = [[1, 1], [0, 1]]
        self.play(
            plane.animate.apply_matrix(transform),
            e1.animate.apply_matrix(transform),
            e2.animate.apply_matrix(transform),
            FadeOut(labels),
            run_time=2.5,
        )
        conclusion = Text("The determinant is 1: area is preserved.", font_size=25)
        conclusion.to_edge(DOWN)
        self.play(FadeOut(subtitle), FadeIn(conclusion))
        self.wait(1.5)
