import { PROBABILITY_STUDIES_REGISTRATION } from "../../probability-source/app/studies/registration.ts";
import { LOGICAL_REASONING_STUDIES_REGISTRATION } from "../../logical-reasoning-source/app/studies/registration.ts";
import { LINEAR_ALGEBRA_STUDIES_REGISTRATION } from "../../linear-algebra-source/app/studies/registration.ts";
import { STATISTICS_STUDIES_REGISTRATION } from "../../statistics-source/app/studies/registration.ts";
import { METALLURGY_STUDIES_REGISTRATION } from "../../metallurgy-source/app/studies/registration.ts";
import { QUANT_TRADING_STUDIES_REGISTRATION } from "../../quant-trading/registration.ts";
import { GAME_THEORY_STUDIES_REGISTRATION } from "../../game-theory/registration.ts";
import { CHESS_STUDIES_REGISTRATION } from "../../chess-source/registration.ts";
import { HUMANITIES_STUDIES_REGISTRATION } from "../../humanities/registration.ts";
import { CALCULUS_STUDIES_REGISTRATION } from "../../calculus/registration.ts";
import { COMBINATORICS_STUDIES_REGISTRATION } from "../../combinatorics/registration.ts";
import { GUESSTIMATION_STUDIES_REGISTRATION } from "../../guesstimation/registration.ts";
import { COMPUTER_SCIENCE_STUDIES_REGISTRATION } from "../../computer-science/registration.ts";

/**
 * Canonical, read-only list of Studies registrations.
 * Consumers may inspect descriptor/content/pathways but must not invoke
 * readProgress while building public catalogues or content discovery maps.
 */
export const STUDY_REGISTRATIONS = [
  PROBABILITY_STUDIES_REGISTRATION,
  STATISTICS_STUDIES_REGISTRATION,
  LOGICAL_REASONING_STUDIES_REGISTRATION,
  LINEAR_ALGEBRA_STUDIES_REGISTRATION,
  METALLURGY_STUDIES_REGISTRATION,
  QUANT_TRADING_STUDIES_REGISTRATION,
  GAME_THEORY_STUDIES_REGISTRATION,
  CHESS_STUDIES_REGISTRATION,
  HUMANITIES_STUDIES_REGISTRATION,
  CALCULUS_STUDIES_REGISTRATION,
  COMBINATORICS_STUDIES_REGISTRATION,
  GUESSTIMATION_STUDIES_REGISTRATION,
  COMPUTER_SCIENCE_STUDIES_REGISTRATION,
];
