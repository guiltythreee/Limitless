import type { StatisticsModule } from "../index";
import { meanModule } from "./topics/mean";

/**
 * Single module-registration point.
 * Add each future module in its own file in the topics/ subdirectory, import it below,
 * and append it to this array. App routes and the Studies registration consume
 * this one registry automatically; do not duplicate module metadata elsewhere.
 */
export const statisticsModules: StatisticsModule[] = [meanModule];
