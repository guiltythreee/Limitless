import assert from "node:assert/strict";
import { createStudiesLanding } from "./StudiesLanding.ts";
import { PROBABILITY_STUDIES_REGISTRATION } from "../../probability-source/app/studies/registration.ts";
import { METALLURGY_STUDIES_REGISTRATION } from "../../metallurgy-source/app/studies/registration.ts";
import { CHESS_STUDIES_REGISTRATION } from "../../chess-source/registration.ts";
import { GAME_THEORY_STUDIES_REGISTRATION } from "../../game-theory/registration.ts";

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
  pathwayHref: (pathwayId) => `/probability/?pathway=${encodeURIComponent(pathwayId)}#study`,
}));
assert.ok(probability.some((node) => node.type === "h1" && node.children[0] === "Probability"));
const pathwayCards = probability.filter((node) =>
  node.type === "Link" && String(node.props.className ?? "").split(/\s+/).includes("studies-landing__pathway")
);
assert.equal(pathwayCards.length, 5, "Probability keeps all five curated pathways");
assert.ok(pathwayCards.every((node) => /^\/probability\/\?pathway=[a-z-]+#study$/.test(node.props.href)), "Each pathway opens its own filtered Probability route under the deployment base path");
assert.ok(probability.some((node) => node.type === "span" && String(node.children?.[0] ?? "").startsWith("Sequences ")), "Pathway cards show their sequence coverage");
assert.ok(probability.some((node) => node.type === "div" && String(node.children?.[0] ?? "").includes("completed")), "Pathway cards show shared completion progress");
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

const gameTheory = flatten(createStudiesLanding(createElement, "Link", {
  registration: GAME_THEORY_STUDIES_REGISTRATION,
  snapshots: [],
  ready: true,
}));
assert.ok(gameTheory.some((node) => node.type === "div" && node.children?.[0] === "Learning domain"),
  "Game Theory must be labelled as a learning domain");
assert.ok(gameTheory.some((node) => node.type === "Link" && node.props.href === "/game-theory/"),
  "The existing Game Theory route remains clickable");

const chess = flatten(createStudiesLanding(createElement, "Link", {
  registration: CHESS_STUDIES_REGISTRATION,
  snapshots: [],
  ready: true,
}));
assert.ok(chess.some((node) => node.type === "div" && node.children?.[0] === "Learning domain"),
  "Chess must use the learning-domain presentation");
assert.ok(chess.some((node) => node.type === "span" && node.children?.[0] === "Curriculum in preparation"),
  "Planned Chess must state that its curriculum is still in preparation");
assert.ok(!chess.some((node) => node.type === "details" && node.props.className === "studies-landing__progress-disclosure"),
  "Planned Chess must not show misleading progress controls");
const plannedCourse = chess.find((node) => node.type === "article" && String(node.props.className ?? "").includes("studies-landing__course"));
assert.ok(plannedCourse, "Planned Chess course must be a non-interactive article");
assert.equal(plannedCourse.props["aria-disabled"], true);
assert.equal(plannedCourse.props.href, undefined, "Unpublished Chess must not create a dead course link");
assert.ok(chess.some((node) => node.type === "span" && node.children?.[0] === "Coming soon"));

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

import { CHESS_STUDIES_REGISTRATION } from "../../chess-source/registration.ts";

const chess = flatten(createStudiesLanding(createElement, "Link", {
  registration: CHESS_STUDIES_REGISTRATION,
  snapshots: [],
  ready: true,
}));
assert.ok(chess.some((node) => node.type === "div" && node.props.className === "studies-landing__eyebrow" && node.children[0] === "Learning domain"));
assert.ok(chess.some((node) => node.type === "span" && node.children[0] === "Curriculum in preparation"));
assert.equal(chess.filter((node) => node.type === "Link").length, 0,
  "A planned Chess learning domain must not expose clickable course or pathway routes");
assert.equal(chess.filter((node) => node.type === "article" && node.props["aria-disabled"] === true).length, 2,
  "Planned Chess course and pathway cards must be visibly disabled, not fake links");
assert.ok(!chess.some((node) => node.type === "details" && node.props.className === "studies-landing__progress-disclosure"),
  "A planned Chess domain must not show a misleading empty progress summary");
assert.ok(chess.some((node) => node.type === "div" && node.props.className === "studies-landing__meta" && node.children[0] === "Coming soon · curriculum in preparation"));
console.log("Chess planned-domain Studies landing checks passed.");
