// Three worked examples (warm-up, interview, hard) for each Chapter 1 lesson.
// Written with AI help; numeric answers checked by exact code or simulation. Not reviewed by a person.
import type { Example } from "./types";

type Worked = [title: string, problem: string, steps: string[]];
const levels = ["warm-up", "interview", "hard"] as const;

const data: Record<string, [Worked, Worked, Worked]> = {
  "sample-space": [
    ["Coin, then die or coin", "Toss a coin. If it shows H, roll a die. If it shows T, toss the coin once more. Write Ω and count the outcomes.", [
      "Record every stage that happens: the first toss, then whatever it leads to.",
      "After H: H1, H2, H3, H4, H5, H6. After T: TH, TT.",
      "Ω has 6 + 2 = 8 outcomes. They are not equally likely: H1 has probability 1/12, TH has 1/4."]],
    ["Draw until both colours appear", "An urn holds 2 red balls and 1 blue ball. Draw one at a time without replacement until you have seen both colours. Write Ω and find the probability that you stop at the second draw.", [
      "Records that can happen: RB, BR, RRB.",
      "To get probabilities, imagine all three balls are always drawn. The blue ball is equally likely to be first, second or third.",
      "Blue first gives BR, blue second gives RB, blue third gives RRB. Each has probability 1/3.",
      "You stop at draw 2 for BR and RB: 2/3."]],
    ["Nine switches, ten lamps", "Ten lamps stand in a line, all off. Switch i (i = 1, …, 9) flips lamps i and i+1. Each switch is pressed or not by a fair coin toss. Find the probability that exactly two lamps end up on.", [
      "First attempt: list all 2⁹ = 512 press records and look at the lamps. Correct, but far too long by hand.",
      "What suggests a better idea: every press flips two lamps, so the number of lamps that are on is always even. Ask which lamp patterns can appear, and how often.",
      "Choose any pattern with an even number of lamps on. Lamp 1 forces whether switch 1 is pressed, then lamp 2 forces switch 2, and so on up to switch 9. Lamp 10 then comes out right because the total is even.",
      "So each even pattern comes from exactly one press record.",
      "Patterns with exactly two lamps on: 10×9/2 = 45. Probability = 45/512 ≈ 0.088."]],
  ],
  "events-operations": [
    ["Exactly one of two", "A fair die is rolled. A = 'even', B = 'prime'. Find A △ B and its probability.", [
      "A = {2, 4, 6} and B = {2, 3, 5}.",
      "In A but not B: {4, 6}. In B but not A: {3, 5}.",
      "A △ B = {3, 4, 5, 6}, so the probability is 4/6 = 2/3."]],
    ["Three alarms", "Three alarms: P(at least one rings) = 0.8, P(at least two ring) = 0.45, P(all three ring) = 0.1. Find the probability that an odd number of them ring.", [
      "'At least k' events are nested, so subtract to get 'exactly k'.",
      "Exactly one = 0.8 − 0.45 = 0.35.",
      "Exactly two = 0.45 − 0.1 = 0.35.",
      "Odd means exactly one or exactly three, which cannot happen together: 0.35 + 0.1 = 0.45."]],
    ["An odd number of three events", "P(A) = 0.5, P(B) = 0.4, P(C) = 0.3, P(A∩B) = 0.2, P(A∩C) = 0.15, P(B∩C) = 0.1, P(A∩B∩C) = 0.05. Find P(A△B△C).", [
      "First attempt: draw the Venn diagram and solve for all seven regions, then add the right ones. It works, but it is easy to slip and it does not scale to more events.",
      "What suggests a better idea: A△B△C only asks whether the count of events is odd or even. A sign records exactly that.",
      "Let a = 1_A. Then 1 − 2a is +1 if A fails and −1 if it happens. So (1−2a)(1−2b)(1−2c) = 1 − 2·1(odd).",
      "Expand: 1(odd) = a + b + c − 2(ab + ac + bc) + 4abc.",
      "The average of an indicator is the probability: 1.2 − 2×0.45 + 4×0.05 = 0.5."]],
  ],
  "set-theory": [
    ["Simplify", "Simplify (A ∪ B) ∩ (A ∪ Bᶜ).", [
      "Use the distributive law backwards: (A ∪ B) ∩ (A ∪ Bᶜ) = A ∪ (B ∩ Bᶜ).",
      "B ∩ Bᶜ = ∅ and A ∪ ∅ = A, so the answer is A."]],
    ["The events two clues can decide", "Ω = {1, …, 6}. How many events are in the smallest σ-algebra containing {1, 2} and {2, 3}? Is {4, 5} one of them?", [
      "Ask of each outcome: is it in the first set? in the second?",
      "1: yes, no. 2: yes, yes. 3: no, yes. 4, 5, 6: no, no.",
      "The groups that cannot be split are {1}, {2}, {3}, {4, 5, 6}.",
      "Every event is a union of groups: 2⁴ = 16.",
      "{4, 5} splits a group, so it is not included."]],
    ["Everything you can build from three events", "A, B, C are events such that every yes/no combination of the three is possible. How many different events can be written using A, B, C with ∪, ∩ and complements?", [
      "First attempt: keep combining A, B, C and simplify. New expressions keep appearing and you cannot tell when you are done, or which two are equal.",
      "What suggests a better idea: an expression can only depend on the three yes/no answers about an outcome.",
      "There are 2³ = 8 smallest pieces, such as A ∩ Bᶜ ∩ C. They are disjoint and cover Ω.",
      "Every expression is a union of some pieces, and every union of pieces is an expression.",
      "Each of the 8 pieces is in or out: 2⁸ = 256 events."]],
  ],
  "mutually-exclusive": [
    ["Heart or black king", "One card is drawn. Find P(heart or black king).", [
      "No card is both a heart and a black king, so the events are disjoint.",
      "P = 13/52 + 2/52 = 15/52."]],
    ["The maximum is exactly four", "Three fair dice are rolled. Find the probability that the largest number is exactly 4.", [
      "'All at most 4' splits into two disjoint events: 'largest is 4' and 'all at most 3'.",
      "So P(largest = 4) = P(all ≤ 4) − P(all ≤ 3).",
      "= (64 − 27)/216 = 37/216."]],
    ["A spread of exactly three", "Three fair dice are rolled. Find the probability that largest minus smallest equals 3.", [
      "First attempt: choose which die is smallest and which is largest, then fill the third. Ties make the cases overlap, so results get counted twice.",
      "What suggests a better idea: fix the smallest value m instead. Different m give disjoint events.",
      "The largest is then m+3, with m = 1, 2 or 3.",
      "All dice in {m, …, m+3}: 4³ = 64. Remove those missing m (27) and those missing m+3 (27). Those missing both were removed twice, so add 8 back: 18.",
      "Three values of m give 54 results. Probability = 54/216 = 1/4."]],
  ],
  "exhaustive-partitions": [
    ["Red face card", "One card is drawn. Use the suits as a partition to find P(red face card).", [
      "Every card is in exactly one suit.",
      "Red face cards: 3 among hearts, 3 among diamonds, none in the black suits.",
      "P = 3/52 + 3/52 + 0 + 0 = 3/26."]],
    ["Second die larger", "Two fair dice are rolled. Find P(second > first).", [
      "Exactly one of these happens: second > first, second < first, or equal.",
      "Equal has probability 6/36 = 1/6.",
      "Swapping the dice exchanges the other two, so they have the same probability p.",
      "2p + 1/6 = 1, so p = 5/12."]],
    ["Ten dice and divisibility by six", "Ten fair dice are rolled. Find the probability that the total is divisible by 6.", [
      "First attempt: find the distribution of the total from 10 to 60. That is a very long calculation.",
      "What suggests a better idea: only the remainder of the total matters, and the last die alone can produce every remainder.",
      "Split by the first nine dice. Each result of those is one case of a partition.",
      "Whatever their sum is, exactly one face of the tenth die makes the total a multiple of 6.",
      "So in every case the chance is 1/6, and the answer is exactly 1/6."]],
  ],
  counting: [
    ["A meal", "A menu has 3 starters, 4 mains and 2 desserts. How many three-course meals are there?", [
      "Three stages, and the number of options at each stage never changes.",
      "3 × 4 × 2 = 24."]],
    ["No two girls together", "4 boys and 3 girls stand in a row. In how many ways can they stand so that no two girls are next to each other?", [
      "Place the boys first: 4! = 24 ways.",
      "They create 5 gaps, including both ends. Each gap can hold at most one girl.",
      "The girls choose gaps in order: 5 × 4 × 3 = 60.",
      "Total 24 × 60 = 1440."]],
    ["Sum of all the numbers", "Find the sum of all four-digit numbers that use each of the digits 1, 2, 3, 4 exactly once.", [
      "First attempt: write all 4! = 24 numbers and add them. It works here but not for more digits.",
      "What suggests a better idea: look at one column at a time.",
      "In any position, each digit appears 3! = 6 times.",
      "So each column adds to 6 × (1+2+3+4) = 60.",
      "Sum = 60 × (1000 + 100 + 10 + 1) = 66660."]],
  ],
  combinations: [
    ["Handshakes", "10 people each shake hands once with every other person. How many handshakes are there?", [
      "A handshake is an unordered pair of people.",
      "C(10, 2) = 10×9/2 = 45."]],
    ["A blocked corner", "On a grid you walk from (0,0) to (5,4), moving only right or up. How many paths avoid the point (2,2)?", [
      "A path is 9 steps, and you choose which 4 go up: C(9,4) = 126.",
      "Paths through (2,2): first part C(4,2) = 6, second part (3 right, 2 up) C(5,2) = 10.",
      "Multiply: 60 bad paths. Answer 126 − 60 = 66."]],
    ["No two consecutive", "In how many ways can you choose 4 numbers from 1 to 20 with no two consecutive?", [
      "First attempt: C(20,4) minus the choices with a consecutive pair. Sets with several pairs get subtracted more than once.",
      "What suggests a better idea: each chosen number forces a gap after it, so remove the forced gaps.",
      "Write the choice as a < b < c < d and set a, b−1, c−2, d−3.",
      "These are any 4 different numbers from 1 to 17, and the step can be reversed.",
      "Answer C(17,4) = 2380."]],
  ],
  multinomials: [
    ["NOON", "How many different arrangements does NOON have?", [
      "4 letters with two N's and two O's.",
      "4!/(2! 2!) = 6."]],
    ["A coefficient", "Find the coefficient of x²y³z in (x + 2y − z)⁶.", [
      "Choose which brackets give x, 2y and −z: 6!/(2! 3! 1!) = 60 ways.",
      "Each such choice contributes 1² × 2³ × (−1) = −8.",
      "Coefficient = 60 × (−8) = −480."]],
    ["Keeping the S's apart", "How many arrangements of MISSISSIPPI have no two S's next to each other?", [
      "First attempt: subtract from all arrangements those with adjacent S's. The S's can clump in many patterns, and the cases overlap.",
      "What suggests a better idea: build only the good arrangements. Put down the other letters first, then give the S's separate places.",
      "M, IIII, PP: 7!/(4! 2!) = 105 arrangements.",
      "They leave 8 gaps including the ends. Choose 4 of them for the S's: C(8,4) = 70.",
      "Total 105 × 70 = 7350."]],
  ],
  axioms: [
    ["Three colours", "A spinner shows red, green or blue. P(red) = 2·P(blue) and P(green) = P(blue) + 0.2. Find the three probabilities.", [
      "The three outcomes are disjoint and make up Ω, so they add to 1.",
      "Let b = P(blue): 2b + (b + 0.2) + b = 1, so b = 0.2.",
      "Red 0.4, green 0.4, blue 0.2. All are non-negative."]],
    ["An even value", "N takes values 1, 2, 3, … with P(N = n) = c/3ⁿ. Find c and P(N is even).", [
      "Countable additivity: the probabilities add to 1. The series 1/3 + 1/9 + … equals 1/2, so c = 2.",
      "P(even) = 2 × (1/9 + 1/81 + …) = 2 × 1/8 = 1/4."]],
    ["A number with no 7", "U is uniform on [0,1]. Find the probability that the digit 7 never appears in its decimal expansion.", [
      "First attempt: add up the probabilities of all such numbers. There are uncountably many, so additivity does not apply.",
      "What suggests a better idea: trap the event inside simpler events whose probability we know.",
      "Let Aₙ = 'no 7 among the first n digits'. It is a union of 9ⁿ intervals of length 10⁻ⁿ, so P(Aₙ) = 0.9ⁿ.",
      "The event we want lies inside every Aₙ, so its probability is at most 0.9ⁿ for every n.",
      "0.9ⁿ can be made as small as we like, so the probability is 0, although infinitely many such numbers exist."]],
  ],
  properties: [
    ["Find the overlap", "P(A) = 0.7, P(B) = 0.5, P(A∪B) = 0.9. Find P(A∩B).", [
      "P(A∪B) = P(A) + P(B) − P(A∩B).",
      "P(A∩B) = 0.7 + 0.5 − 0.9 = 0.3."]],
    ["All three at least", "Three events each have probability 0.8. What is the smallest possible probability that all three happen?", [
      "Look at failures: each event fails with probability 0.2.",
      "By the union bound, P(some event fails) ≤ 0.6, so P(all happen) ≥ 0.4.",
      "0.4 is reached when the three failure events do not overlap."]],
    ["At least three of five", "Five events each have probability 0.7. What is the smallest possible probability that at least three of them happen?", [
      "First attempt: union and Bonferroni bounds on triples. The lower bounds come out negative and say nothing.",
      "What suggests a better idea: count how many events happen. Call it N. Its average is the sum of the five probabilities, 3.5.",
      "Let p = P(N ≥ 3). When N ≥ 3, N is at most 5. Otherwise N is at most 2.",
      "So 3.5 ≤ 5p + 2(1 − p), which gives p ≥ 0.5.",
      "0.5 is reached: with probability 0.5 all five happen; with probability 0.5 exactly two happen, the pair chosen evenly so each event still has 0.7."]],
  ],
  "equally-likely": [
    ["A face card", "One card is drawn from a shuffled deck. Find P(face card).", [
      "All 52 cards are equally likely, and 12 are jacks, queens or kings.",
      "P = 12/52 = 3/13."]],
    ["A small total", "Three fair dice are rolled. Find P(total ≤ 5).", [
      "Use the 216 ordered triples, which are equally likely.",
      "Total 3: 1 triple. Total 4: 3 triples. Total 5: 6 triples.",
      "P = 10/216 = 5/108."]],
    ["The card after the first ace", "A shuffled deck is turned over card by card. Find the probability that the card right after the first ace is the ace of spades.", [
      "First attempt: add over every position where the first ace can be. The terms are messy.",
      "What suggests a better idea: build the deck in two steps, the other 51 cards first, then the ace of spades.",
      "Take any order of the other 51 cards. It has its own first ace.",
      "There are 52 places for the ace of spades, and exactly one is right after that first ace.",
      "So the answer is 1/52."]],
  ],
  "probability-counting": [
    ["Both red", "An urn has 3 red and 2 blue balls. Two are drawn without replacement. Find P(both red).", [
      "Unordered pairs: C(5,2) = 10, all equally likely.",
      "Red pairs: C(3,2) = 3. P = 3/10."]],
    ["A shared weekday", "Five people are chosen; each birth weekday is equally likely and independent. Find the probability that at least two share a weekday.", [
      "Count the opposite: all five different.",
      "All lists of weekdays: 7⁵ = 16807. All different: 7×6×5×4×3 = 2520.",
      "P = 1 − 2520/16807 = 14287/16807 ≈ 0.850."]],
    ["Right triangles in a clock", "Three of the 12 points of a clock face are chosen at random. Find the probability that they form a right triangle.", [
      "First attempt: check the angles of all C(12,3) = 220 triangles. Far too long.",
      "What suggests a better idea: an angle inscribed in a circle is 90° exactly when the opposite side is a diameter.",
      "There are 6 diameters. Each can take any of the 10 other points as the third vertex.",
      "No triangle contains two diameters, so there are 60 right triangles.",
      "P = 60/220 = 3/11."]],
  ],
  "geometric-probability": [
    ["A bus", "A bus arrives at a uniformly random time in the next 30 minutes. Find the probability that you wait less than 5 minutes.", [
      "Favourable length 5, total length 30.",
      "P = 5/30 = 1/6."]],
    ["Closer to the centre than to any corner", "A point is uniform in a square. Find the probability that it is closer to the centre than to every corner.", [
      "Take corners (±1, ±1). The points equally far from the centre and the corner (1,1) form the line x + y = 1.",
      "The same holds for each corner, so the region is the diamond |x| + |y| ≤ 1.",
      "Its area is 2 and the square has area 4: P = 1/2."]],
    ["Closer to the centre than to the edge", "A point is uniform in a square. Find the probability that it is closer to the centre than to the boundary.", [
      "First attempt: guess a circle of half the radius. The distance to the boundary of a square is not the same in every direction, so the region is not a circle.",
      "What suggests a better idea: use symmetry. Take the square from −1 to 1 and study only the eighth where 0 ≤ y ≤ x. There the nearest edge is x = 1.",
      "The condition is x² + y² ≤ (1 − x)², that is y² ≤ 1 − 2x.",
      "In that eighth, y runs up to min(x, √(1−2x)). The two meet at a = √2 − 1.",
      "Area = a²/2 + (integral of √(1−2x) from a to 1/2) = a²/2 + a³/3.",
      "Multiply by 8 and divide by 4: P = a² + 2a³/3 = (4√2 − 5)/3 ≈ 0.219."]],
  ],
  "de-morgan": [
    ["Neither", "P(A∪B) = 0.6. Find P(neither A nor B).", [
      "'Neither' is Aᶜ∩Bᶜ = (A∪B)ᶜ.",
      "P = 1 − 0.6 = 0.4."]],
    ["Divisible by none", "A number is chosen uniformly from 1 to 1000. Find the probability that it is divisible by none of 2, 3, 5.", [
      "'None' is the complement of 'divisible by 2, or 3, or 5'.",
      "Single counts: 500 + 333 + 200 = 1033. Pairs: 166 + 100 + 66 = 332. All three: 33.",
      "Union = 1033 − 332 + 33 = 734.",
      "P = 266/1000 = 0.266."]],
    ["Three couples", "Three couples sit in a row of six seats at random. Find the probability that no couple sits together.", [
      "First attempt: seat people one by one. Whether the next person is allowed depends on the whole history.",
      "What suggests a better idea: 'no couple together' is an intersection; its complement is the union of three simple events.",
      "All orders: 720. A given couple together: glue them, 2 × 5! = 240.",
      "Two given couples: 2² × 4! = 96. All three: 2³ × 3! = 48.",
      "Union = 3×240 − 3×96 + 48 = 480, so 240 orders have no couple together. P = 1/3."]],
  ],
  continuity: [
    ["Shrinking intervals", "U is uniform on [0,1] and Aₙ = {U ≤ 1/2 + 1/(n+2)}. Find the probability that every Aₙ happens.", [
      "The events shrink, and all of them happen exactly when U ≤ 1/2.",
      "P(Aₙ) = 1/2 + 1/(n+2), which tends to 1/2."]],
    ["Tails forever", "A fair coin is tossed forever. Find the probability of never getting a head.", [
      "Let Bₙ = 'first n tosses are all tails'. These events shrink.",
      "Their intersection is 'never a head'.",
      "By continuity from above the answer is the limit of (1/2)ⁿ, which is 0."]],
    ["Infinitely often", "Events A₁, A₂, … each have probability at least 0.3. They need not be increasing. Show that the probability that infinitely many of them happen is at least 0.3.", [
      "First attempt: apply continuity to Aₙ directly. It is not allowed, because the events are neither increasing nor decreasing.",
      "What suggests a better idea: build a decreasing sequence out of them.",
      "Let Bₘ = 'at least one Aₙ with n ≥ m happens'. Then B₁ ⊇ B₂ ⊇ …",
      "'Infinitely many happen' means every Bₘ happens.",
      "Bₘ contains Aₘ, so P(Bₘ) ≥ 0.3. By continuity from above the intersection also has probability at least 0.3."]],
  ],
};

export const chapter1Worked: Record<string, Example[]> = Object.fromEntries(Object.entries(data).map(([id, list]) => [
  id,
  list.map(([title, problem, steps], i) => ({ title: `Worked example (${levels[i]}) · ${title}`, problem, steps })),
]));
