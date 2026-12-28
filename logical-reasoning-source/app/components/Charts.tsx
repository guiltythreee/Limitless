"use client";

import * as React from "react";
import { createStudyCharts } from "../../../shared/studies/StudyCharts";

const { DayBars, DiffBars } = createStudyCharts(React);
export { DayBars, DiffBars };
