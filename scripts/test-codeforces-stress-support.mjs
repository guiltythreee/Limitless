import { runInNewContext } from "node:vm";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../codeforces-red/codeforces-stress.js", import.meta.url), "utf8");
const window = { setTimeout, clearTimeout };
runInNewContext(source, { window, AbortController, Date, Math, Number, String, TypeError, RangeError, Error, Object, Promise });
export const createSeededRandom = window.LimitlessCodeforcesStress.createSeededRandom;
