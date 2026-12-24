import type { Example } from "./types";

// Lesson 09.1 practice. Definitions follow MIT 18.05 (2014) Reading 2; counts are checked by
// enumeration in scripts/lesson-09-1-practice.test.mjs. Not reviewed by a person.
const p = (title: string, level: NonNullable<Example["level"]>, problem: string, hints: string[], answer: string, steps: string[], mistake: string): Example =>
  ({ title, level, problem, hints, answer, steps, mistake });

export const sampleSpacePractice: Example[] = [
  p("SS-01 · Die and coin", "warm-up", "You roll a die and toss a coin. How many outcomes are in the sample space?",
    ["One outcome records both results.", "Write it as a pair, such as (3, H).", "Each of the 6 faces pairs with 2 coin results."], "12",
    ["Every outcome is a pair (face, side).", "6 faces × 2 sides = 12."], "8, from adding 6 and 2. Each outcome needs both results."),
  p("SS-02 · A large sum", "warm-up", "A red die and a blue die are rolled. How many outcomes are in the event “the sum is at least 10”?",
    ["Outcomes are pairs (red, blue).", "Check sums 10, 11 and 12 separately.", "(4, 6) and (6, 4) are different outcomes."], "6",
    ["Sum 10: (4,6), (5,5), (6,4).", "Sum 11: (5,6), (6,5).", "Sum 12: (6,6).", "Total 6."], "4, from treating (4,6) and (6,4) as one outcome."),
  p("SS-03 · Exactly one head", "warm-up", "A coin is tossed three times. List the event “exactly one head”. How many outcomes does it have?",
    ["An outcome is the whole sequence of three tosses.", "Choose where the single head goes.", "It can be first, second or third."], "3",
    ["The event is {HTT, THT, TTH}.", "It has 3 outcomes."], "1, from recording only the number of heads."),
  p("SS-04 · Order or not", "interview", "Two cards are taken one after the other, without replacement, from cards numbered 1 to 4. How many outcomes include card 1 if order is recorded, and how many if it is not?",
    ["These are two different sample spaces.", "With order, card 1 can be first or second.", "Without order, only the other card matters."], "6 with order, 3 without",
    ["With order: (1,2), (1,3), (1,4), (2,1), (3,1), (4,1).", "Without order: {1,2}, {1,3}, {1,4}."], "Giving one number without saying which sample space was chosen."),
  p("SS-05 · How many events?", "interview", "A die is rolled once. How many different events are there, and how many of them happen when the roll is 1?",
    ["An event is any subset of the sample space.", "For each outcome, decide: in or out.", "For the second part, outcome 1 is already in."], "64 events; 32 contain 1",
    ["Six yes-or-no choices give 2⁶ = 64 subsets, including ∅ and Ω.", "An event happens on roll 1 when it contains 1. The other five choices are free: 2⁵ = 32."], "6, from counting only single outcomes."),
  p("SS-06 · Stopping at the second head", "interview", "A coin is tossed until the second head appears. How many outcomes take exactly five tosses?",
    ["What must toss 5 be?", "How many heads are among tosses 1 to 4?", "Choose the position of that one head."], "4",
    ["Toss 5 is a head, because we stop there.", "Exactly one of tosses 1 to 4 is a head.", "There are 4 positions for it."], "10, from choosing 2 heads among 5 tosses. The second head must be last."),
  p("SS-07 · Two heads in a row, short", "interview", "A coin is tossed until two heads appear in a row. How many outcomes take exactly six tosses?",
    ["What must the last three tosses be?", "Toss 4 must be T, or HH would appear earlier.", "Count 3-toss strings with no HH."], "5",
    ["The outcome ends in THH: tosses 5 and 6 are heads and toss 4 is a tail.", "Tosses 1 to 3 may be TTT, TTH, THT, HTT or HTH.", "That gives 5."], "8, from allowing any first three tosses."),
  p("SS-08 · Two heads in a row, long", "hard", "A coin is tossed until two heads appear in a row. How many outcomes take exactly ten tosses?",
    ["The outcome ends in THH.", "Count strings of length 7 with no two heads in a row.", "Sort such strings by whether they end in T or in TH, and find a recurrence."], "34",
    ["Tosses 8 to 10 are THH, so tosses 1 to 7 must contain no HH.", "Let s(n) count such strings of length n. A string ends in T (s(n−1) ways before it) or in TH (s(n−2) ways).", "So s(n) = s(n−1) + s(n−2), with s(1)=2 and s(2)=3.", "The values are 2, 3, 5, 8, 13, 21, 34, so s(7)=34."], "128, from allowing any first seven tosses."),
];
