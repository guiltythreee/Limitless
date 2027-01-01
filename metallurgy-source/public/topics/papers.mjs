// Past question papers, hosted here with names, roll numbers, signatures and email addresses blacked out,
// and which topics each one asked. A paper is [key, label, year or null, file in ./papers/, topic numbers].
const ALL_2025 = "end-sem-2025-all-courses";
const TP24 = "mt251-exams-2024", PD24 = "mt252-exams-2024";
const PEM24 = "mt253-exams-2024", PEMOLD = "mt253-exams-2016-2017";
const PD22 = "mt252-exams-2022", PD25 = "mt252-exams-2025";
const XRD24 = "mt254-exams-2024", IMA24 = "mt255-exams-2024";
const MAC24 = "mt256-exams-2024";

export const PAPERS = {
  mt251: [
    ["m20", "Mid-sem 2020", 2020, "mt251-mid-sem-2020", [7, 8, 2, 3]],
    ["o1", "Test 1 (online, year not printed)", null, "mt251-online-test-1", [1, 2, 3]],
    ["o2", "Test 2 (online, year not printed)", null, "mt251-online-test-2", [4, 6, 9, 10]],
    ["om", "Mid-sem (online, year not printed)", null, "mt251-online-mid-sem", [3, 8, 1]],
    ["oe", "End-sem (online, year not printed)", null, "mt251-online-end-sem", [10, 11, 9, 5, 13]],
    ["t1", "Test 1 2024", 2024, TP24, [2, 1, 12, 3]],
    ["m24", "Mid-sem 2024", 2024, TP24, [8, 7, 12, 3]],
    ["t2", "Test 2 2024 (heading missing)", 2024, TP24, [4, 9, 6]],
    ["e24", "End-sem 2024", 2024, TP24, [3, 2, 8, 9, 10, 6, 11, 12, 4, 5, 13]],
    ["e25", "End-sem 2025", 2025, ALL_2025, [7, 2, 8, 3, 9, 10, 11, 4, 6, 12, 5, 13]],
  ],
  mt252: [
    ["q22", "Quiz 2 2022", 2022, PD22, [10, 9, 5]],
    ["e22", "End-sem 2022", 2022, PD22, [10, 9, 5, 2, 8, 7, 1, 3, 4]],
    ["i1", "Internal 1 2024", 2024, PD24, [2, 3, 7, 8, 1]],
    ["m24", "Mid-sem 2024", 2024, PD24, [8, 6, 7, 2, 3, 1]],
    ["i2", "Internal 2 2024", 2024, PD24, [5, 9]],
    ["e24", "End-sem 2024", 2024, PD24, [7, 6, 2, 10, 5, 9, 3, 4, 8]],
    ["m25", "Mid-sem 2025", 2025, PD25, [2, 7, 1, 4, 8, 3]],
    ["q1", "Quiz 1 2025", 2025, PD25, [5, 2, 9, 7]],
    ["q2", "Quiz 2 2025", 2025, PD25, [10, 9]],
    ["e25", "End-sem 2025", 2025, ALL_2025, [7, 1, 3, 4, 8, 5, 10, 2, 9]],
  ],
  mt253: [
    ["e16", "End-sem 2016", 2016, PEMOLD, [1, 2, 3, 4, 5, 9, 8, 6, 7]],
    ["m17", "Mid-sem 2017", 2017, PEMOLD, [3, 2, 9, 1, 5, 6, 4]],
    ["e17", "End-sem 2017", 2017, PEMOLD, [7, 9, 5, 4, 8, 3, 6, 1]],
    ["mx", "Mid-sem (year not printed)", null, PEMOLD, [1, 5, 3, 6, 9]],
    ["m24", "Mid-sem 2024", 2024, PEM24, [1, 2, 5, 9, 3, 6]],
    ["e24", "End-sem 2024", 2024, PEM24, [9, 5, 6, 7, 4, 8, 3]],
    ["e25", "End-sem 2025", 2025, ALL_2025, [1, 6, 7, 5, 9, 8, 4, 3]],
  ],
  mt254: [
    ["q1", "Quiz 1 2024", 2024, XRD24, [7, 2]],
    ["tu", "Tutorial 1 2024", 2024, XRD24, [8]],
    ["m24", "Mid-sem 2024", 2024, XRD24, [1, 2, 7, 4, 8]],
    ["q2", "Quiz 2 2024", 2024, XRD24, [3, 2, 9]],
    ["e24", "End-sem 2024", 2024, XRD24, [7, 2, 8, 3, 9, 4, 5, 6]],
    ["e25", "End-sem 2025", 2025, ALL_2025, [7, 9, 3, 1, 5, 4, 8, 2, 6]],
  ],
  mt255: [
    ["e21", "End-sem 2021 (part 2)", 2021, "mt255-end-sem-2021", [3, 2]],
    ["m24", "Mid-sem 2024", 2024, IMA24, [2, 8]],
    ["e24", "End-sem 2024", 2024, IMA24, [2, 8, 7, 5, 3]],
    ["e25", "End-sem 2025", 2025, ALL_2025, [2, 8, 3, 5, 7]],
  ],
  mt256: [
    ["m20", "Mid-sem 2020", 2020, "mt256-mid-sem-2020", [7, 2, 1]],
    ["m22", "Mid-sem 2022", 2022, "mt256-mid-sem-2022", [1, 2]],
    ["m24", "Mid-sem 2024", 2024, MAC24, [1, 4, 7]],
    ["e24", "End-sem 2024", 2024, MAC24, [1, 3, 2, 5, 6, 7, 8]],
    ["e25", "End-sem 2025", 2025, ALL_2025, [2, 3, 1, 5]],
  ],
};

// Extra material that is not a dated exam.
export const EXTRA = {
  mt254: [["Question bank", "mt254-question-bank"]],
};

export const paperLink = (file) => `papers/${file}.pdf`;
