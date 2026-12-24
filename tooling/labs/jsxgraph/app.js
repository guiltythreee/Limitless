const slider = document.querySelector("#point");
const deltaSlider = document.querySelector("#delta");
const output = document.querySelector("#readout");
const board = JXG.JSXGraph.initBoard("board", {
  boundingbox: [-4, 9, 4, -2], axis: true, showNavigation: false,
  pan: { enabled: false }, zoom: { enabled: false },
});
const f = (x) => 0.5 * x * x;
board.create("functiongraph", [(x) => f(x), -3.5, 4], {
  strokeColor: "#0369a1", strokeWidth: 3,
});
const a = () => Number(slider.value);
const h = () => Number(deltaSlider.value);
const p = board.create("point", [
  () => a(), () => f(a()),
], { name: "P", size: 4, fixed: true, strokeColor: "#b91c1c", fillColor: "#b91c1c" });
const q = board.create("point", [
  () => a() + h(), () => f(a() + h()),
], { name: "Q", size: 3, fixed: true, strokeColor: "#b91c1c", fillColor: "#b91c1c" });
const tangentAnchor = board.create("point", [
  () => a() + 1, () => f(a()) + a(),
], { visible: false, fixed: true });
board.create("line", [p, q], {
  strokeColor: "#b91c1c", strokeWidth: 2, straightFirst: true, straightLast: true,
});
board.create("line", [p, tangentAnchor], {
  strokeColor: "#047857", strokeWidth: 2, dash: 2,
  straightFirst: true, straightLast: true,
});
function update() {
  const position = a();
  const step = h();
  const secantSlope = (f(position + step) - f(position)) / step;
  const derivative = position;
  board.update();
  output.textContent = `a = ${position.toFixed(1)} · Δx = ${step.toFixed(1)} · secant slope = ${secantSlope.toFixed(2)} · f′(a) = ${derivative.toFixed(2)}`;
  document.querySelector("#board").setAttribute(
    "aria-label",
    `Graph of f of x equals x squared over two. Point P is at x equals ${position.toFixed(1)}. Point Q is ${step.toFixed(1)} units to the right. The red line is the secant and the dashed green line is the tangent with slope ${derivative.toFixed(2)}.`
  );
}
slider.addEventListener("input", update);
deltaSlider.addEventListener("input", update);
update();
