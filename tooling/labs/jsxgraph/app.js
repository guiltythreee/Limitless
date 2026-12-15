const slider = document.querySelector("#point");
const output = document.querySelector("#readout");
const board = JXG.JSXGraph.initBoard("board", {
  boundingbox: [-4, 5, 4, -2], axis: true, showNavigation: false,
  pan: { enabled: false }, zoom: { enabled: false },
});
const f = (x) => 0.5 * x * x;
board.create("functiongraph", [(x) => f(x), -3.5, 3.5], {
  strokeColor: "#0369a1", strokeWidth: 3,
});
const p = board.create("point", [
  () => Number(slider.value), () => f(Number(slider.value)),
], { name: "P", size: 4, fixed: true, strokeColor: "#b91c1c", fillColor: "#b91c1c" });
const q = board.create("point", [
  () => Number(slider.value) + 1,
  () => f(Number(slider.value)) + Number(slider.value),
], { visible: false, fixed: true });
board.create("line", [p, q], {
  strokeColor: "#b91c1c", strokeWidth: 2, straightFirst: true, straightLast: true,
});
function update() {
  board.update();
  const a = Number(slider.value);
  output.textContent = `a = ${a.toFixed(1)} · f′(a) = ${a.toFixed(1)}`;
}
slider.addEventListener("input", update);
update();
