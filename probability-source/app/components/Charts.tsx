"use client";

import * as React from "react";
import { createStudyCharts } from "../../../shared/studies/StudyCharts";

const { DiffBars, DayBars } = createStudyCharts(React);

export { DiffBars, DayBars };
