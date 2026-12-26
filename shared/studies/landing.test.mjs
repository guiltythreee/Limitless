import assert from "node:assert/strict";
import { createStudiesLanding } from "./StudiesLanding.ts";
import { PROBABILITY_STUDIES_REGISTRATION } from "../../probability-source/app/studies/registration.ts";
import { LINEAR_ALGEBRA_STUDIES_REGISTRATION } from "../../linear-algebra-source/app/studies/registration.ts";
import { LOGICAL_REASONING_STUDIES_REGISTRATION } from "../../logical-reasoning-source/app/studies/registration.ts";
import { GAME_THEORY_STUDIES_REGISTRATION } from "../../game-theory/registration.ts";
import { METALLURGY_STUDIES_REGISTRATION } from "../../metallurgy-source/app/studies/registration.ts";

const createElement = (type, props, ...children) => ({
  type,
  props: props ?? {},
  children: children.flat().filter((child) => child !== null && child !== false),
});
const flatten = (node) => {
  if (!node || typeof node !== "object") return [];
  return [node, ...(node.children ?? []).flatMap(flatten)];
};

const probability = flatten(createStudiesLanding(createElement, "Link", {
  registration: PROBABILITY_STUDIES_REGISTRATION,
  snapshots: [],
  ready: true,
}));
assert.ok(probability.some((node) => node.type === "h1" && node.children[0] === "Probability"));
assert.deepEqual(PROBABILITY_STUDIES_REGISTRATION.pathways, [], "Probability exposes its complete subject content without learner-facing study plans");
assert.ok(!probability.some((node) => node.children?.includes("learning route") || node.children?.includes("learning routes")), "the shared Mathematics landing names the actual course, not a prescribed route");
assert.deepEqual(LINEAR_ALGEBRA_STUDIES_REGISTRATION.pathways, [], "Linear Algebra exposes no learner-facing study plans");
assert.deepEqual(LOGICAL_REASONING_STUDIES_REGISTRATION.pathways, [], "Logical Reasoning exposes no learner-facing study plans");
assert.deepEqual(GAME_THEORY_STUDIES_REGISTRATION.pathways, [], "Game Theory exposes no learner-facing study plans");
const pathwayCards = probability.filter((node) =>
  node.type === "Link" && String(node.props.className ?? "").split(/\s+/).includes("studies-landing__pathway")
);
assert.equal(pathwayCards.length, 0, "Probability landing does not render roadmap or pathway cards");
assert.ok(!probability.some((node) => node.type === "span" && String(node.children?.[0] ?? "").startsWith("Sequences ")), "The landing page does not advertise pathway sequence coverage");
assert.ok(probability.some((node) => node.type === "Link" && node.props.href === "/"));

const metallurgy = flatten(createStudiesLanding(createElement, "Link", {
  registration: METALLURGY_STUDIES_REGISTRATION,
  snapshots: [],
  ready: true,
}));
const courseLinks = metallurgy.filter((node) =>
  node.type === "Link" && typeof node.props.href === "string" && (node.props.href.startsWith("/mt") || node.props.href.startsWith("/wo"))
);
assert.deepEqual(courseLinks.map((node) => node.props.href), ["/mt200", "/wo200", "/mt201", "/mt202", "/mt203"]);
const progressDisclosure = metallurgy.find((node) => node.type === "details" && node.props.className === "studies-landing__progress-disclosure");
assert.ok(progressDisclosure, "study progress is tucked behind a native disclosure control");
assert.equal(progressDisclosure.props.open, undefined, "study progress starts collapsed");
assert.ok(flatten(progressDisclosure).some((node) => node.type === "h2" && node.children[0] === "Study progress"), "the complete progress summary remains available when expanded");
assert.ok(flatten(progressDisclosure).some((node) => node.type === "summary" && node.children?.includes("Study progress")), "the disclosure has a clear, accessible summary label");
console.log("Shared Studies landing composition checks passed.");

import { readFileSync } from "node:fs";
const landingCss = readFileSync(new URL("./landing.css", import.meta.url), "utf8");
for (const token of [
  ".studies-landing__hero-copy {\n  min-width: 0;",
  "overflow-wrap: anywhere;",
  "@media (max-width:760px) {\n  .studies-landing__hero {\n    flex-wrap: wrap;",
  ".studies-landing__hero-mark {\n    flex: 0 0 auto;",
]) assert.ok(landingCss.includes(token), `missing responsive Studies landing rule: ${token}`);
assert.ok(landingCss.includes(".studies-landing a:focus-visible"), "Studies landing links expose a visible keyboard focus indicator");
assert.ok(landingCss.includes("outline-offset: 3px;"), "Studies landing focus indicator is offset from link text");
assert.ok(landingCss.includes("@media (forced-colors: active)"), "Studies landing focus indicator supports forced-colour mode");
assert.ok(landingCss.includes("outline-color: Highlight;"), "Studies landing uses the system highlight in forced-colour mode");
