# Probability targeted cold-solve and redundancy audit — 26 December 2026

**Working branch:** `content/probability-priority-prune-20261225`  
**Scope:** Four complete lesson banks, independently re-solved from the problem statements: Events & operations (12), Random permutations (15), De Morgan/complements (12), and Conditioning/total probability (19).  
**Total:** 58 active questions. This is a targeted lesson-level audit, not a claim that all 638 active questions have been cold-solved.

## 1. Events and operations — 12/12

| Source | Independent derivation / result |
|---|---|
| E6 | If A⊆B, then A∩B=A. |
| new-E01 | 60+50−20=90 take at least one subject; 10 take neither. |
| new-E02 | P(A∩B)=0.3+0.4−0.6=0.1; P(exactly one)=0.5; conditional on A∪B gives 0.5/0.6=5/6. |
| new-E03 | A⊆B implies P(B\A)=P(B)−P(A)=0.2. |
| new-R11 | Three-set inclusion–exclusion: 50+40+30−20−10−8+5=87. |
| new-R12 | Three mutually exclusive events have union probability 0.9, so the complement is 0.1. |
| priority-event-01 | P(A△B)=0.6+0.4−2(0.1)=0.8. |
| priority-event-02 | Three-set inclusion–exclusion gives 0.5+0.4+0.3−0.2−0.1−0.1+0.05=0.85. |
| priority-event-03 | B is the disjoint union of A and B\A; independence is not required; difference probability is 0.2. |
| priority-event-04 | Cov(1_A,1_B)=P(A∩B)−P(A)P(B)=0.20−0.55·0.40=−0.02. |
| priority-event-05 | 1_A+1_B counts how many of A,B occur: 0, 1 or 2. |
| priority-event-06 | The union bound gives P(any failure)≤20·0.02=0.40 without independence. |

## 2. Random permutations — 15/15

| Source | Independent derivation / result |
|---|---|
| random-permutations-b04 | Derangement recurrence gives D₆=5(D₅+D₄)=5(44+9)=265. |
| random-permutations-b05 | Exactly two fixed points among five: C(5,2)D₃/5!=20/120=1/6. |
| random-permutations-b06 | The two recurrences and the limit Dₙ/n!→e⁻¹ are valid; n!/e is not exactly an integer. |
| new-P16 | Two specified fixed-point events: 1/5+1/5−1/20=7/20. |
| legacy-238 | At least one fixed point: 1−D₅/5!=19/30. |
| random-permutations-b07 | Cycle type (2,4): C(6,2)(4−1)!=15·6=90; probability 90/720=1/8. |
| random-permutations-b08 | Expected number of transpositions is C(n,2)/(n(n−1))=1/2. |
| random-permutations-b09 | Exactly three fixed points among seven: C(7,3)D₄=35·9=315. |
| new-N14 | For six fixed-point indicators, individual variances sum to 5/6 and ordered-pair covariances sum to 1/6; total variance is 1. |
| new-K27 | Expected cycles in a uniform permutation of ten elements is H₁₀≈2.929. |
| new-F05 | The first/last-seat symmetry in the classic random-seat process gives probability 1/2. |
| new-P15 | Deleting the ace of spades gives a bijection between favourable 52-card decks and all 51-card orderings; probability 1/52. |
| new-P17 | The four-candidate stopping rule succeeds with (1/4)(1+1/2+1/3)=11/24≈0.458. |
| new-K26 | The cycle containing 1 has uniform length 1,…,8; averaging (L−1)/7 gives probability 1/2 that 2 shares its cycle. |
| new-F04 | Failure occurs iff there is a cycle of length k>50; these events are disjoint with probabilities 1/k, so success is 1−Σ₅₁¹⁰⁰1/k≈0.312. |

## 3. De Morgan and complements — 12/12

| Source | Independent derivation / result |
|---|---|
| new-D01 | P(neither)=1−(0.4+0.5−0.2)=0.3. |
| new-D02 | 100−(50+20−10)=40 integers are divisible by neither 2 nor 5. |
| new-D03 | P(not both)=1−0.5·0.3=0.85 under independence. |
| new-W14 | The die outcomes outside {1,2,3,4} are {5,6}; probability 1/3. |
| new-W16 | Complement of all three components working: 1−0.9³=0.271. |
| new-W17 | Conditional inclusion–exclusion: 333 integers avoid 2 and 3; 266 avoid 2, 3 and 5; conditional probability 266/333. |
| legacy-179 | For independent events, P(at least one)=1−(1−p)ⁿ. |
| priority-demorgan-01 | At least two components work: 0.504+0.216+0.126+0.056=0.902. |
| priority-demorgan-02 | No alarm means all sensors work: 0.9·0.8·0.7=0.504. |
| priority-demorgan-03 | Complement of exactly one: 1−(0.6+0.5−2·0.2)=0.3. |
| priority-demorgan-04 | Device works iff neither failure occurs: Aᶜ∩Bᶜ=(A∪B)ᶜ. |
| priority-demorgan-05 | 100−(50+33−16)=33 integers are divisible by neither 2 nor 3. |

## 4. Conditioning and total probability — 19/19

| Source | Independent derivation / result |
|---|---|
| ch3-monty-hall | Under the knowing-host protocol, switching wins exactly when the first choice was wrong: 2/3. |
| ch3-polya-urn | After the first draw, the matching colour has two of three balls; second-draw match probability 2/3. |
| conditional-b06 | Of eight equally likely three-child outcomes, seven have a girl and four have at least two girls: 4/7. |
| partitions-total-probability-b04 | Uniform bag choice gives (0.2+0.5+0.9)/3=8/15. |
| new-P02 | With an ignorant host, the two surviving car locations have equal likelihood after the specified goat reveal: 1/2. |
| new-N03 | Of 11 ordered outcomes with at least one six, seven have sum at least nine: 7/11. |
| new-N05 | P(guard says B)=1/6+1/3=1/2; posterior A pardoned is (1/6)/(1/2)=1/3. |
| new-N06 | A randomly selected child is a boy with probability 1/2 in both the two-boy and one-boy family cases combined; posterior both boys is 1/2. |
| new-F10 | Conditional on a gold draw, two of the three equally likely gold coins come from the gold-gold box: 2/3. |
| conditional-b07 | Given the second card is an ace, three of the remaining 51 cards are aces: 3/51=1/17. |
| conditional-b09 | Conditional probability identities A, B and D are true; reversing the conditioning event in C is not valid in general. |
| partitions-total-probability-b07 | Average over die result: (1/6)Σₖ₌₁⁶2⁻ᵏ=21/128. |
| partitions-total-probability-b08 | Shared random coin bias gives E[p²]=(0.04+0.25+0.64)/3=0.31. |
| partitions-total-probability-b09 | Partition on Tuesday: 0.7·0.7+0.3·0.2=0.55. |
| new-P01 | Among 196 ordered pairs of child types, 27 meet the Tuesday-boy condition and 13 have two boys: 13/27. |
| new-P11 | Bayes: (0.30·0.06)/(0.70·0.02+0.30·0.06)=0.5625. |
| new-N01 | For any specified remaining closed door, the host's random four-door selection leaves it closed with probability 1/5 in both the car-at-first-choice and car-at-that-door cases; posterior is 1/2. |
| new-K28 | Pólya-urn draws are exchangeable; the unconditional probability the third draw is red remains 1/2. |
| new-F07 | Craps win probability is 8/36+2(3/36)(1/3)+2(4/36)(2/5)+2(5/36)(5/11)=244/495≈0.4929. |

## Redundancy repairs made

Three repeated exercise patterns were changed into distinct reasoning tasks without changing stable question IDs:

1. The repeated “exactly one of A and B” calculation became a conditional probability question, requiring division by P(A∪B).
2. A second version of that same calculation became covariance of event indicators, with answer −0.02.
3. A repeated raw inclusion–exclusion count over multiples of 2, 3 and 5 became a conditional counting problem with answer 266/333.
4. A second “exactly k fixed points” permutation exercise became a cycle-type (2,4) counting problem, with answer 1/8.

Regression tests pin the changed questions and independently derived results, and the full four lesson banks have source-ID-based cold-solve tests.

## Verification boundary

- The 58 questions above have been independently re-solved in this audit.
- Existing tests cover additional source-pinned questions and all 41 catalogue numeric-response targets (40 active and one archived), but the remaining active questions have not all been cold-solved.
- Difficulty labels (68 Easy, 314 Medium, 249 Hard) are not cognitive-demand labels. No six-category cognitive-demand distribution is claimed.
- This audit does not certify accessibility, first-use experience, or scheduled spaced retrieval.


## 5. Continuity of probability — 7/7

A further complete lesson-bank cold solve covers all seven items:

| Source | Independent derivation / result |
|---|---|
| M18 | A countable subset of [0,1] has Lebesgue measure zero, so P(U∈Q)=0 although the intersection is infinite. |
| M20 | The events increase; continuity from below gives the limit 1. |
| M45 | The events decrease and the first probability is finite; continuity from above gives limit 1/2. |
| legacy-184 | The arbitrary-sequence claim is not justified; continuity from above/below requires monotonicity. |
| new-Y01 | P(X≤1−1/n)=1−1/n→1; the union is [0,1) up to the endpoint convention. |
| new-Y02 | For n≥2 the clipped interval has probability 2/n; the intersection is {1/2}, a null singleton, so the limit is 0. |
| new-Y03 | The finite all-tail events decrease with probability 2⁻ⁿ→0; the infinite all-tail event has probability zero. |

**Updated targeted audit total: 65 questions across five complete lesson banks.** Source-ID regression tests now pin these answers as well as the 58 items in sections 1–4.


## 6. Bayes and Bayesian inference — 19/19

Both complete lesson banks were independently solved:

| Source | Independent derivation / result |
|---|---|
| repair-348 | Posterior for double-headed coin after a head: (1/2)/(1/2+1/4)=2/3. |
| repair-349 | Positive-test posterior: 0.8·0.1/[0.8·0.1+0.1·0.9]=8/17≈0.471. |
| bayes-foundations-q1 | Machine 2 posterior: 0.3·0.03/(0.5·0.02+0.3·0.03+0.2·0.05)=9/29. |
| bayes-foundations-q2 | P(A|B)=0.8·0.3/[0.8·0.3+0.2·0.7]=12/19. |
| new-P07 | Two-headed posterior after seven heads: 128/(128+99)=128/227≈0.564. |
| new-N02 | Posterior for the 0.9-coin after HHH: 0.9³/(0.2³+0.5³+0.9³)≈0.846. |
| new-F08 | Taxi posterior: 0.15·0.8/(0.15·0.8+0.85·0.2)=12/29≈0.414. |
| new-G01 | Spam posterior: 0.3·0.6/(0.3·0.6+0.7·0.1)=0.72. |
| new-G03 | Biased-coin posterior: (0.7⁵·0.3)/(0.7⁵·0.3+0.5⁶)≈0.763. |
| new-G02 | Two conditionally independent witnesses multiply prior odds 1:4 by 4², giving posterior 4/5. |
| legacy-355 | Beta(9,5) predictive success probability is the posterior mean 9/14. |
| new-G05 | Beta(2,3) prior plus four successes and one failure gives Beta(6,4), mean 0.6. |
| new-R05 | Uniform prior plus five failures gives Beta(1,6), mean 1/7. |
| new-R06 | Posterior precision 1/4+1 gives posterior variance 4/5=0.8. |
| legacy-356 | Integrating over uncertain shared p induces positive predictive dependence and extra beta-binomial variance. |
| new-N04 | Three positives multiply prior odds 1:99 by 9³; posterior is 729/828=81/92≈0.880. |
| new-K15 | Beta(4,1) posterior gives two-step predictive probability E[p²]=4/6=2/3, not (E[p])². |
| new-G06 | Normal posterior mean is (0·1/4+3·1)/(1/4+1)=2.4. |
| new-G07 | Gamma(2,1) prior plus eight counts over two unit intervals gives Gamma(10,3), mean 10/3. |

**Updated targeted audit total: 84 questions across seven complete lesson banks.** This is still not a full-bank cold-solve of all 638 active items.


## 7. Occupancy and coupon collection — 19/19

| Source | Independent derivation / result |
|---|---|
| occupancy-q3 | Birthday collision at 23 people is about 0.507, just over one half. |
| occupancy-b05 | Four independent birthdays: 1−(365·364·363·362)/365⁴≈0.016356. |
| occupancy-b06 | Five balls avoid a fixed bin with probability (2/3)⁵=32/243≈0.131687. |
| coupon-collector-b04 | Five equally likely coupon types: 5H₅=137/12≈11.416667. |
| coupon-collector-b05 | The stated upper bound is 10e⁻⁵≈0.067379. |
| coupon-collector-b06 | Two types remain among six; expected additional waits are 6/2+6/1=9. |
| new-P19 | Expected matching pairs among 23 people: C(23,2)/365=253/365≈0.693. |
| new-N11 | Expected empty bins: 5(4/5)⁵≈1.6384. |
| new-F12 | Expected rolls to see all six die faces: 6H₆≈14.7. |
| new-F13 | Two independent deck orderings have a matching card at some position with probability 1−D₅₂/52!≈1−e⁻¹≈0.632. |
| legacy-211 | Four draws from three equiprobable categories: (3⁴−3·2⁴+3)/3⁴=4/9. |
| occupancy-b07 | Five balls into three bins, no bin empty: (3⁵−3·2⁵+3)/3⁵=50/81. |
| occupancy-b08 | Four balls into three bins, exactly one empty: 3(2⁴−2)/3⁴=14/27. |
| occupancy-b09 | Statements A, C and D are true; 23-person collision exceeds one half, the exponential approximation is valid for small n, and 366 people force a match. |
| coupon-collector-b07 | Three types and three draws: P(T>3)=1−3!/3³=7/9. |
| coupon-collector-b08 | Four types and four draws: P(T>4)=1−4!/4⁴=29/32. |
| coupon-collector-b09 | E[T]=nHₙ; the final stage has mean n; stage waits increase; growth is n log n, not linear. |
| new-F27 | Expected first-collision index is Σₖ₌₀³⁶⁵∏ⱼ₌₀ᵏ⁻¹(365−j)/365≈24.6166. |
| new-K17 | Non-uniform coupon expectation by inclusion–exclusion: 2+3+6−6/5−3/2−2+1=7.3. |

**Updated targeted audit total: 103 questions across eight complete lesson banks.** The new regression test independently checks the numeric targets, keyed choices, multi-select sets, the exact birthday collision-time expectation and the non-uniform coupon-collector expectation.


## 8. Counting and arrangements — 12/12

| Source | Independent derivation / result |
|---|---|
| E24 | Three distinct letters from four, with repetition otherwise allowed: 4·3·2/4³=3/8. |
| new-C01 | Distinct letters followed by distinct digits: 26·25·24·10·9=1,404,000. |
| new-C02 | Treat Ann and Bob as a block: 4!·2=48. |
| new-C03 | Four-digit no-repeat PIN with nonzero first digit: 9·9·8·7=4,536. |
| E69 | Two specified books adjacent in a row of four: 2/4=1/2. |
| E45 | Symmetry between A ahead of B and B ahead of A gives 1/2. |
| M23 | Two specified people adjacent at an eight-seat round table: 2/7. |
| M24 | Four-hat derangement probability D₄/4!=9/24=3/8. |
| priority-count-01 | Six-person circle, two specified not adjacent: (6−1)!−2(6−2)!=120−48=72. |
| priority-count-02 | Four-digit even code: last digit 0 gives 9·8·7=504; last digit 2,4,6,8 gives 4·8·8·7=1,792; total 2,296. |
| priority-count-03 | Committee includes A or B: 1−C(6,3)/C(8,3)=9/14. |
| priority-count-04 | Given first letter L in LEVEL, the remaining L is equally likely in four positions; probability last is L equals 1/4. |

**Updated targeted audit total: 115 questions across nine complete lesson banks.** The added source-ID regression test pins all 12 keys and the principal counting identities.


## 9. Combinations and card counting — 9/9

| Source | Independent derivation / result |
|---|---|
| E67 | Given the first card, 12 of 51 remaining cards share its suit: 12/51=4/17. |
| E66 | Exactly one red: C(3,1)C(2,1)/C(5,2)=3/5. |
| new-CB1 | Exclude committees containing both Ann and Bob: C(8,3)−6=50. |
| M8 | Exactly two aces: C(4,2)C(48,3)/C(52,5)≈0.0399. |
| M32 | All five ranks distinct, allowing straights/flushes: C(13,5)4⁵/C(52,5)≈0.5071. |
| M33 | At least one lottery match: 1−C(43,6)/C(49,6)≈0.564. |
| M37 | Strictly increasing three dice: C(6,3)/6³=5/54. |
| new-CB2 | Exactly two hearts: C(13,2)C(39,3)/C(52,5)≈0.274. |
| new-CB3 | Four cards all different suits: 13⁴/C(52,4)≈0.1055. |

**Updated targeted audit total: 124 questions across ten complete lesson banks.** The new regression test independently checks every keyed answer and the underlying combination/probability calculations.


## 10. Probability counting — 12/12

| Source | Independent derivation / result |
|---|---|
| E40 | At least one six in four rolls: 1−(5/6)⁴≈0.5177. |
| M22 | At least two matching dice: 1−(6·5·4)/6³=4/9. |
| M26 | A needs one win and B needs two: A wins immediately or after B's first win, giving 1/2+1/4=3/4. |
| M50 | Smallest n with 1−(5/6)ⁿ>1/2 is n=4. |
| new-F11 | One die four times wins with 1−(5/6)⁴≈0.5177; two dice 24 times wins with 1−(35/36)²⁴≈0.4914. |
| new-F32 | Repeated rolls stop on 6 or 7; 7 wins with 6/(6+5)=6/11. |
| new-N34 | Non-transitive dice: each pairwise win count is 20/36=5/9 despite equal means. |
| new-F20 | As N→∞, coprimality probability is ∏ₚ(1−p⁻²)=1/ζ(2)=6/π²≈0.608. |
| priority-pcount-01 | Length-four coin strings with no consecutive heads: 8/16=1/2. |
| priority-pcount-02 | Exactly two evens among three draws: C(5,2)C(5,1)/C(10,3)=5/12. |
| priority-pcount-03 | Repeated 7-or-11 game: 7 appears first with 6/(6+2)=3/4. |
| priority-pcount-04 | Conditional on at least one head in four tosses, first toss H occurs in 8 of 15 eligible strings: 8/15. |

**Updated targeted audit total: 136 questions across eleven complete lesson banks.** Source-ID regression tests now pin the complete lesson's answer keys and independent probability calculations.


## 11. Probability axioms and countable additivity — 12/12

| Source | Independent derivation / result |
|---|---|
| E15 | The assignment P(A∩B)=0.6>P(A)=0.5 violates monotonicity. The other three assignments satisfy the event bounds and are realisable. |
| new-Z02 | Only (0.6,0.3,0.1) is nonnegative and sums to one. |
| E27 | A nonempty event may have probability zero; a singleton under a continuous distribution is the standard example. |
| M27 | First six on an even roll: Σₖ≥1(1/6)(5/6)^(2k−1)=5/11. |
| M29 | A starts and wins on tosses 1,3,5,…: (1/2)Σₖ≥0(1/4)^k=2/3. |
| M44 | If every singleton in Ω=ℕ has probability zero, countable additivity forces P(Ω)=ΣₙP({n})=0, contradicting P(Ω)=1. This replaced a third near-duplicate geometric-series exercise. |
| new-Z01 | P(X even)=Σₖ≥1 2^(−2k)=(1/4)/(1−1/4)=1/3. |
| new-Z03 | Fréchet bounds give max(0,0.6+0.7−1)≤P(A∩B)≤min(0.6,0.7), i.e. [0.3,0.6]; 0.2 is impossible. |
| priority-axioms-01 | The same lower bound rules out intersection 0.2 when marginals are 0.7 and 0.6. |
| priority-axioms-02 | Countable additivity gives Σₙ≥1 2⁻ⁿ=1 for the disjoint union. |
| priority-axioms-03 | P(A∪B)=1.1 is impossible because every event probability lies in [0,1]. |
| priority-axioms-04 | A nonempty null event is possible in a continuous model; every subset of it is also null by monotonicity. |

**Updated targeted audit total: 148 questions across twelve complete lesson banks.** The source-ID regression test pins all twelve answer keys and checks the main probability identities. The M44 replacement improves cognitive variety by testing countable additivity rather than another geometric-series calculation.


## 12. Equally likely outcomes — 13/13

| Source | Independent derivation / result |
|---|---|
| E97 | Complement of three heads: 1−1/8=7/8. |
| E44 | Fix the first birthday; the second matches with probability 1/365. |
| M36 | Both dice are at least 3: 4²/6²=4/9. |
| E64 | By symmetry, among non-ties (30 ordered pairs), 15 have the second die larger: 15/36=5/12. |
| E94 | Multiples of 5 or 7 from 10 to 99: (18+13−2)/90=29/90. |
| repair-143 | Sums 7 and 11 have 6+2=8 ordered pairs: 8/36=2/9. |
| M34 | Exactly 27 ordered triples sum to 10: 27/216=1/8. |
| M35 | Maximum exactly 4: (4³−3³)/6³=37/216. |
| M38 | For each b=1,…,6, count (a,c) with 4ac≤b²; counts 0+1+3+8+14+17=43, hence 43/216. |
| M39 | Prime sums occur in 1+2+4+6+2=15 ordered pairs: 15/36=5/12. |
| M40 | Given non-ties, 8 of the 30 ordered pairs differ by 2: 8/30=4/15. The exercise was upgraded from an unconditional count to test correct conditioning. |
| M49 | (a−1)(b−1)≤1 gives 12 ordered pairs: 12/36=1/3. |
| legacy-114 | Sums are not equiprobable because their fibres in the 36 ordered-pair sample space have different sizes. |

**Updated targeted audit total: 161 questions across thirteen complete lesson banks.** The new source-ID test checks all 13 keyed answers and principal counting identities.


## 13. Exhaustive partitions and total probability — 12/12

| Source | Independent derivation / result |
|---|---|
| E53 | Disjoint partition pieces give P(B)=ΣᵢP(B∩Aᵢ)=0.1+0.25+0.15=0.5. |
| E52 | The remaining partition cell has mass 1−0.2−0.5=0.3. |
| new-X02 | Only {{1,2},{3,4},{5,6}} is pairwise disjoint and exhaustive on a die. |
| new-X01 | Total probability: 0.5(0.2)+0.3(0.5)+0.2(0.9)=0.43. |
| new-X03 | Urn A is selected with probability 1/3 and B with 2/3; red probability is (1/3)(3/4)+(2/3)(1/4)=5/12. |
| priority-part-01 | Weighted event probability: 0.2(0.1)+0.3(0.4)+0.5(0.8)=0.54. |
| priority-part-02 | Defective joint masses are 0.006, 0.006 and 0.005; lines 1 and 2 tie as most likely after observing a defect. |
| priority-part-03 | The three die-event cells already are disjoint and exhaustive; no independence or equal-mass condition is needed. |
| priority-part-04 | Conditional rates must be weighted: 0.7(0.2)+0.3(0.8)=0.38, not added directly. |
| priority-part-05 | The level sets {X=0},{X=1},{X=2} partition Ω because X takes exactly one of those values on every outcome. |
| priority-part-06 | P(international|late)=0.3(0.10)/[0.7(0.04)+0.3(0.10)]=15/29. |
| priority-part-07 | Disjointness without exhaustiveness leaves complement mass 1−0.92=0.08. |

**Updated targeted audit total: 173 questions across fourteen complete lesson banks.** The new regression test pins all twelve keys and checks the weighted sums and posterior calculation.


## 14. Mutually exclusive events and independence — 12/12

| Source | Independent derivation / result |
|---|---|
| E31 | For disjoint A,B, P(neither)=1−P(A)−P(B)=0.1. |
| new-ME1 | With P(B)>0, disjointness gives P(A|B)=P(A∩B)/P(B)=0. |
| new-ME3 | P(A∩B)=0.5+0.3−0.8=0, so events are exclusive but not independent because P(A)P(B)=0.15. |
| M4 | Pairwise disjointness implies empty triple intersection and finite additivity; empty triple intersection alone does not imply pairwise disjointness. |
| priority-me-01 | Disjoint positive-probability events cannot be independent: 0=P(A∩B)≠P(A)P(B)=0.12. |
| priority-me-02 | P(A∩B)=0.4+0.5−0.7=0.2=P(A)P(B), so events are independent but not disjoint. |
| priority-me-03 | Disjointness makes the union probability 0.9; none occurs with probability 0.1. |
| priority-me-04 | Conditional on A∪B, P(A)=0.25/0.75=1/3. |
| priority-me-05 | A is disjoint from B and C, but B,C overlap; the triple intersection is empty, so inclusion–exclusion must subtract P(B∩C). |
| priority-me-06 | Three-event inclusion–exclusion: 3(1/2)−3(1/4)+0=3/4. This replaces a repeated empty-triple-intersection conceptual check with a calculation that requires all pairwise corrections. |
| priority-me-07 | Since P(A)>0 and A∩B=∅, P(B|A)=0. The reverse conditional may be undefined if P(B)=0. |
| priority-me-08 | The defect categories are disjoint but not exhaustive; complement probability is 1−(0.08+0.05+0.02)=0.85. |

**Updated targeted audit total: 185 questions across fifteen complete lesson banks.** A dedicated regression test pins all twelve answer keys and checks the independence, conditional-probability and inclusion–exclusion identities.


## 15. Set theory and generated σ-algebras — 12/12

| Source | Independent derivation / result |
|---|---|
| new-R47 | Choose which of 1,2 is included (2 choices), then any subset of the other three elements: 2·2³=16. |
| M2 | The intersection of σ-algebras on the same Ω is a σ-algebra: Ω is common, and complements/countable unions of common members remain common. |
| M1 | Of the four displayed families, only {∅,{1,2},{3,4},Ω} is closed under complements and unions. |
| M3 | Disjointification gives A₃\(A₁∪A₂)={4}. |
| new-R46 | Unordered split of four elements into two nonempty blocks: (2⁴−2)/2=7. |
| priority-set-01 | The two generators produce four membership atoms; all 2⁴=16 unions form the generated σ-algebra. |
| priority-set-02 | The complement of {1} is {2,3,4}, absent from the proposed family; hence it is not a σ-algebra. |
| priority-set-03 | A countable union of countable sets is countable by enumerating pairs of indices. |
| priority-set-04 | One binary observation generates {∅,Ω,{X≤0},{X>0}}, with coincidences possible in degenerate cases. |
| priority-set-05 | Containing Ω and being closed under complements and countable unions are the σ-algebra axioms. |
| priority-set-06 | Three nonempty atoms generate all 2³=8 unions. |
| priority-set-07 | The uncountable union ⋃ₓ∈ℝ{x}=ℝ is uncountable; countability of a union requires a countable index set in the theorem used above. |

**Updated targeted audit total: 197 questions across sixteen complete lesson banks.** Two repetitive patterns were diversified: counting unions of three atoms became the intersection theorem for σ-algebras, and a countable-union-of-finite-sets repetition became a counterexample showing why the index set must be countable.


## 16. Geometric probability — 13/13

| Source | Independent derivation / result |
|---|---|
| E81 | The diagonal x+y=1 bisects the unit square: probability 1/2. |
| E82 | Area ratio for radius 1 inside radius 2: 1²/2²=1/4. |
| E78 | Uniform interval probability is its length: 0.7−0.2=0.5. |
| M9 | The complement is the central square of side 1/2 and area 1/4; boundary-strip probability is 3/4. |
| M10 | The corner triangle for x+y>1.5 has legs 1/2, so area 1/8. |
| M11 | Breakpoint U gives min(U,1−U)<1/4 iff U<1/4 or U>3/4, total probability 1/2. |
| M12 | The three pieces form a triangle iff each is shorter than 1/2; the three disjoint failure regions each have probability 1/4, leaving 1/4. |
| M21 | Under the stated uniform-midpoint model, chord length >√3 iff midpoint radius <1/2; area ratio 1/4. |
| new-N30 | The two excluded corner triangles each have area (3/4)²/2; hence P(|X−Y|<1/4)=1−9/16=7/16. |
| legacy-163 | Bertrand's paradox reflects different probability measures induced by different random-chord procedures. |
| new-F01 | Buffon's needle: P(crossing)=2ℓ/(πd)=1/π≈0.3183 for ℓ=1,d=2. |
| new-F09 | Three random circle points contain the centre unless all lie in a semicircle; miss probability 3/4, so contain probability 1/4. |
| new-K32 | Five random circle points lie in some semicircle with probability n/2^(n−1)=5/16. |

**Updated targeted audit total: 210 questions across seventeen complete lesson banks.** The new regression test pins all thirteen keys and checks the geometric areas and Buffon/circle formulas.


## 17. Multinomial counting and category counts — 7/7

| Source | Independent derivation / result |
|---|---|
| new-U01 | Labelled teams of sizes 3,3,2: 8!/(3!3!2!)=560. |
| new-U03 | Distinct strings with multiplicities 2,3,5: 10!/(2!3!5!)=2,520. |
| new-W07 | MISSISSIPPI arrangements: 11!/(4!4!2!)=34,650. |
| M25 | BOOK has 12 distinct arrangements; 6 begin with O, so probability 1/2. |
| new-U02 | Six rolls show each face once in 6!/6⁶=720/46,656≈0.01543. |
| new-W06 | Replaced a second repeated occupancy calculation with Cov(N₁,N₂) for 12 die rolls. Per-roll covariance is −1/36; independence across rolls gives −12/36=−1/3. |
| new-W08 | Multinomial probability 6!/(2!2!2!)·(1/6)²(1/6)²(4/6)²=1,440/46,656≈0.03086. |

**Updated targeted audit total: 217 questions across eighteen complete lesson banks.** The covariance replacement adds a genuinely different multinomial concept instead of repeating the equal-frequency count.


## 18. Probability bounds and symmetric differences — 12/12

| Source | Independent derivation / result |
|---|---|
| E73 | Union bound: P(⋃Aᵢ)≤ΣP(Aᵢ)=0.5. |
| M16 | P(A∩B)=0.3; symmetric difference probability is P(A∪B)−P(A∩B)=0.5. |
| E32 | Fréchet lower bound: P(A∩B)≥0.7+0.6−1=0.3. |
| M5 | Three-event inclusion–exclusion gives 1.5−3(0.2)+0.1=1.0. |
| M6 | Exactly one of three events: ΣP(Aᵢ)−2ΣP(Aᵢ∩Aⱼ)+3P(A∩B∩C)=1.5−1.2+0.3=0.6. |
| M7 | Four events each have complement probability 0.05; P(⋂Aᵢ)≥1−4(0.05)=0.8, sharp when complements are disjoint. |
| M28 | Union-bound equality holds iff pairwise intersections are null (equivalently, the events are pairwise disjoint almost surely). |
| M30 | Second Bonferroni lower bound: 5(0.2)−10(0.02)=0.8. |
| M31 | Replaced a duplicate Fréchet-intersection minimum drill: x=P(A∩B)∈[0.5,0.7], so P(A△B)=1.5−2x has sharp range [0.1,0.5]. |
| M41 | For three events, P(⋂Aᵢ)≥1−ΣP(Aᵢᶜ)=2.3−2=0.3; the bound is sharp. |
| M47 | P(A∪B) lies in [max(0.4,0.3),0.4+0.3]=[0.4,0.7], so 0.75 is impossible. |
| M48 | All four universal statements are checked; (IV) fails, e.g. A=B with P(A)=1/2 gives 1/2≤1/4, false. |

**Updated targeted audit total: 229 questions across nineteen complete lesson banks.** The M31 change removes a duplicated lower-bound exercise and adds the sharp symmetric-difference range, derived from the Fréchet bounds.


## 19. Sample spaces and equally likely elementary outcomes — 9/9

| Source | Independent derivation / result |
|---|---|
| E89 | The unordered multiset {HT} represents two equally likely ordered toss sequences, HT and TH; probability 2/4=1/2. |
| E7 | Six ordered dice pairs sum to 7. |
| new-S01 | Exactly two heads among three fair tosses: C(3,2)/2³=3/8. |
| new-S02 | Six doubles among 36 ordered outcomes: 1/6. |
| new-S03 | Complement of all boys: 1−(1/2)³=7/8. |
| new-S04 | With replacement, the second card matches the first rank with probability 4/52=1/13. |
| E2 | The waiting-time sample space is positive integers together with ∞; the infinite-wait outcome has probability zero but belongs to the abstract sample space. |
| E34 | Elementary ordered pairs are equiprobable; sum 2 has 1/36 while sum 7 has 6/36. |
| M42 | The coarse partition {same,different} cannot distinguish the sum-7 subset inside “different”; the sample space is insufficient for that event. |

**Updated targeted audit total: 238 questions across twenty complete lesson banks.** The regression test pins all nine keys and the relevant elementary-outcome counts.


## 20. Discrete distributions and stochastic order — 9/9

| Source | Independent derivation / result |
|---|---|
| ch5-transform-many-to-one | Y=1 for X∈{1,3}; probability 0.2+0.3=0.5. |
| new-K29 | By head-tail symmetry, P(H>50)=[1−P(H=50)]/2≈0.4602. |
| ch5-discrete-hazard | h(2)=P(T=2|T≥2)=[S(1)−S(2)]/S(1)=0.18/0.9=0.2. |
| ch5-var-quantile | F(0)=0.90<0.95≤F(1)=0.96, so the 95% quantile is 1. |
| ch5-stochastic-order | The shifted support gives F_X(x)≤F_Y(x) for every x; X first-order stochastically dominates Y. |
| ch5-uniform-residue | Conditional on Y, exactly one of five equally likely residues of X makes X+Y≡0 mod 5; probability 1/5. |
| ch5-records | Unsigned Stirling number c(4,2)=11 counts permutations with two left-to-right records; probability 11/24. |
| ch5-distinct-dice | Exactly two distinct faces: 6 choices for the repeated face, 5 for the singleton, 3 singleton positions; 90/216=5/12. |
| new-F50 | Comparing Ali's first ten tosses with Bob's ten gives symmetric lead/tie cases; Ali's eleventh toss converts half the tie cases to wins, yielding exactly 1/2. |

**Updated targeted audit total: 247 questions across twenty-one complete lesson banks.** The new test pins all nine answer keys and checks the discrete hazard, stochastic-order and counting identities.


## 21. Discrete distribution laws and mixtures — 12/12

| Source | Independent derivation / result |
|---|---|
| new-G09 | Geometric memorylessness after four failures leaves three independent future failures: 0.8³=0.512. |
| new-V06 | Binomial tail: P(X≥2)=1−0.7¹⁰−10(0.3)(0.7⁹)≈0.8507. |
| new-V07 | Poisson(λ=2) approximation gives P(N=3)=e⁻²2³/3!≈0.1804; exact binomial is about 0.1805. |
| new-V08 | Ten failures in a row with failure probability 0.9: 0.9¹⁰≈0.3487. |
| new-M03 | Hypergeometric variance: 10(1/4)(3/4)(42/51)≈1.5441. |
| new-G10 | Poisson mixture zero mass: [e⁻²+e⁻⁶]/2≈0.068907; averaging the rates first would incorrectly give e⁻⁴. |
| new-G11 | For independent Geom(1/2) variables, P(X=Y)=Σₖ≥1(1/4)ᵏ=1/3. |
| new-G12 | P(min(X,Y)>k)=(1/4)ᵏ, so min is Geom(3/4) with mean 4/3. |
| priority-dist-01 | Total variance of the Poisson(2)/Poisson(6) mixture is E[λ]+Var(λ)=4+4=8. |
| priority-dist-02 | General memorylessness: P(G>m+n|G>m)=(1−p)ⁿ, obtained by dividing the geometric tail probabilities. This replaces a near-duplicate numeric memorylessness drill with the general identity. |
| priority-dist-03 | Fixed-size sampling without replacement gives the exact Hypergeometric(52,4,8) model. |
| priority-dist-04 | Chebyshev: P(|X−4|≥6)≤9/36=1/4; no normality or nonnegativity follows from the two moments. |

**Updated targeted audit total: 259 questions across twenty-two complete lesson banks.** The geometric memoryless item was generalised to its conditional-tail identity; regression checks include mixture laws, hypergeometric variance and the key distributional calculations.


## 22. Negative-binomial waiting times — 12/12

| Source | Independent derivation / result |
|---|---|
| new-G13 | Third success on trial 7: C(6,2)(0.4)³(0.6)⁴≈0.124416. |
| new-G14 | Expected failures before four successes at p=0.25: r(1−p)/p=12. |
| new-G16 | Two independent Geom(1/2) waits sum to the second-success time; P(X+Y=5)=C(4,1)/2⁵=1/8. |
| new-V09 | Second success on trial 6: C(5,1)(0.3)²(0.7)⁴≈0.108045. |
| new-R32 | Variance of failures before three successes at p=1/2: r(1−p)/p²=6. |
| legacy-395 | Second success on trial 4 at p=0.4: C(3,1)(0.4)²(0.6)²=0.1728. |
| new-M04 | Waiting for three sixes is a sum of three Geom(1/6) variables; variance=3(5/6)/(1/6)²=90. |
| new-R33 | Third head by toss 5 is Binomial(5,1/2)≥3, probability (10+5+1)/32=1/2. |
| priority-negbin-01 | Replaced another exact-success-time drill with P(T₄≤8)=P(Binomial(8,0.3)≥4), the negative-binomial/binomial CDF identity. |
| priority-negbin-02 | Sequential geometric stages have expected waits 2 and 4; total expected wait is 6 by linearity. |
| priority-negbin-03 | After four tails, three heads remain; memorylessness gives expected additional wait 3/(1/2)=6. |
| priority-negbin-04 | The sum of two independent Geom(p) waiting times is the waiting time to the second success, i.e. a negative-binomial variable. |

**Updated targeted audit total: 271 questions across twenty-three complete lesson banks.** The priority-negbin-01 revision reduces repetition by testing the general binomial/negative-binomial event equivalence rather than another exact endpoint probability.


## 23. Continuous random variables — 9/9

The nine active items in the `continuous-rv` bank were solved directly from their stated densities and distributional assumptions. The derivations below do not use the stored answer index.

| Source | Independent derivation / result |
|---|---|
| `new-R09` | Normalisation is already built into the density. \(E[X]=\int_0^1 2x(1-x)\,dx=2(1/2-1/3)=1/3\). |
| `new-M05` | For a standard normal, integration by parts gives \(E[Z^{2k}]=(2k-1)E[Z^{2k-2}]\); hence \(E[Z^6]=5\cdot3\cdot1=15\). |
| `new-M16` | For \(Y=X^2\), \(F_Y(y)=P(X\le\sqrt y)=\sqrt y\) on \((0,1)\), so \(f_Y(y)=1/(2\sqrt y)\) and \(f_Y(1/9)=3/2\). |
| `new-G22` | Exponential survival gives \(P(X>1\mid X>1/2)=e^{-2(1-1/2)}=e^{-1}\approx0.3679\). |
| `new-G23` | The median solves \(e^{-2m}=1/2\), hence \(m=(\log2)/2\approx0.3466\). |
| `new-R10` | \(P(X>Y)=\int_0^\infty e^{-x}(1-e^{-3x})\,dx=1-1/4=3/4\), for independent rates 1 and 3 respectively. |
| `legacy-401` | Normalisation gives \(c\int_0^2x\,dx=1\), so \(c=1/2\); then \(P(X>1)=\int_1^2x/2\,dx=3/4\). |
| `new-G21` | \(E[(1+X)^{-1}]=\int_0^1(1+x)^{-1}\,dx=\log2\). Strict convexity also gives the check \(\log2>1/(1+E[X])=2/3\). |
| `new-G24` | \(E[X]=3/4\), \(E[X^2]=3/5\), so \(\operatorname{Var}(X)=3/5-9/16=3/80=0.0375\). |

**Result:** 9/9 answer keys and principal calculations agree with independent derivations.

### Demand and distractor observations

A provisional primary-demand classification for this nine-item bank is: 2 routine foundations, 5 multi-step/application calculations, 1 unfamiliar transfer (using convexity/Jensen as an independent check), and 1 conceptual distributional-moment identity. This is a local classification only; it must not be extrapolated to the full Probability bank.

The four options in each item are numerically distinct. The distractors generally correspond to identifiable errors (wrong moment, omitted Jacobian, wrong tail, wrong rate, confusing density height with probability, plug-in expectation, or confusing second moment with variance). Several items nevertheless remain routine calculation checks rather than deep reasoning problems; correct keys and plausible distractors do not make them advanced. The bank still needs the course-wide demand audit and a decision about whether each routine item earns its place as a necessary scaffold.

**Updated targeted audit total: 280 questions across twenty-four complete lesson banks.** This count is a targeted cold-solve record, not a full-bank verification: Probability still has 638 active questions across 63 lessons, and 358 active questions remain outside this audit.


## 24. Random variables and expectation — 9/9

The nine active `random-variables` items were independently solved from their probability models. The checks include finite-support expectations, indicator linearity, a capped geometric payoff, optimal stopping, record indicators and a renewal-style threshold recurrence.

| Source | Independent derivation / result |
|---|---|
| `new-R39` | \(E[X]=\sum_{k=1}^5 k(k/15)=55/15=11/3\approx3.667\). The probabilities sum to one because \(\sum_{k=1}^5k=15\). |
| `ch5-indicator-portfolio` | Write the default count as \(D=\sum_{i=1}^{20}I_i\). Linearity gives \(E[D]=\sum_iE[I_i]=20(0.02)=0.4\); independence is not needed for this expectation. |
| `new-N36` | For \(k=0,\ldots,9\), each uncapped contribution is \(2^k2^{-(k+1)}=1/2\), totalling 5. The tail \(k\ge10\) pays 1024 with probability \(2^{-10}\), adding 1. Total expected payoff: 6. |
| `new-N37` | \(E[X]=0(0.2)+1(0.5)+2(0.3)=1.1\). |
| `new-G18` | There are ten unordered pairs; each pair matches with probability \(1/6\). Linearity gives expected matching-pair count \(10/6=5/3\), without requiring pair-match indicators to be independent. |
| `new-N38` | Backward induction: with one roll left the value is \(3.5\); with two it is \((4+5+6)/6+(3/6)(3.5)=4.25\). With three, stop on 5 or 6, giving \((5+6)/6+(4/6)(4.25)=14/3\approx4.667\). |
| `new-F14` | \(E[X]=-0.2+0.6=0.4\), \(E[X^2]=0.2+1.2=1.4\), so \(\operatorname{Var}(X)=1.4-0.4^2=1.24\). |
| `new-R40` | For iid continuous observations, each of the first \(k\) observations is equally likely to be their maximum, so \(P(I_k=1)=1/k\). Thus \(E[R_{100}]=\sum_{k=1}^{100}1/k=H_{100}\approx5.1874\). Continuity removes tie ambiguity. |
| `new-N39` | Let \(f(s)\) be the expected additional rolls from total \(s\), with \(f(s)=0\) for \(s\ge7\). The recurrence \(f(s)=1+\frac16\sum_{j=1}^6f(s+j)\) gives successively \(f(6)=1\), \(f(5)=7/6\), …, \(f(0)=(7/6)^6\approx2.5216\). |

**Result:** 9/9 keyed answers agree with independent calculations.

### Demand and wording observations

A provisional classification is 2 routine foundations, 6 multi-step calculations/reasoning items, and 1 unfamiliar application (the record-count expectation). The bank uses several distinct ideas—indicator linearity, a capped heavy-tail payoff, optimal stopping, record indicators and a finite-state recurrence—but it contains no proof or counterexample item. Those reasoning modes must be supplied elsewhere in the course rather than inferred from difficulty labels.

The optimal-stopping item is well-posed because the decision is made after observing each roll and the horizon is fixed at three. The record-count result depends on iid observations from a continuous common distribution; the prompt states these assumptions. The threshold recurrence uses the exact integer stopping boundary (total at least 7), and its terminal condition is explicit.

**Updated targeted audit total: 289 questions across twenty-five complete lesson banks.** This remains targeted coverage: 349 of the 638 active Probability questions are not yet in this cold-solve audit.


## 27 December extension: random variables and discrete distributions

**Scope:** the three published lesson banks `random-variables`, `distributions`, and `discrete-distributions`. The current active set contains 30 questions: 9, 12, and 9 respectively. The former `distributions:9` item remains in the historical catalogue but is archived; its replacement is appended as `distributions:12`. Each active prompt was solved independently from its stated assumptions, without using the keyed answer as the derivation.

| Stable key | Independent result |
|---|---|
| `random-variables:0` | Weighted support gives \(E[X]=\sum_{k=1}^5 k^2/15=55/15=11/3\). |
| `random-variables:1` | Write defaults as a sum of indicators: \(E[N]=20(0.02)=0.4\); independence is not needed for this expectation. |
| `random-variables:2` | Each uncapped value \(k=0,\ldots,9\) contributes \(1/2\), totaling 5; the cap event has probability \(2^{-10}\) and pays 1024, adding 1. Total 6. |
| `random-variables:3` | \(E[X]=0(0.2)+1(0.5)+2(0.3)=1.1\). This is a routine expectation item and overlaps conceptually with key :0. |
| `random-variables:4` | Sum 10 pair indicators, each with probability \(1/6\): expected matching pairs \(10/6=5/3\). |
| `random-variables:5` | Backward induction: two-roll value is 4.25; with three rolls stop only on 5 or 6, giving \((5+6)/6+(4/6)(4.25)=14/3\). |
| `random-variables:6` | \(E[X]=0.4\), \(E[X^2]=1.4\); variance is \(1.4-0.4^2=1.24\). |
| `random-variables:7` | The probability that position \(k\) is a record is \(1/k\) by exchangeability; expectation is \(H_{100}\approx5.187\). |
| `random-variables:8` | The recurrence is \(f(s)=1+\frac16\sum_{j=1}^6f(s+j)\), with \(f(s)=0\) for \(s\ge7\). Backward induction yields \(f(0)=(7/6)^6\approx2.522\). |
| `distributions:0` | Geometric memorylessness gives \(P(T>7\mid T>4)=0.8^3=0.512\). |
| `distributions:1` | Binomial complement: \(1-0.7^{10}-10(0.3)0.7^9\approx0.851\). |
| `distributions:2` | Poisson approximation has \(\lambda=2\); \(P(N=3)=e^{-2}2^3/3!\approx0.180\). |
| `distributions:3` | Ten independent failures have probability \(0.9^{10}\approx0.349\). |
| `distributions:4` | Hypergeometric variance is \(10(1/4)(3/4)(42/51)\approx1.544\); the finite-population correction applies to variance. |
| `distributions:5` | Mixture zero mass is \((e^{-2}+e^{-6})/2\approx0.0689\); replacing the mixture by a Poisson with mean 4 is invalid. |
| `distributions:6` | \(P(X=Y)=\sum_{k\ge1}(1/2)^{2k}=1/3\). |
| `distributions:7` | \(P(\min(X,Y)>k)=4^{-k}\), so the minimum is geometric with success probability \(3/4\) and mean \(4/3\). |
| `distributions:8` | Total variance is within-component variance 4 plus between-component variance 4, giving 8. |
| `distributions:10` | Sampling eight cards without replacement gives the exact hypergeometric model with population 52, four successes and sample size eight. |
| `distributions:11` | Chebyshev gives \(P(|X-4|\ge6)\le9/36=1/4\); no exact tail or distributional form follows from two moments. |
| `distributions:12` | After two non-occurrences, posterior regime-A weight is \((3/4)^2/[(3/4)^2+(1/4)^2]=9/10\); predictive non-occurrence probability is \((9/10)(3/4)+(1/10)(1/4)=7/10\). |
| `discrete-distributions:0` | The many-to-one map has preimage \(X\in\{1,3\}\), so probability is \(0.2+0.3=0.5\). |
| `discrete-distributions:1` | By symmetry, strict-majority probability is \([1-P(H=50)]/2\approx0.460\). |
| `discrete-distributions:2` | Discrete hazard at time 2 is \([S(1)-S(2)]/S(1)=(0.9-0.72)/0.9=0.2\). |
| `discrete-distributions:3` | Since \(F(0)=0.90<0.95\) and \(F(1)=0.96\), the stated left quantile is 1. |
| `discrete-distributions:4` | At every threshold the CDF of the uniform variable on \(\{2,3,4\}\) is no greater than that on \(\{1,2,3\}\); the former first-order stochastically dominates the latter. |
| `discrete-distributions:5` | Conditional on any integer value of \(Y\), adding it modulo 5 permutes the five equally likely residues of \(X\); probability is \(1/5\). |
| `discrete-distributions:6` | The record-count distribution for a uniform permutation of four elements has unsigned Stirling counts \((6,11,6,1)\); exactly two records has probability \(11/24\). |
| `discrete-distributions:7` | Choose repeated face, singleton face and singleton position: \(6\cdot5\cdot3/6^3=5/12\). |
| `discrete-distributions:8` | Let \(A,B\) be the first ten head counts. Symmetry gives \(P(A>B)=P(A<B)\); the eleventh coin turns a tie into a win with probability 1/2, so \(P(A+H>B)=P(A>B)+P(A=B)/2=1/2\). |

### Quality observations from this batch

- The active bank contains a few routine expectation calculations: `random-variables:0` and `:3` both ask for a finite-support expectation. They are mathematically valid, but the latter is a low-demand repetition and should be considered for replacement in a later quality pass rather than defended by the target question count.
- `distributions:0` and the archived `distributions:9` both tested geometric memorylessness. The applied conditional-tail item is retained; the bare symbolic restatement was archived and replaced by `distributions:12`, which tests posterior selection in a persistent latent-regime mixture.
- The rest of the reviewed set spans indicator linearity, optimal stopping by backward induction, record indicators, renewal-style hitting-time recurrences, finite-population correction, mixture variance, stochastic order, modular invariance, and discrete hazard/quantile interpretation.
- This is an answer-key cold-solve for this 30-item active slice, not a full distractor audit or a certification of the complete Probability bank. The duplicate expectation pair is an explicit remaining quality issue.


### Cumulative cold-solve coverage after this extension

The earlier 289-question total already included the nine `random-variables` items. This extension rechecked those nine and adds 12 active `distributions` items plus nine `discrete-distributions` items. Therefore the cumulative unique cold-solved set is now **310 active questions across 27 complete lesson banks**, leaving **328 of the 638 active questions outside this targeted cold-solve record**. This remains answer-key verification, not a full distractor or cognitive-demand certification.


## 28 December extension: joint distributions, covariance and dependence (9/9)

**Scope:** all nine active questions in the `joint-distributions` lesson bank. Each key was solved from the prompt and its stated joint law or dependence assumptions, independently of the stored answer.

| Stable key | Independent verification |
|---|---|
| `joint-distributions:0` | By bilinearity, \(\operatorname{Cov}(X,X+Y)=\operatorname{Var}(X)+\operatorname{Cov}(X,Y)=2+0=2\). Independence is used only to set the cross-covariance to zero. |
| `joint-distributions:1` | Symmetry gives \(E[X]=0\), and \(E[XY]=E[X^3]=0\), so covariance is zero. Yet \(P(X=0,Y=0)=1/3\ne(1/3)(1/3)\), proving dependence. |
| `joint-distributions:2` | The row sum for \(X=1\) is \(0.05+0.20+0.10=0.35\); hence \(P(Y=2\mid X=1)=0.10/0.35=2/7\approx0.286\). |
| `joint-distributions:3` | Marginalise first: \(f_X(x)=\int_0^1(x+y)\,dy=x+1/2\). Then \(E[X]=\int_0^1x(x+1/2)\,dx=7/12\approx0.5833\). The joint density integrates to one. |
| `joint-distributions:4` | On \(0<x<y<1\) with density 2, \(E[X]=1/3\), \(E[Y]=2/3\), and \(E[XY]=1/4\). Thus covariance is \(1/4-2/9=1/36\). |
| `joint-distributions:5` | On the unit simplex \(x,y>0, x+y<1\), density 2 gives \(E[X]=E[Y]=1/3\), \(E[XY]=1/12\), and covariance \(1/12-1/9=-1/36\). |
| `joint-distributions:6` | Independence yields \(P(X=Y)=\sum_{k\ge0}e^{-2}/(k!)^2=e^{-2}I_0(2)\approx0.3085\), so the listed rounded choice is 0.309. |
| `joint-distributions:7` | For two iid Uniform(0,1) variables, \(\operatorname{Var}(\max)=\operatorname{Var}(\min)=1/18\). Since max + min = X + Y, covariance is \(1/36\), and correlation is \((1/36)/(1/18)=1/2\). |
| `joint-distributions:8` | The bivariate-normal orthant identity gives \(P(X>0,Y>0)=1/4+\arcsin(1/2)/(2\pi)=1/3\). Dividing by \(P(Y>0)=1/2\) gives the conditional probability \(2/3\). |

### Quality observations

- The bank deliberately separates zero covariance from independence, conditional probability from joint probability, and positive from negative covariance induced by different geometric supports.
- The two triangular-support problems are not duplicates: one uses the ordered region \(0<x<y<1\) and produces positive covariance; the other uses the simplex \(x+y<1\) and produces negative covariance.
- The first item is a short bilinearity exercise and belongs in routine foundations. The remaining items require a mix of counterexample construction, marginalisation, integration, order-statistic identities, infinite sums, and a Gaussian dependence identity.
- The Poisson equality item is mathematically correct, but its explanation uses a truncated series followed by a numerical approximation. A stronger teaching treatment would name the modified Bessel function or show a controlled numerical evaluation; the answer key itself is consistent with the stated rounding.
- No key mismatch was found in this nine-question slice. This is answer-key cold-solve verification, not a full distractor-quality or cognitive-demand certification.

The cumulative unique cold-solve set is now **319 of 638 active questions across 28 complete lesson banks**, leaving **319 active questions outside this targeted cold-solve record**. The full-bank cold-solve and complete cognitive-demand/distractor audit remain open.


## 28 December extension: conditional expectation and total variance (12/12)

**Scope:** all 12 active questions in the `conditional-expectation` lesson bank. The answer checks below derive each result independently from the conditioning event or conditional law.

| Stable key | Independent verification |
|---|---|
| `conditional-expectation:0` | Given the first die is \(N=n\), the expected sum of the next \(n\) dice is \(3.5n\). Thus \(E[S]=3.5E[N]=3.5^2=12.25\). |
| `conditional-expectation:1` | The seven ordered outcomes with minimum 3 are \((3,3)\) and the six orders pairing 3 with 4, 5 or 6. The maximum totals \(3+2(4+5+6)=33\), so its mean is \(33/7\approx4.714\). |
| `conditional-expectation:2` | With fixed envelope amounts \(x,2x\), each is selected with probability 1/2. Switching changes the amount by \(+x\) or \(-x\), so expected change is zero. |
| `conditional-expectation:3` | Given the maximum is 6 there are 11 ordered outcomes. The first coordinate sums to \(6\cdot6+(1+2+3+4+5)=51\), giving \(51/11\approx4.636\). |
| `conditional-expectation:4` | By total variance, \(\operatorname{Var}(Y)=E[1]+\operatorname{Var}(X)=1+4=5\). |
| `conditional-expectation:5` | The group mean is 12, so between-group variance is \(((10-12)^2+(14-12)^2)/2=4\). Adding within-group variance 4 gives 8. |
| `conditional-expectation:6` | \(P(X>Y^2)=\int_0^1(1-y^2)dy=2/3\). The truncated first moment is \(\int_0^1\int_{y^2}^1x\,dx\,dy=2/5\), hence the conditional mean is \((2/5)/(2/3)=3/5\). |
| `conditional-expectation:7` | Since \(N=0\) contributes zero to the numerator, \(E[N\mid N\ge1]=E[N]/P(N\ge1)=2/(1-e^{-2})\approx2.313\). |
| `conditional-expectation:8` | For a compound Poisson sum with rate 3, \(\operatorname{Var}(S)=3E[X^2]\). For \(X\sim U(0,20)\), \(E[X^2]=400/3\), so variance is 400. |
| `conditional-expectation:9` | Given \(N\), \(\operatorname{Var}(S\mid N)=N(35/12)\) and \(E[S\mid N]=3.5N\). Total variance is \(3.5(35/12)+3.5^2(35/12)=45.9375\), which rounds to 45.94. |
| `conditional-expectation:10` | Conditioning on every roll being even gives \(P(N=n\mid\text{all even})=(2/3)(1/3)^{n-1}\). This is geometric with mean \(3/2\). |
| `conditional-expectation:11` | The conditional expectation \(Z=E[X\mid\mathcal G]\) is the \(L^2\) projection. Since \(X-Z\) is orthogonal to the \(\mathcal G\)-measurable variable \(Z-U\), expansion gives \(E[(X-U)^2]=E[(X-Z)^2]+E[(Z-U)^2]\). |

### Quality observations

- The bank meaningfully tests the tower property, conditioning on order-statistic events, the two-envelope symmetry issue, total variance, truncated expectations, zero-truncated Poisson means, compound Poisson variance, and the Hilbert-space projection property of conditional expectation.
- Questions 0 and 9 are related random-sum examples, but test different moments: the first uses iterated expectation, while the latter requires both components of total variance.
- Questions 4 and 5 both use total variance, but one is a conditional Gaussian model and the other is a two-group mixture. They are useful complementary settings rather than identical calculations.
- The final (L^2) projection item is a proof-oriented advanced question and correctly states the square-integrability and measurability conditions needed for the orthogonality argument.
- No answer-key mismatch was found in this 12-question slice. This is independent answer verification, not a complete distractor or cognitive-demand audit.

The cumulative unique cold-solve set is now **331 of 638 active questions across 29 complete lesson banks**, leaving **307 active questions outside this targeted cold-solve record**. The full-bank cold-solve and complete cognitive-demand/distractor audit remain open.



## 30th lesson bank: Markov chains and return/absorption times (9/9)

All nine active items in the `markov` bank were independently solved from their transition rules. Stationary distributions, return-time identities, path enumeration and first-step equations were checked separately.

| Stable source | Independent verification |
|---|---|
| `new-M11` | For the two-state chain, stationarity requires (0.1\pi_1=0.5\pi_2), so ((\pi_1,\pi_2)=(5/6,1/6)). Kac's return-time identity gives (E_1[T_1^+]=1/\pi_1=6/5=1.2). Direct conditioning gives (1+0.1(2)=1.2). |
| `new-J04` | The three-state chain is symmetric about state 2. Detailed balance gives (\pi_2=2\pi_1=2\pi_3); normalisation yields ((1/4,1/2,1/4)). The long-run fraction in state 2 is (1/2). |
| `new-J06` | The two paths from state 1 back to state 1 in two steps are (1\to1\to1) and (1\to2\to1), with total probability (0.7^2+0.3(0.6)=0.67). |
| `new-V33` | On the four-cycle, exactly two of the four equally likely two-step paths return to the starting point. The return probability is (2/4=1/2). |
| `new-R26` | For a fair nearest-neighbour walk between absorbing barriers 0 and 4, the expected absorption time from (i) is (i(4-i)). At (i=2), this is 4 steps; it also follows by solving the first-step recurrence. |
| `new-R27` | Reversibility gives detailed balance (0.2(0.3)=0.3P(2\to1)), hence (P(2\to1)=0.2). |
| `new-R28` | On an undirected graph, the simple random walk has stationary mass proportional to vertex degree. The star's centre has degree 4 and total degree 8, so its stationary/long-run time fraction is (1/2). The chain is periodic, so this statement concerns the time-average fraction, not convergence of the one-time marginal distribution. |
| `new-J05` | First-step equations are (E_1=1+\frac12E_1+\frac12E_2) and (E_2=1+\frac14E_1). Solving gives (E_1=4) and (E_2=2). |
| `new-V34` | The stationary distribution is ((1/4,1/2,1/4)), so the mean return time to state 0 is 4. Directly, the expected time to hit 0 from state 1 is (h_1=1+\frac12(1+h_1)=3), giving a return time of (1+h_1=4). |

### Quality observations

- The bank distinguishes stationary mass from a row of the transition matrix, return time from hitting time, and one-step transition probabilities from multi-step probabilities.
- It includes two independent routes to return-time results (stationary reciprocity and first-step conditioning), a detailed-balance calculation, a periodic random walk, and an absorbing-chain system.
- The star-graph item needs the periodicity qualification recorded above: a stationary distribution exists and the empirical time fraction is well-defined, even though the distribution at a fixed time oscillates.
- No keyed-answer mismatch was found. This is answer-key cold-solve verification; distractor quality and full cognitive-demand classification remain separate tasks.

**Updated cumulative unique cold-solve total: 340 of 638 active questions across 30 complete lesson banks.** There are 298 active questions outside this targeted cold-solve record.



## 31st lesson bank: Order statistics and competing exponentials (12/12)

All twelve active items in `order-statistics` were independently solved from the prompts and distributional assumptions.

| Stable source | Independent verification |
|---|---|
| `new-N12` | For three fair dice, (E[M]=\sum_{k=1}^{6}P(M\ge k)=6-\sum_{k=1}^{5}(k/6)^3=6-225/216=1071/216\approx4.9583). |
| `new-H19` | For three iid Exp(1) variables, the ordered spacings have rates 3, 2, 1. Thus (E[M]=1/3+1/2+1=11/6\approx1.8333). |
| `new-H21` | The minimum of independent exponentials has cause probability proportional to rate. The rate-1 variable is first with probability (1/(1+2+3)=1/6). |
| `legacy-425` | For iid Uniform(0,1), the (k)-th order statistic has mean (k/(n+1)); the second-smallest mean is (2/(n+1)). |
| `new-N29` | For five iid uniforms, (E[X_{(1)}]=1/6) and (E[X_{(5)}]=5/6). Hence expected range is (5/6-1/6=2/3). |
| `new-K21` | The second-smallest is at most 0.3 iff at least two of five observations are at most 0.3. Thus (1-0.7^5-5(0.3)(0.7)^4=0.47178\approx0.472). |
| `new-H18` | The sample median exceeds 0.7 iff at least three of five observations exceed 0.7. The binomial tail is (10(0.3)^3(0.7)^2+5(0.3)^4(0.7)+(0.3)^5=0.16308\approx0.163). |
| `new-P14` | The expected largest of three uniform spacings is (\frac13(1+\frac12+\frac13)=11/18\approx0.6111). The complementary ordered spacings have expectations (5/18) and (2/18), summing to one. |
| `priority-order-01` | For independent exponential failure times with rates 2, 3 and 4, the rate-2 component fails first with probability (2/(2+3+4)=2/9). |
| `priority-order-02` | The minimum of five iid Uniform(0,1) values exceeds 0.2 iff all five exceed 0.2, giving (0.8^5=0.32768). |
| `priority-order-03` | The event that the maximum is below 0.5 and minimum above 0.2 is exactly that all four observations lie in an interval of length 0.3. Probability (0.3^4=0.0081). |
| `priority-order-04` | The minimum of independent Exp(1) and Exp(3) lifetimes is Exp(4), so its mean is (1/4). |

### Quality observations

- The bank covers discrete and continuous order statistics, expected range and spacings, binomial characterisations of order-statistic events, and competing exponential risks.
- The two competing-risk questions are not duplicates: one asks for the identity of the first failure, the other for the expected time to the first failure. The two uniform threshold questions also encode distinct events (a minimum threshold versus simultaneous minimum/maximum constraints).
- Several questions are formula applications rather than proofs. The bank's answer keys are consistent, but these items alone do not supply a proof of the general order-statistic density or exponential-race identities.
- No answer-key mismatch was found in this 11-item bank.

**Updated cumulative unique cold-solve total: 352 of 638 active questions across 31 complete lesson banks.** There are 286 active questions outside this targeted cold-solve record.


## 32nd lesson bank: Generating functions and characteristic functions (15/15)

All fifteen active items in `generating-functions` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-K02` | (M(t)=(1-t)^{-2}) gives (M''(0)=6=E[X^2]); (E[X]=2), so variance is 2. |
| `new-H07` | (G(s)=(1/3+2s/3)^3) is Binomial(3,2/3); coefficient of (s^2) is (3(2/3)^2(1/3)=4/9). |
| `new-H08` | The MGF is Poisson(2); (M'(0)=2), (M''(0)=6), hence variance (6-4=2). |
| `new-V16` | (s/(2-s)=\sum_{k\ge1}2^{-k}s^k); the coefficient of (s^3) is (1/8). |
| `new-V17` | (G'(1)=5/2), the mean of equal mass at 2 and 3. |
| `legacy-422` | Independent Poisson rates add: (X+Y\sim\operatorname{Poisson}(5)). |
| `new-H09` | For (Y=2X), (M_Y(t)=M_X(2t)=1/(1-2t)); at (t=1/4), this is 2. |
| `new-V18` | Poisson thinning gives buyer count Poisson(1), so zero buyers has probability (e^{-1}\approx0.368). |
| `priority-gf-01` | (G(-1)=P(X\text{ even})-P(X\text{ odd})), hence (P(X\text{ even})=(1+G(-1))/2). |
| `priority-gf-02` | Thinning Poisson(3) at probability 0.2 gives Poisson(0.6). |
| `priority-gf-03` | Independence gives (G_{X+Y}(s)=E[s^{X+Y}]=G_X(s)G_Y(s)). |
| `priority-gf-04` | (G(s)=(1+s)^4/16) has (G(-1)=0), so even and odd probabilities are both (1/2). |
| `new-CF-01` | (|e^{itX}|=1) for real (t); boundedness guarantees the characteristic function exists for every real (t), even if no MGF exists near zero. |
| `new-CF-02` | Independence gives (\phi_{X+Y}(t)=\phi_X(t)\phi_Y(t)). |
| `new-CF-03` | Lévy's continuity theorem gives convergence in distribution when characteristic functions converge pointwise to a limit continuous at zero. It does not imply almost-sure or in-probability convergence, or convergence of expectations. |

### Quality observations

- The bank covers coefficient extraction, moments from derivatives, transforms of scaled and independent sums, Poisson thinning, parity extraction, and characteristic-function convergence.
- Several PGF/MGF items are direct transform-recognition exercises; the characteristic-function items add conceptual content about boundedness and weak convergence.
- No answer-key mismatch was found in this 15-item bank.

**Updated cumulative unique cold-solve total: 367 of 638 active questions across 32 complete lesson banks.** There are 271 active questions outside this targeted cold-solve record.


## 33rd lesson bank: Expectation and variance applications (11/11)

All eleven active items in `expectation-variance` were independently re-solved.

| Stable source | Independent verification |
|---|---|
| `new-P06` | Each adjacent pair in a uniform random permutation is in descending order with probability (1/2). Linearity gives (9/2=4.5) descents; independence is unnecessary. |
| `new-P12` | Counting the 36 ordered die pairs by absolute gap gives (E|X-Y|=(10+16+18+16+10)/36=70/36=35/18). |
| `new-N08` | Number of runs is one plus the number of changes across ten adjacent toss pairs. Each changes with probability (1/2), so expectation is 6. |
| `new-N10` | For each of six faces, the probability it appears at least once in six rolls is (1-(5/6)^6). Expected distinct faces: (6[1-(5/6)^6]\approx3.991). |
| `legacy-398` | (operatorname{Cov}(X,Y)=(-1/2)(2)(3)=-3), hence (operatorname{Var}(X+Y)=4+9-6=7). |
| `new-P03` | Four aces divide the 48 non-aces into five exchangeable gaps. The expected first gap is (48/5=9.6), so the first ace is at position (10.6). |
| `new-P09` | The expected number of non-six rolls before the first six is 5; each has conditional mean 3. Add the terminal 6: expected total (5(3)+6=21). |
| `new-P18` | With one reroll available, reroll if the first result is below 3. Expected payoff is ((4+5+6)/6+(3/6)(3.5)=4.25). |
| `new-N07` | Each of the eight interior positions is the largest of its three-position neighbourhood with probability (1/3). Expected local maxima: (8/3). |
| `new-N09` | For each of 26 red cards, among that card and 26 black cards it is equally likely to be first. Expected reds before the first black: (26/27\approx0.963). |
| `new-F51` | A pair is accepted by the von Neumann procedure with probability (2(0.3)(0.7)=0.42). Expected pairs (1/0.42); two tosses per pair gives (2/0.42\approx4.762) tosses. |

### Quality observations

- The bank uses indicator linearity, covariance, run decompositions, exchangeability, conditional expectations, and a finite-horizon optimal stopping rule.
- Several items are short expectation calculations. They are not all redundant: the random-permutation descent count, local maxima, and red-before-black count use different indicator/exchangeability structures; the reroll problem is a decision problem rather than a static expectation.
- No answer-key mismatch was found in this 11-item bank.

**Updated cumulative unique cold-solve total: 378 of 638 active questions across 33 complete lesson banks.** There are 260 active questions outside this targeted cold-solve record.


## 34th lesson bank: Joint transformations (9/9)

All nine active items in `joint-transformations` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-R19` | (Y=-\ln X>2) iff (X<e^{-2}); for (X\sim U(0,1)), probability is (e^{-2}\approx0.1353). |
| `legacy-415` | From (U=X+Y), (V=X/U), inversion gives (X=UV), (Y=U(1-V)). |
| `new-K04` | The region (x>2y) in the unit square has area (\int_0^1 x/2\,dx=1/4). |
| `new-H15` | For iid-rate exponentials, (P(X>cY)=1/(1+c)); at (c=3), this is (1/4). |
| `new-R20` | The map ((x,y)\mapsto(x+y,x-y)) has determinant (-2). The inverse Jacobian is (1/2); at ((u,v)=(1,0)), density is (1/2). |
| `legacy-416` | The change-of-variables rule multiplies the original density by the absolute inverse-Jacobian determinant, giving (ue^{-u}). |
| `new-K05` | (X^2+Y^2\sim\chi^2_2), so (P(X^2+Y^2\le2)=1-e^{-1}\approx0.6321). |
| `new-H16` | The radius of two independent standard normals is Rayleigh(1); (E[R]=\sqrt{\pi/2}\approx1.2533). |
| `new-H17` | (P(XY>c)=\int_c^1(1-c/x)dx=1-c+c\ln c). At (c=1/2), this is (0.1534\approx0.153). |

### Quality observations

- The bank covers monotone transformations, inverse mappings, Jacobians, geometric probability regions, and radial distributions.
- The inverse-map item and the generic Jacobian-factor item test different parts of the change-of-variables method; the normal-radius questions test both a distribution function and an expectation.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 387 of 638 active questions across 34 complete lesson banks.** There are 251 active questions outside this targeted cold-solve record.


## 35th lesson bank: Sums and convolution (8/8)

All eight active items in `sums-convolution` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-H22` | The simplex (x_1+x_2+x_3<1) in the unit cube has volume (1/3!=1/6). |
| `new-V13` | Counting ordered triples of die faces with sum 12 gives 25 outcomes out of 216, hence (25/216\approx0.1157). |
| `new-V14` | Convolution of two Uniform(0,1) densities gives triangular density (f_S(s)=2-s) for (1<s<2); at 1.5 it is 0.5. |
| `new-V15` | The independent normal sum has mean 3 and variance 13. Thus (P(S>5)=1-\Phi(2/\sqrt{13})\approx0.290). |
| `legacy-419` | Convolution gives (f_{X+Y}(s)=\int_0^s e^{-x}e^{-(s-x)}dx=se^{-s}), (s>0). |
| `new-K01` | Given (X+Y=5), Poisson splitting gives (X\mid(X+Y=5)\sim\operatorname{Binomial}(5,2/5)). Therefore (P(X=2\mid X+Y=5)=10(2/5)^2(3/5)^3=0.3456\approx0.346). |
| `new-K03` | The sum of two iid Exp(1) variables is Gamma(2,1). Its survival at 2 is (e^{-2}(1+2)=3e^{-2}\approx0.4060). |
| `new-K34` | (P(N>n)=P(S_n\le1)=1/n!) for sums of (n\) iid Uniform(0,1) variables. Hence (E[N]=\sum_{n\ge0}P(N>n)=\sum_{n\ge0}1/n!=e\approx2.7183). |

### Quality observations

- The bank moves from geometric simplex probabilities to discrete convolution, continuous convolution, Gaussian closure, conditional Poisson splitting, and a stopping-time expectation.
- The two exponential-sum questions are complementary: one asks for the density, the other for a tail probability; the random-uniform stopping problem uses the same simplex volume in a different way.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 395 of 638 active questions across 35 complete lesson banks.** There are 243 active questions outside this targeted cold-solve record.


## 36th lesson bank: Borel–Cantelli and infinitely-often events (6/6)

All six active items in `borel-cantelli` were independently checked.

| Stable source | Independent verification |
|---|---|
| `legacy-439` | The second Borel–Cantelli lemma applies when events are mutually independent and (\sum_nP(A_n)=\infty), yielding probability one for infinitely many occurrences. |
| `new-W29` | (E[\sum_{n\ge2}1_{A_n}]=\sum_{n\ge2}1/n^2=\pi^2/6-1\approx0.645). The first lemma also gives finitely many occurrences almost surely. |
| `new-M06` | Since (\sum1/n=\infty) and the (A_n) are independent, (A_n) occur infinitely often almost surely. Since (\sum1/n^2<\infty), the (B_n) occur only finitely often almost surely. |
| `new-V27` | Disjoint blocks of ten fair tosses are independent, each all-heads with probability (2^{-10}). Their probability sum diverges, so infinitely many all-heads blocks occur almost surely. |
| `new-V28` | If (\sum P(A_n)<\infty), then (P(A_n\text{ i.o.})\le\sum_{n\ge N}P(A_n)\to0). No independence is required. |
| `new-W28` | The integral test gives (\sum_{n\ge2}1/(n\ln n)=\infty). With independence, the second Borel–Cantelli lemma gives infinitely many occurrences almost surely. |

### Quality observations

- The bank distinguishes the two Borel–Cantelli directions and makes the independence requirement explicit only for the divergent-sum conclusion.
- It includes a nontrivial application to infinitely recurring runs in an infinite coin sequence and a slowly divergent logarithmic series.
- The expected-count problem uses linearity for a countable sum of indicators; finite expectation and the first Borel–Cantelli conclusion are consistent.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 401 of 638 active questions across 36 complete lesson banks.** There are 237 active questions outside this targeted cold-solve record.


## 37th lesson bank: Chernoff and Hoeffding bounds (8/8)

All eight active `chernoff-hoeffding` items were independently re-solved.

| Stable source | Independent verification |
|---|---|
| `legacy-436` | Two-sided Hoeffding with range length 1 gives (2e^{-2n\epsilon^2}=2e^{-2}\) for (n=100,\epsilon=0.1). |
| `new-K06` | Require (2e^{-2n(0.05)^2}\le0.01). Thus (n\ge\ln(200)/0.005\approx1059.66), so the minimum integer is 1060. |
| `new-H26` | For Poisson(5), minimise (-10t+5(e^t-1)); the optimum is (t=\ln2), giving (e^5/2^{10}\approx0.145). |
| `new-V25` | (X\ge70) means the sample proportion is at least 0.2 above its mean. The one-sided Hoeffding bound is (e^{-2(100)(0.2)^2}=e^{-8}\approx3.35\times10^{-4}). |
| `new-V26` | For standard normal (Z), minimise (-2t+t^2/2) at (t=2); the Chernoff bound is (e^{-2}\approx0.1353). |
| `new-W12` | For ten independent Bernoulli(0.3) indicators, (E[2^X]=(0.7+2(0.3))^{10}=1.3^{10}\approx13.79). |
| `new-W13` | With (mu=20), (delta=0.5), the multiplicative upper-tail bound is ([e^{0.5}/1.5^{1.5}]^{20}\approx0.115). |
| `new-W11` | The relative entropy is (D(0.7\Vert0.5)=0.7\ln1.4+0.3\ln0.6\approx0.08228). Hence (e^{-50D}\approx0.0164), below the Hoeffding bound (e^{-4}\approx0.0183). |

### Quality observations

- The bank compares generic Hoeffding, optimised Chernoff, Poisson and Gaussian MGFs, multiplicative Bernoulli bounds, and relative-entropy bounds.
- Several questions are numerical substitutions into a stated inequality. The Poisson and Gaussian optimisations and the relative-entropy comparison require more reasoning than direct substitution.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 409 of 638 active questions across 37 complete lesson banks.** There are 229 active questions outside this targeted cold-solve record.


## 38th lesson bank: Concentration inequalities (8/8)

All eight active `concentration-inequalities` items were independently checked.

| Stable source | Independent verification |
|---|---|
| `legacy-433` | Chebyshev gives (P(|X-EX|\ge6)\le9/36=1/4). |
| `new-H29` | For 100 fair tosses, mean is 50 and variance 25. The event (X\ge75) is at least 25 from the mean, so the Chebyshev bound is (25/25^2=0.04). |
| `new-V24` | Markov gives (P(X\ge3\mu)\le E[X]/(3\mu)=1/3). |
| `new-W31` | (operatorname{Var}(\bar X)=4/n). Requiring (4/n\le0.04) gives (n\ge100). |
| `new-W32` | Without dependence assumptions, the union bound gives (P(\cup_{i=1}^{20}A_i)\le\sum_iP(A_i)\le0.2). |
| `legacy-434` | (operatorname{Var}(\bar X)=16/8=2); Chebyshev at deviation 2 gives (2/4=1/2). |
| `new-V23` | Hoeffding with range length 2 gives (2\exp[-2(50)(0.5)^2/2^2]=2e^{-6.25}\approx0.00386). |
| `new-K07` | Cantelli gives (P(X-10\ge6)\le4/(4+36)=0.1). Equality is attained by mass 0.1 at 16 and 0.9 at (28/3), which has mean 10, variance 4, and nonnegative support. |

### Quality observations

- The bank contrasts Markov, Chebyshev, Cantelli, Hoeffding, and the union bound, including when dependence is unknown.
- The Cantelli question is stronger than a routine bound substitution: its extremal two-point distribution verifies sharpness under the stated moment and support constraints.
- The sample-mean questions correctly use variance divided by sample size, and the union-bound question does not assume independence.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 417 of 638 active questions across 38 complete lesson banks.** There are 221 active questions outside this targeted cold-solve record.


## 39th lesson bank: Limit theorems and normal approximations (9/9)

All nine active items in `limit-theorems` were independently checked, including the approximation assumptions.

| Stable source | Independent verification |
|---|---|
| `new-H37` | (operatorname{Var}(\hat p)\le1/(4n)). Chebyshev requires (1/(4n(0.05)^2)\le0.05), giving (n\ge2000). |
| `new-H38` | For IID observations with standard deviation 3, the sample-mean standard error is (3/\sqrt{36}=0.5). The CLT approximation is (P(|Z|<1)\approx0.683). |
| `new-V19` | For 49 IID observations, the sum has mean 98 and standard deviation 21. The normalised threshold is (12/21\approx0.571), giving upper tail about 0.284. |
| `new-V20` | For 900 fair tosses, (\operatorname{sd}(\hat p)=\sqrt{0.25/900}=1/60). The threshold is 1.2 standard errors, giving probability about 0.770. |
| `new-R23` | Poisson(100) normal approximation with continuity correction uses 119.5; (z=1.95), giving upper tail about 0.0256. |
| `new-R24` | A fair die has variance (35/12). For 100 IID rolls, the sample-mean standard error is (\sqrt{35/12}/10\approx0.1708); (z\approx1.76), giving upper tail about 0.0395. |
| `new-R25` | The sum of 1,000 IID Uniform(0,1) variables has mean 500 and variance (1000/12\approx83.33), so (z=20/\sqrt{1000/12}\approx2.19) and the upper tail is about 0.0142. |
| `new-M08` | The standard Cauchy characteristic function is (e^{-|t|}). The average of (n) IID standard Cauchy variables has characteristic function ([e^{-|t|/n}]^n=e^{-|t|}), so it remains exactly standard Cauchy. |
| `new-H36` | For Binomial(100,1/2), mean 50 and standard deviation 5. Continuity correction for (X\ge60) starts at 59.5, giving (z=1.9) and upper tail about 0.0287. |

### Assumption correction

The two generic CLT prompts previously said only that observations were independent with a common mean and variance. That is not, by itself, a sufficient general CLT hypothesis: independent variables with matching first two moments need not satisfy a central limit theorem. I corrected both prompts in `probability-final-bank.ts` to state that the observations are IID and explicitly identify the CLT approximation. This makes the intended theorem applicable without changing either numerical answer.

### Quality observations

- The bank contrasts Chebyshev sample-size guarantees, CLT approximations, continuity correction, and a heavy-tailed counterexample where neither the ordinary finite-variance CLT nor the usual law of large numbers applies.
- The Cauchy item is a valuable counterexample to the idea that averaging always concentrates a sample mean.
- No answer-key mismatch was found in this nine-item bank. The two prompt-assumption corrections are recorded above.

**Updated cumulative unique cold-solve total: 426 of 638 active questions across 39 complete lesson banks.** There are 212 active questions outside this targeted cold-solve record.


## 40th lesson bank: Deeper limit theorems and asymptotic methods (10/10)

All ten active items in `limit-theorems-deep` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-M09` | The sum of 100 IID Exp(1) variables has mean 100 and variance 100. The CLT gives (z=(110-100)/10=1), hence upper tail (1-\Phi(1)\approx0.159). |
| `new-W01` | For IID data with finite positive variance, the CLT and consistency of (S), via Slutsky's theorem, give (T\Rightarrow N(0,1)). The asymptotic two-sided tail beyond 1.96 is about 0.05; it is not an exact finite-sample Student-t claim without further assumptions. |
| `new-W04` | (Z_n\Rightarrow Z\sim N(0,1)) implies (Z_n^2\Rightarrow Z^2) by the continuous mapping theorem. Since the boundary points ±1 have zero normal probability, (P(Z_n^2\le1)\to P(|Z|\le1)\approx0.683). |
| `new-M10` | Every (X_n=(-1)^nX) has the standard normal law, so convergence in distribution holds. But adjacent differences have magnitude (2|X|), which does not tend to zero in probability; hence no convergence in probability. |
| `new-V21` | (P(X_n=1)=1/n\to0), so (X_n\to0) in probability. Independence and (sum1/n=\infty) imply (X_n=1) infinitely often almost surely by Borel–Cantelli. |
| `new-V22` | (P(X_n\ne0)=1/n\to0), so (X_n\to0) in probability, while (E[X_n]=n(1/n)=1) for every (n). |
| `new-W02` | (operatorname{Var}(\bar X)=4/100=0.04). For (g(x)=\sqrt{x}), (g'(4)=1/4); delta-method variance is ((1/4)^2(0.04)=0.0025). |
| `new-W03` | By the strong law applied to (ln X_i), the log geometric mean tends to (E[\ln X]=\int_0^1\ln x\,dx=-1). The geometric mean tends to (e^{-1}\approx0.368). |
| `new-W05` | For standard normal data, the sample median has asymptotic variance (1/(4nf(0)^2)=\pi/(2n)). At (n=100), its standard deviation is about 0.1253, above the sample mean's 0.1. |
| `new-CLT-CF-01` | Mean zero and variance one give (\phi(u)=1-u^2/2+o(u^2)). Thus ([\phi(t/\sqrt n)]^n\to e^{-t^2/2}), the standard-normal characteristic function; Lévy's theorem yields the CLT. |

### Quality observations

- This bank covers Slutsky's theorem, the continuous mapping theorem, convergence in probability versus distribution, Borel–Cantelli counterexamples, failure of expectation convergence, the delta method, asymptotic efficiency, and a characteristic-function proof of the CLT.
- The Cauchy-free oscillation example and rare-large-value example are useful counterexamples to common but invalid implications. The characteristic-function item gives a compact first-principles route to the Gaussian limit.
- The normal approximation for the exponential sum correctly notes its skewness and distinguishes the approximation from the exact Gamma tail.
- No answer-key mismatch was found in this ten-item bank.

**Updated cumulative unique cold-solve total: 436 of 638 active questions across 40 complete lesson banks.** There are 202 active questions outside this targeted cold-solve record.


## 41st lesson bank: Martingales and optional stopping (8/8)

All eight active items in `martingales` were independently checked from the filtration, stopping rule, and transition assumptions.

| Stable source | Independent verification |
|---|---|
| `new-J16` | For (M_n=E[X\mid\mathcal F_n]), the tower property gives (E[M_{n+1}\mid\mathcal F_n]=E[E[X\mid\mathcal F_{n+1}]\mid\mathcal F_n]=M_n). |
| `new-J18` | The fair walk exits ([-2,4]) almost surely. The stopped walk is bounded, so optional stopping by truncation and dominated convergence gives (E[S_T]=0). If (p=P(S_T=4)), then (4p-2(1-p)=0), so (p=1/3). |
| `legacy-467` | The first hitting time of +1 is almost surely finite but has infinite expectation. The terminal value is integrable, but the hypotheses needed to pass optional stopping to this unbounded time are not satisfied. |
| `new-N44` | For barriers (-3,+5), the upper-exit probability is (3/8). Since (S_n^2-n) is a martingale and the exit time has finite mean, (E[T]=E[S_T^2]=(3/8)25+(5/8)9=15). |
| `new-K36` | The walk has drift (0.6-0.4=0.2). Its first passage to +5 has finite expectation; Wald's identity gives (5=E[S_T]=0.2E[T]), hence (E[T]=25). |
| `new-J17` | In the Pólya urn, the red proportion is a martingale: conditioning on the next colour and adding one ball preserves its current conditional expectation. Thus the expected red fraction after 100 draws remains (1/3). |
| `new-J19` | The process ((q/p)^{S_n}=(1/2)^{S_n}) is a martingale. It is bounded when stopped at (-1) or (+3); optional stopping gives (p/8+2(1-p)=1), hence upper-exit probability (8/15). |
| `new-K24` | The pattern HTHT has proper self-overlap of length 2 (HT) and full length 4. The pattern waiting-time identity gives (2^2+2^4=20) expected tosses. |

### Quality observations

- The bank distinguishes the martingale definition, bounded optional stopping, failure of optional-stopping hypotheses, Wald's identity, and nontrivial martingales arising from urns and exponential transforms.
- The fair-walk examples explicitly justify optional stopping through bounded stopped processes; the unbounded hitting-time counterexample correctly separates integrability of the terminal value from sufficient stopping conditions.
- The pattern-waiting-time problem tests overlap structure rather than treating all length-four patterns as equivalent.
- No answer-key mismatch was found in this eight-item bank.

**Updated cumulative unique cold-solve total: 444 of 638 active questions across 41 complete lesson banks.** There are 194 active questions outside this targeted cold-solve record.


## 42nd lesson bank: Poisson processes and arrival-time conditioning (8/8)

All eight active items in `poisson-processes` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-J07` | Over 0.25 hours, the count is Poisson with mean (4(0.25)=1); zero arrivals has probability (e^{-1}\approx0.368). |
| `new-J08` | Independent process counts give (P(N_A=0,N_B\ge1)=e^{-2}(1-e^{-3})\approx0.129). |
| `new-J09` | Conditional on one arrival in a length-3 interval, its time is uniform on that interval. The probability it lies in the first two hours is (2/3). |
| `new-R38` | For Poisson(2), (P(N\ge3)=1-P(N\le2)=1-e^{-2}(1+2+2)=1-5e^{-2}\approx0.3233). |
| `legacy-461` | Independent thinning reduces the first rate from 2 to 1; superposition with rate 3 gives total rate 4 per minute. |
| `new-N33` | Given five arrivals in a one-hour interval, the number in its first half is Binomial(5,1/2). Exactly two has probability ({5\choose2}/2^5=5/16). |
| `new-K18` | In the merged stream, each event is from A with probability (2/(2+3)=2/5), independently. The first three all from A has probability ((2/5)^3=0.064). |
| `new-N32` | In stationarity, the elapsed and residual times around an independent random observation time are each Exp(2), with mean 1/2 hour. The containing interarrival gap is their sum, with mean 1 hour. This is the inspection-paradox size bias relative to the ordinary mean gap of 1/2 hour. |

### Quality observations

- The bank distinguishes independent process counts, conditional uniformity of arrival times, thinning, superposition, event-type probabilities in a merged stream, and the inspection paradox.
- The random-observation-time question correctly uses a stationary observation point; it is not the same as observing an ordinary interarrival interval selected by event index.
- No answer-key mismatch was found in this eight-item bank.

**Updated cumulative unique cold-solve total: 452 of 638 active questions across 42 complete lesson banks.** There are 186 active questions outside this targeted cold-solve record.


## 43rd lesson bank: Random walks and ballot/reflection principles (8/8)

All eight active items in `random-walks` were independently checked.

| Stable source | Independent verification |
|---|---|
| `legacy-454` | For a fair walk between 0 and 8 started at 2, expected absorption time is (i(N-i)=2(8-2)=12). |
| `new-J10` | For a fair walk between -1 and +2, the upper-barrier probability from 0 is distance to the lower barrier divided by total width: (1/(1+2)=1/3). |
| `new-P05` | Reflection/Catalan counting gives ({10\choose5}=252) paths whose partial sums never become negative, out of (2^{10}=1024); probability (63/256). |
| `new-N24` | The ballot theorem gives strict lead probability ((7-3)/(7+3)=2/5). |
| `new-N26` | For a fair walk, the probability of no return to zero in the first (2n) steps is ({2n\choose n}/4^n). At (n=3), no-return probability is (20/64=5/16), so return probability is (11/16). |
| `new-N27` | For upward probability (p=0.4) and downward probability (q=0.6), the probability of ever reaching +1 is (p/q=2/3). Reaching +2 requires two successive level-hitting stages, giving ((p/q)^2=4/9). |
| `new-F02` | Balanced strings with four opening and four closing brackets are counted by Catalan number (C_4=14). Out of ({8\choose4}=70) strings, probability is (1/5). |
| `new-N25` | Reflection principle gives (P(\max_{k\le10}S_k\ge4)=P(S_{10}\ge4)+P(S_{10}>4)=(176+56)/1024=29/128). |

### Quality observations

- The bank combines gambler's-ruin probabilities and durations with ballot, Catalan, and reflection-principle arguments.
- The reflection-principle questions distinguish a path constraint from an endpoint-only event; the endpoint correction is essential in the level-crossing calculation.
- No answer-key mismatch was found in this eight-item bank.

**Updated cumulative unique cold-solve total: 460 of 638 active questions across 43 complete lesson banks.** There are 178 active questions outside this targeted cold-solve record.


## 44th lesson bank: Galton–Watson branching processes (8/8)

All eight active items in `branching-processes` were independently checked using offspring generating functions and generation-by-generation expectations.

| Stable source | Independent verification |
|---|---|
| `legacy-457` | Extinction solves (q=1/4+3q^2/4), with roots (1/3,1). Since the mean offspring count is (3/2>1), the extinction probability is the smaller root (1/3). |
| `new-K09` | With mean offspring (m=0.8), expected generation sizes are (m^k). Expected total progeny including the ancestor is (sum_{k\ge0}0.8^k=5). |
| `new-J03` | Starting from three ancestors and mean offspring 0.5, expected total population over all generations is (3\sum_{k\ge0}0.5^k=6). |
| `new-R07` | For offspring 0 or 2 with equal probability, (q=1/2+q^2/2) has the double root (q=1). This critical finite-variance process becomes extinct almost surely. |
| `new-K08` | The offspring PGF is (G(s)=1/4+s/4+s^2/2). Solving (q=G(q)) gives roots (1/2,1); mean offspring 1.25 selects (q=1/2). |
| `new-K10` | Generation 2 is empty with probability (1/4+(1/4)(1/4)+(1/2)(1/4)^2=11/32). This is distinct from eventual extinction probability (1/2). |
| `new-J01` | For Poisson(1.5) offspring, extinction is the smallest solution of (q=e^{1.5(q-1)}), numerically about 0.417. |
| `new-J02` | For offspring 0 or 3 with probabilities 0.2 and 0.8, (q=0.2+0.8q^3). The non-unit root in [0,1] is ((-0.8+\sqrt{1.28})/1.6\approx0.207). |

### Quality observations

- The bank covers subcritical, critical, and supercritical regimes; extinction fixed points; expected total progeny; and finite-generation extinction versus eventual extinction.
- The distinction between the critical and supercritical cases is handled correctly: mean offspring one with non-degenerate finite variance gives extinction probability one, while mean above one can give a smaller extinction root.
- The Poisson-offspring item requires numerical solution of a fixed-point equation; a more complete teaching explanation could show a reproducible iteration or numerical method.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 468 of 638 active questions across 44 complete lesson banks.** There are 170 active questions outside this targeted cold-solve record.


## 45th lesson bank: Renewal theory and queueing (7/7)

All seven active items in `renewal-queueing` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-J24` | For an M/M/1 queue, (\rho=\lambda/\mu=3/4) and (P(N\ge2)=\rho^2=9/16=0.5625). Stability holds because (\lambda<\mu). |
| `new-J25` | Renewal-reward ratio gives long-run working fraction (10/(10+2)=5/6\approx0.833). |
| `new-J26` | Little's law (L=\lambda W) gives (W=5/20) hour = 15 minutes. |
| `new-R44` | For stable M/M/1, mean system time is (W=1/(\mu-\lambda)=1) minute. |
| `legacy-470` | Little's law is dimensionally and numerically consistent: (L=\lambda W=2\times1=2). |
| `new-M13` | For M/M/1, (L_q=\rho^2/(1-\rho)=(9/16)/(1/4)=9/4=2.25), excluding the customer in service. |
| `new-M14` | The stationary renewal residual-life mean is (E[X^2]/(2E[X])). For Uniform(0,2), (E[X]=1), (E[X^2]=4/3), giving (2/3) year. |

### Quality observations

- The bank separates queue occupancy, queue waiting count, time in system, Little's law, renewal-reward proportions, and the inspection-paradox residual-life formula.
- The M/M/1 questions satisfy the stability condition (\lambda<\mu); the queue-length and time-in-system quantities are kept distinct.
- The residual-life result correctly uses the stationary renewal observation regime, not half the ordinary mean lifetime.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 475 of 638 active questions across 45 complete lesson banks.** There are 163 active questions outside this targeted cold-solve record.


## 46th lesson bank: Reliability and hazard functions (9/9)

All nine active items in `reliability-hazards` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-R41` | Exponential memorylessness gives residual lifetime mean 10 years after surviving 5 years. |
| `new-R42` | A series system requiring all three independent components has reliability (0.9^3=0.729). |
| `new-K11` | Hazard (h(t)=2t) gives cumulative hazard (H(t)=t^2), so (S(1)=e^{-1}\approx0.368). |
| `new-J12` | The first failure among independent Exp(1) and Exp(2) lifetimes has rate 3 and mean (1/3) year. |
| `new-V36` | A two-component parallel system survives to time 1 unless both fail. Reliability is (1-(1-e^{-1})^2\approx0.600). |
| `new-R43` | For two parallel Exp(0.5) components, the first failure has mean 1 year and the remaining component has expected residual life 2 years. Expected system lifetime is 3 years. |
| `new-K12` | With equal prior type probabilities, survival likelihoods after five years are (e^{-1/2}) (long type) and (e^{-5}) (short type). Posterior long-type probability is (e^{-1/2}/(e^{-1/2}+e^{-5})\approx0.989). |
| `new-J13` | A 2-of-3 system fails at the second component failure. Exponential order-statistic spacings have rates 3 then 2, so expected lifetime is (1/3+1/2=5/6\approx0.833). |
| `new-V35` | From (S(t)=e^{-t^2}), the median solves (e^{-t^2}=1/2), giving (t=\sqrt{\ln2}\approx0.833). |

### Quality observations

- The bank covers constant and time-varying hazards, survival functions, series/parallel systems, competing risks, order statistics of lifetimes, and Bayesian updating of latent component type.
- The two parallel-system questions ask different quantities: reliability at a fixed time and expected lifetime. The 2-of-3 system is an order-statistic calculation rather than a simple series/parallel product.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 484 of 638 active questions across 46 complete lesson banks.** There are 154 active questions outside this targeted cold-solve record.


## 47th–49th lesson banks: Multivariate normal, copulas, and heavy tails (12/12)

Three complete four-item banks were independently checked.

### Multivariate normal (4/4)

| Stable source | Independent verification |
|---|---|
| `new-MVN-01` | (operatorname{Cov}(AX+b)=A\Sigma A^T); the deterministic shift contributes zero covariance. |
| `new-MVN-02` | For jointly Gaussian variables, zero covariance implies independence. This implication does not hold for arbitrary distributions. |
| `new-MVN-03` | (operatorname{Var}(Y\mid X=x)=\sigma_Y^2(1-\rho^2)=9(0.75)=6.75), independent of (x). |
| `new-MVN-04` | (operatorname{Cov}(X+Y,X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)=0). The transformed pair remains jointly Gaussian, so (U,V) are independent. |

### Copulas and dependence (4/4)

| Stable source | Independent verification |
|---|---|
| `new-COPULA-01` | Sklar's theorem represents a joint distribution using its marginal CDFs and a copula encoding dependence; with continuous margins the copula is unique. |
| `new-COPULA-02` | For a Gaussian copula with (|\rho|<1), the asymptotic upper- and lower-tail dependence coefficients are zero. |
| `new-COPULA-03` | Gaussian-copula Kendall correlation is (\tau=(2/\pi)\arcsin(\rho)). At (ho=0.5), (\tau=1/3). |
| `new-COPULA-04` | The sharp Fréchet–Hoeffding bounds are (max(0,0.8+0.7-1)=0.5\le C(0.8,0.7)\le\min(0.8,0.7)=0.7). |

### Heavy tails and extremes (4/4)

| Stable source | Independent verification |
|---|---|
| `new-TAIL-01` | For Pareto tail index (alpha), (E[X^k]<\infty) exactly when (k<\alpha), for positive (k). |
| `new-TAIL-02` | The maximum scale follows from (nP(X>x)\asymp1), giving (M_n) of order (n^{1/\alpha}). |
| `new-TAIL-03` | For (1<\alpha<2), the mean is finite but variance infinite. The IID law of large numbers still applies, while the finite-variance Gaussian CLT does not. |
| `new-TAIL-04` | One-observation exceedance probability is ((2/10)^3=0.008). Independence gives exact maximum exceedance (1-(1-0.008)^{100}). |

### Quality observations

- The multivariate-normal bank correctly uses joint Gaussianity where zero covariance is upgraded to independence.
- The copula bank distinguishes linear correlation from rank dependence and asymptotic tail dependence; the Fréchet bounds are sharp rather than independence-specific.
- The heavy-tail bank distinguishes moment existence, maximum scaling, LLN applicability, and exact finite-sample maximum probabilities.
- No answer-key mismatch was found in these twelve items.

**Updated cumulative unique cold-solve total: 496 of 638 active questions across 49 complete lesson banks.** There are 142 active questions outside this targeted cold-solve record.


## 50th–52nd lesson banks: Change of measure, Monte Carlo, and MCMC (22/22)

Three complete banks were independently checked.

### Change of measure (4/4)

| Stable source | Independent verification |
|---|---|
| `new-MEASURECHANGE-01` | If (L=dQ/dP), then (E_Q[X]=E_P[XL]), subject to integrability. |
| `new-MEASURECHANGE-02` | Sampling under (Q) to estimate a (P)-expectation requires weight (dP/dQ): (E_P[h]=E_Q[h(dP/dQ)]). |
| `new-MEASURECHANGE-03` | A risk-neutral measure makes discounted traded asset prices martingales for pricing; it is not generally the physical forecasting measure. |
| `new-MEASURECHANGE-04` | The two (Q)-state probabilities are (1/4\cdot2=1/2) and (3/4\cdot2/3=1/2). Thus (E_Q[X]=(10+4)/2=7); the likelihood ratio also satisfies (E_P[L]=1). |

### Monte Carlo (9/9)

| Stable source | Independent verification |
|---|---|
| `legacy-472` | Bernoulli-proportion standard error is (\sqrt{0.25(0.75)/10000}\approx0.00433). |
| `new-J22` | For (4I\) with (P(I=1)=\pi/4), the single-sample variance is (16p(1-p)); dividing its standard deviation by 100 gives SE about 0.0164. |
| `new-V38` | The antithetic pair satisfies ((U+(1-U))/2=1/2) identically, so variance is zero. |
| `new-R29` | Standard error of the mean is (0.492/\sqrt{10000}=0.00492). |
| `new-R31` | (1.96\sqrt{0.3(0.7)/2500}\approx0.01796), so the 95% half-width is 0.0180. |
| `new-J23` | Relative SE is (\sqrt{(1-p)/(np)}\approx0.0272), or 2.7%. |
| `new-V37` | Setting relative SE to 0.1 gives (n=(1-p)/(p(0.1)^2)\approx73,974), consistent with the listed 73,980 after rounding. |
| `new-K14` | For target (N(0,1)) and proposal (N(4,1)), (p(y)/q(y)=e^{8-4y}). Multiplying this weight by (1_{y>4}) gives an unbiased tail estimator. |
| `new-R30` | (E[Ue^U]=1), (E[e^U]=e-1), and (E[U]=1/2). Thus (operatorname{Cov}(e^U,U)=1-(e-1)/2\approx0.14086). Dividing by (operatorname{Var}(U)=1/12) gives optimal control coefficient about 1.69. |

### Markov chain Monte Carlo (9/9)

| Stable source | Independent verification |
|---|---|
| `new-J20` | Symmetric random-walk Metropolis acceptance from 0 to 1 under a standard normal target is (\min(1,e^{-1/2})\approx0.607). |
| `new-J21` | From state 2 to state 1, the Metropolis acceptance probability is ((1/4)/(3/4)=1/3). |
| `new-V39` | Stationary flow balance gives (0.2\pi_1=0.4\pi_2), hence (pi_1=2/3). |
| `new-V40` | Given (y=0.4), the triangular support makes (X\mid Y=y\sim U(0,0.6)), with mean 0.3. |
| `new-W19` | Solve (10(0.9)^t<0.1): (t>\ln(0.01)/\ln(0.9)\approx43.7), so the first integer is 44. |
| `new-W21` | Detailed balance ((1/3)(0.4)=(2/3)P(2\to1)) gives transition probability 0.2. |
| `new-K13` | From state 2, proposal probability for state 1 is 1/2 and acceptance probability is 1/2; total move probability is 1/4. |
| `new-W20` | One full Gibbs cycle transmits dependence twice: (Y=\rho X+\epsilon_1), then (X'=\rho Y+\epsilon_2). The lag-1 coefficient is (\rho^2=0.81). |
| `new-W18` | The asymmetric Metropolis–Hastings acceptance from 2 to 1 is ((0.2\cdot1)/(0.8\cdot0.5)=0.5). Multiplying by proposal probability 0.5 gives 0.25. |

### Quality observations

- The change-of-measure bank distinguishes the Radon–Nikodym identity, importance-sampling direction, and pricing-measure interpretation.
- Monte Carlo includes rare-event relative error, antithetic and control variates, and a concrete importance-sampling likelihood ratio rather than only standard-error substitutions.
- MCMC covers Metropolis and Metropolis–Hastings acceptance, detailed balance, Gibbs conditionals, and autocorrelation under strong dependence.
- No answer-key mismatch was found in these 22 items.

**Updated cumulative unique cold-solve total: 518 of 638 active questions across 52 complete lesson banks.** There are 120 active questions outside this targeted cold-solve record.


## 53rd–55th lesson banks: Gamma/Beta laws, normal distribution, and likelihood estimation (26/26)

Three complete banks were independently checked.

### Gamma and Beta distributions (9/9)

| Stable source | Independent verification |
|---|---|
| `new-V10` | Gamma(shape 4, rate 2) has variance (4/2^2=1). |
| `new-V11` | Beta(3,3) variance is (9/[6^2(7)]=1/28\approx0.0357). |
| `new-R13` | Beta(2,8) variance is (16/[10^2(11)]\approx0.0145). |
| `new-N31` | For independent Exp(1) and Exp(2), (E[\max]=E[X]+E[Y]-E[\min]=1+1/2-1/3=7/6). |
| `new-G26` | The median of three IID uniforms is Beta(2,2), with variance (4/[4^2(5)]=1/20=0.05). |
| `new-V12` | Independent Gamma(2,1) and Gamma(3,1) sum to Gamma(5,1). The tail at 5 is (P(\operatorname{Pois}(5)\le4)\approx0.440). |
| `new-R14` | A Gamma(5,1) variable is the fifth arrival time of a rate-1 Poisson process. (P(X\le3)=P(\operatorname{Pois}(3)\ge5)\approx0.185). |
| `new-R15` | For Beta(2,3), (P(X>1/2)=5/16), from integrating the density or the Beta–Binomial identity. |
| `new-K22` | For independent Gamma(3,1) and Gamma(2,1), (X/(X+Y)\sim\operatorname{Beta}(3,2)). Its probability below 1/2 is (5/16). |

### Normal distribution (9/9)

| Stable source | Independent verification |
|---|---|
| `new-N45` | (X-Y\sim N(-1,5)), so (P(X>Y)=P(Z>1/\sqrt5)\approx0.327). |
| `new-K35` | (E[\max(Z,0)]=\int_0^\infty z\phi(z)dz=\phi(0)=1/\sqrt{2\pi}\approx0.399). |
| `new-R35` | The 90th percentile is (50+1.28(10)=62.8). |
| `new-R36` | (Z_1^2+Z_2^2+Z_3^2\sim\chi^2_3), with variance (2(3)=6). |
| `new-K23` | (\max(X,Y)=(X+Y)/2+|X-Y|/2); since (X-Y\sim N(0,2)), the expectation is (1/\sqrt\pi\approx0.564). |
| `new-G28` | (E[Z\mid Z>1]=\phi(1)/(1-\Phi(1))\approx1.525). |
| `new-G29` | The standard-normal MGF at 1 gives (E[e^Z]=e^{1/2}\approx1.649). |
| `new-G32` | Rotational symmetry makes the sector (X>Y>0) a 45-degree sector out of 360 degrees, probability (1/8). |
| `new-G30` | (E[(e^Z-1)^+]=e^{1/2}\Phi(1)-1/2\approx0.887). |

### Likelihood and estimation (8/8)

| Stable source | Independent verification |
|---|---|
| `new-K37` | For IID observations with variance 8, (E[\sum(X_i-\bar X)^2]=(n-1)8=24). Dividing by 4 gives (E[S^2]=6). |
| `new-H33` | Exponential-rate log-likelihood is (n\ln\lambda-\lambda\sum x_i); MLE is (n/\sum x_i=3/12=0.25). |
| `new-H34` | For 100 fair tosses, (\operatorname{sd}(\hat p)=\sqrt{0.25/100}=0.05). |
| `new-H35` | By MLE invariance, estimate (p(1-p)) by (0.2(0.8)=0.16). |
| `new-V29` | The normal MLE variance divides the residual sum of squares by (n): ((4+0+4)/3=8/3\approx2.667). |
| `new-V30` | For geometric observations 3, 5, 4, the MLE is (n/\sum x_i=3/12=1/4). |
| `new-R22` | Plug-in standard error for the Poisson sample mean is (\sqrt{\hat\lambda/n}=\sqrt{1.5/4}\approx0.612). |
| `new-K19` | For (n=4) uniforms on ((0,\theta)), (E[X_{(n)}]=n\theta/(n+1)). The unbiased estimator is ((n+1)X_{(n)}/n=7.5). |

### Assumption correction

The sample-variance question `new-K37` previously specified independent observations with common variance but did not specify a common mean. The identity (E[\sum(X_i-\bar X)^2]=(n-1)\sigma^2) requires a common mean as well. I tightened the prompt to say the observations are IID. The keyed answer remains 6.

### Quality observations

- The Gamma/Beta bank links conjugate-looking distributional identities to Poisson arrival times and order statistics.
- The normal bank includes truncated expectations, maxima, radial/order-statistic geometry, and a lognormal option payoff.
- The estimation bank distinguishes MLE variance from unbiased sample variance, plug-in standard errors, and finite-sample bias correction for a uniform endpoint estimator.
- No answer-key mismatch was found in these 26 items.

**Updated cumulative unique cold-solve total: 544 of 638 active questions across 55 complete lesson banks.** There are 94 active questions outside this targeted cold-solve record.


## 56th–58th lesson banks: Confidence/testing, Bayesian computation, and Brownian motion (26/26)

Three complete banks were independently checked.

### Confidence intervals and hypothesis tests (9/9)

| Stable source | Independent verification |
|---|---|
| `new-M07` | The number of successful 95% intervals is Binomial(10,0.95); exactly nine has probability (10(0.95)^9(0.05)\approx0.315). |
| `new-H30` | Margin (1.96(2)/\sqrt n=0.1) gives (n=(39.2)^2=1536.64), so at least 1537 observations are required. |
| `new-H32` | Under a fair coin, the two-sided probability of 9 or 10 heads, or 0 or 1 heads, is (2(11/1024)=22/1024\approx0.0215). |
| `new-V31` | Standard error is (\sqrt{0.3(0.7)/400}\approx0.02291); margin is (1.96(0.02291)\approx0.045). |
| `new-V32` | For five independent true nulls tested at 0.05, family-wise false-positive probability is (1-0.95^5\approx0.226). |
| `new-W33` | Two-sided z-test p-value is (2[1-\Phi(2.5)]\approx0.0124). |
| `new-W35` | A 95% interval and a two-sided 5% test based on the same data are dual: 4 outside (2.1,3.9) means reject at 5%, not necessarily at 1%. |
| `new-H31` | Under the alternative mean 1, the standard error is 1/3 and the rejection threshold is (1.645/3). Power is (P(Z>-1.355)\approx0.912). |
| `new-W34` | Bonferroni level 0.0025 across 20 independent true nulls gives exact family-wise error (1-(1-0.0025)^{20}\approx0.0488). |

### Bayesian computation (9/9)

| Stable source | Independent verification |
|---|---|
| `legacy-478` | Approximate effective sample size is (n/\tau=2000/8=250). |
| `new-J14` | For a standard bivariate normal with (ho=0.8), (\operatorname{Var}(X\mid Y=y)=1-\rho^2=0.36). |
| `new-V41` | (6x(1-x)) is maximised at (x=1/2), where it equals 1.5; this is the minimal rejection envelope constant for a uniform proposal. |
| `new-W25` | With equal priors, posterior weight for (p=0.8) is (0.8^3(0.2)/[0.2^3(0.8)+0.5^3(0.5)+0.8^3(0.2)]\approx0.598). |
| `new-W26` | Integrating the shared unknown bias gives (P(HH)=\int_0^1p^2dp=1/3), larger than (1/4) for a known fair coin. |
| `legacy-479` | (\hat R\) near 1 does not establish convergence when trace plots show chains trapped in distinct regions; conflicting diagnostics require further investigation. |
| `new-M12` | With autocorrelation (ho_k=0.5^k), integrated autocorrelation time is (1+2\sum_{k\ge1}0.5^k=3), so ESS is about (1000/3=333). |
| `new-V42` | Normalised weights have squared sum (0.5^2+0.25^2+0.25^2=0.375), so importance-sampling ESS is (1/0.375=8/3\approx2.67). |
| `new-W27` | At posterior mode 0.7, (-\ell''=7/0.7^2+3/0.3^2\approx47.62). Laplace variance is about 0.021 and standard deviation about 0.145. |

### Brownian motion and Gaussian processes (8/8)

| Stable source | Independent verification |
|---|---|
| `brownian-core-01` | For (s<t), (W_t=W_s+(W_t-W_s)) with independent increment, so (\operatorname{Cov}(W_s,W_t)=\operatorname{Var}(W_s)=s). |
| `brownian-core-02` | Reflection principle gives (P(\max_{u\le4}W_u\ge2)=2[1-\Phi(2/\sqrt4)]\approx0.3173). |
| `brownian-core-03` | Geometric Brownian motion has lognormal mean/median ratio (e^{\sigma^2t/2}); this converts median growth (\mu-\sigma^2/2) into arithmetic mean growth (mu). |
| `new-OU-01` | OU conditional mean is (\theta+(X_s-\theta)e^{-\kappa(t-s)}). |
| `new-OU-02` | OU conditional variance is (\sigma^2[1-e^{-2\kappa(t-s)}]/(2\kappa)), zero at (t=s) and tending to stationary variance at long lags. |
| `new-OU-03` | Half-life solves (e^{-0.4h}=1/2), so (h=\ln2/0.4\approx1.733) years. |
| `new-OU-04` | Stationary OU covariance at lag 0.4 is ((\sigma^2/2\kappa)e^{-\kappa(0.4)}=(4/3)e^{-0.6}\approx0.732). |
| `new-GP-01` | A Gaussian process is characterised by every finite vector of coordinates being jointly Gaussian, equivalently every finite linear combination being normally distributed. |

### Quality observations

- The testing bank distinguishes confidence-interval coverage from the probability that a particular interval covers, pointwise significance from family-wise error, p-values from power, and test/interval duality.
- Bayesian computation covers ESS under autocorrelation, rejection sampling, posterior integration, weight degeneracy, and the limits of scalar convergence diagnostics.
- The Brownian/OU bank connects independent increments, reflection, lognormal mean/median, mean reversion, and Gaussian-process finite-dimensional distributions.
- No answer-key mismatch was found in these 26 items.

**Updated cumulative unique cold-solve total: 570 of 638 active questions across 58 complete lesson banks.** There are 68 active questions outside this targeted cold-solve record.


## Additional lesson bank: Finite-chain absorption and gambler's ruin (8/8)

All eight active items in `gamblers-ruin` were independently checked using first-step equations and transient-matrix systems.

| Stable source | Independent verification |
|---|---|
| `legacy-325` | Hitting probability satisfies (h_i=\sum_jP_{ij}h_j) at transient states, with boundary values 0 on (L) and 1 on (U). |
| `gamblers-ruin-b05` | (h_A=h_B/2), (h_B=h_A/2+1/2), giving (h_A=1/3). |
| `new-P10` | For (h_i=P_i(T_U<T_L)), the absorbing boundary values are (h=0) on (L) and (h=1) on (U). |
| `new-N23` | First-step equations (h=Qh+r) rearrange to ((I-Q)h=r), under the stated row-transition convention. |
| `new-F16` | The first-step equation follows by partitioning paths according to the next state and applying the Markov property; independence of states is not assumed. |
| `gamblers-ruin-b07` | (h_A=(3/4)h_B), (h_B=(1/2)h_A+1/2). Solving gives (h_A=3/5=0.6). |
| `gamblers-ruin-b09` | Expected absorption equations (t_A=1+t_B/2), (t_B=1+t_A/2) give (t_A=2) transitions. |
| `new-F40` | In a finite chain, absence of a closed communicating class outside the absorbing sets ensures eventual entry into an absorbing set from every transient state. |

### Quality observations

- The bank distinguishes hitting probabilities from expected hitting times, boundary conditions from transient equations, and the vector equation ((I-Q)h=r) from an incoming-transition transpose.
- It makes the almost-sure absorption condition explicit rather than assuming that the mere existence of an absorbing state is enough.
- No answer-key mismatch was found in this eight-item bank.

**Updated cumulative unique cold-solve total: 578 of 638 active questions across 59 complete lesson banks.** There are 60 active questions outside this targeted cold-solve record.


## Additional lesson bank: Markov-chain analysis and pattern waiting times (11/11)

All eleven active items in `markov-chain-analysis` were independently checked.

| Stable source | Independent verification |
|---|---|
| `legacy-451` | Stationary flow balance (0.2\pi_1=0.3\pi_2), with total mass one, gives (pi=(0.6,0.4)). |
| `new-N21` | Rainy-state balance is (0.3\pi_R=0.2\pi_S); normalisation gives long-run rainy fraction 0.4. |
| `new-P04` | First-step equations for pattern waiting times give (E[T(HH)]=6) and (E[T(HT)]=4); self-overlap changes the expected wait. |
| `new-P13` | For three consecutive heads, run-length first-step equations give expected wait 14 tosses. |
| `new-N17` | Pattern waiting times are HHH=14, HTH=10, THT=10, HHT=8; HHH has the longest self-overlap and longest expected wait. |
| `new-N19` | After the first die roll, each further roll matches the previous face with probability 1/6. Expected further wait is 6, plus the initial roll: 7. |
| `new-N20` | On an 8-cycle, hitting the opposite point is the fair-walk absorption problem with barriers four steps away in each direction; expected time is (4\cdot4=16). |
| `new-N22` | Landing probabilities obey (p_n=(p_{n-1}+p_{n-2})/2), with (p_0=1,p_{-1}=0). This gives (p_1=1/2,p_2=3/4,p_3=5/8,p_4=11/16). |
| `new-K25` | The graph's degrees are 3,2,3,3,1, summing to 12. Stationary mass at vertex 1 is (3/12=1/4); mean return time is 4. |
| `new-P08` | Pattern-state first-step equations for HHT versus HTH give (w=1/2+w/4), so HHT wins with probability (2/3). |
| `new-N18` | HHH wins only if the first three tosses are HHH, probability (1/8). Otherwise THH appears first, so Bob's probability is (7/8). |

### Quality observations

- The bank combines stationary distributions and return times with finite-state pattern matching, random walks on graphs, and renewal-style recurrences.
- The pattern questions correctly distinguish equal probabilities in a fixed window from unequal waiting times caused by self-overlap; the pattern-race questions also show that expected waiting-time ratios do not determine which pattern wins.
- No answer-key mismatch was found in this eleven-item bank.

**Updated cumulative unique cold-solve total: 589 of 638 active questions across 60 complete lesson banks.** There are 49 active questions outside this targeted cold-solve record.


## Additional lesson banks: Advanced counting and measure-theoretic convergence (14/14)

Two complete banks were independently checked.

### Advanced counting (9/9)

| Stable source | Independent verification |
|---|---|
| `inclusion-exclusion-b04` | Inclusion–exclusion gives (100-(50+33+20)+(16+10+6)-3=26) integers divisible by none of 2, 3, 5. |
| `inclusion-exclusion-b06` | From 1 to 1000, union size is (333+200+142-(66+47+28)+9=543). |
| `new-W10` | Stars and bars gives ({10+3-1\choose3-1}={12\choose2}=66). |
| `new-R04` | Probability all five birth months differ is (12\cdot11\cdot10\cdot9\cdot8/12^5\approx0.382); collision probability is about 0.618. |
| `inclusion-exclusion-b07` | Onto assignments of five labelled balls to three bins: (3^5-3{2^5}+3=150). |
| `inclusion-exclusion-b09` | (arphi(60)=60(1-1/2)(1-1/3)(1-1/5)=16). |
| `new-N41` | The union of three record fields has size (60+45+35-25-15-20+10=90); 10 records contain none. |
| `new-N42` | Inclusion–exclusion over six missing faces gives (\sum_{k=0}^6(-1)^k{6\choose k}((6-k)/6)^{10}\approx0.272). |
| `new-K30` | Non-decreasing triples from six faces correspond to multisets of size 3: ({8\choose3}=56) out of 216 ordered outcomes, probability (56/216\approx0.259). |

### Measure-theoretic foundations (5/5)

| Stable source | Independent verification |
|---|---|
| `new-MEASURE-01` | For nonnegative measurable (X_n\uparrow X), monotone convergence gives (E[X_n]\uparrow E[X]), including an infinite limit. |
| `new-MEASURE-02` | (X_n=n1_{(0,1/n)}	o0) almost everywhere, but (E[X_n]=n(1/n)=1) for every (n). |
| `new-MEASURE-03` | Almost-sure convergence plus an integrable dominating variable gives (E[|X_n-X|]\to0) and (E[X_n]\to E[X]) by dominated convergence. |
| `new-MEASURE-04` | Fatou's lemma gives (E[\liminf X_n]\le\liminf E[X_n]) for nonnegative measurable variables. |
| `new-MEASURE-05` | For (X_n=n1_{\{U<1/n\}}), every (K) admits (n>K) with (E[|X_n|1_{|X_n|>K}]=1). The family is not uniformly integrable despite bounded expectations and almost-sure convergence to zero. |

### Quality observations

- Advanced counting combines inclusion–exclusion, onto functions, Euler's totient function, and occupancy rather than treating each as an isolated formula.
- The measure-theory bank correctly separates monotone convergence, dominated convergence, Fatou's one-sided inequality, and uniform integrability. The rare-large-value example demonstrates why bounded expectations do not imply uniform integrability.
- No answer-key mismatch was found in these fourteen items.

**Updated cumulative unique cold-solve total: 603 of 638 active questions across 62 complete lesson banks.** There are 35 active questions outside this targeted cold-solve record.


## Additional lesson bank: Simpson's paradox and evidential reasoning (17/17)

All seventeen active items in `simpson-prosecutor` were independently checked, including the multi-select items.

| Stable source | Independent verification |
|---|---|
| `new-V05` | Weighted mean is ((10\cdot70+40\cdot90)/50=86). |
| `new-V04` | Posterior guilt probability is (0.01/[0.01+0.99(0.001)]\approx0.910). |
| `repair-345` | A beats B in both stone-size strata, but aggregate rates are A (273/350=0.78), B (289/350\approx0.826); the reversal is Simpson's paradox. |
| `new-M15` | Standardising women's department mix to men's weights gives (0.8(17/20)+0.2(10/80)=0.705). |
| `new-SP1` | Prior guilt probability is (1/5{,}000{,}000); posterior after a match is approximately (1/(1+5)=1/6). |
| `new-W22` | A wins within both pitcher strata (0.40 vs 0.35; 0.30 vs 0.25), but aggregate rates are A (34/110\approx0.309), B (40/120\approx0.333). |
| `new-W23` | Likelihood ratio is (1/0.001=1000); it multiplies prior odds and does not itself equal posterior probability. |
| `new-W24` | True positives (=100(0.8)=80); false positives (=900(0.05)=45). Positive predictive value (=80/125=0.64). |
| `priority-simpson-01` | Two conditionally independent positive tests multiply prior odds by (9^2), not by a single likelihood ratio and not independently of the prior. |
| `priority-simpson-02` | Different treatment weights across strata can reverse an aggregate comparison even when A wins in each stratum. |
| `priority-simpson-03` | Prior odds (1:999) multiplied by LR 100 give posterior odds (100:999\approx1:10). |
| `priority-simpson-04` | To rule out a weighting reversal, one needs treatment-specific stratum rates and the corresponding stratum weights, not only aggregate totals. |
| `simpson-prosecutor-b05` | Prior (10^{-5}), false-match probability (10^{-3}); posterior is (10^{-5}/[10^{-5}+(1-10^{-5})10^{-3}]\approx0.0099). |
| `simpson-prosecutor-b06` | Correct multi-select: subgroup rates aggregate as weighted averages; Simpson reversal can occur without arithmetic error; within-stratum comparison is relevant when the stratum is a genuine confounder. |
| `simpson-prosecutor-b07` | Prior (10^{-6}), false-match probability (10^{-5}); posterior guilt probability is approximately (10^{-6}/(10^{-6}+10^{-5})=1/11\approx0.0909). |
| `simpson-prosecutor-b08` | Identical stratum weights for A and B preserve the within-stratum ordering under aggregation; a reversal is impossible if A is higher in every stratum. |
| `simpson-prosecutor-b09` | Correct multi-select: prosecutor's fallacy, defence-attorney fallacy, and base-rate neglect are fallacies; multiplying prior odds by a likelihood ratio is valid Bayes reasoning. |

### Quality observations

- The bank connects Simpson reversals to actual subgroup data, standardisation, and the mathematical structure of weighted averages.
- The forensic examples distinguish (P(\text{match}\mid\text{innocent})) from (P(\text{innocent}\mid\text{match})), and likelihood ratios from posterior odds.
- The multi-select items are logically consistent with their answer arrays. The examples are useful for testing base-rate reasoning, though some numerical variants repeat the same Bayes calculation at different population scales.
- No answer-key mismatch was found in this seventeen-item bank.

**Updated cumulative unique cold-solve total: 620 of 638 active questions across the 63 lesson banks.** There are 18 active questions outside this targeted cold-solve record. Although every bank has been represented, the 18-item difference is not yet reconciled at source-key level. The separate Chapter 2 audit records independent answer-key checks for all 68 active Chapter 2 items; overlap between that record and this cumulative count must be reconciled before describing the 18 as unchecked.


## 46th lesson bank: Reliability and hazard functions (9/9)

All nine active items in `reliability-hazards` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-R41` | Exponential memorylessness gives (E[T-5\mid T>5]=10) years. |
| `new-R42` | A three-component series system requires all components: (0.9^3=0.729). |
| `new-K11` | (h(t)=2t) gives cumulative hazard (H(1)=\int_0^1 2s\,ds=1), so (S(1)=e^{-1}\approx0.368). |
| `new-J12` | The minimum of independent exponentials with rates 1 and 2 has rate 3 and mean (1/3) year. |
| `new-V36` | Parallel reliability at time 1 is (1-(1-e^{-1})^2\approx0.600). |
| `new-R43` | For two parallel Exp(0.5) lifetimes, (E[\max(X,Y)]=E[X]+E[Y]-E[\min(X,Y)]=2+2-1=3) years. |
| `new-K12` | Survival updates the equal prior odds: (P(\text{long}\mid T>5)=e^{-0.5}/(e^{-0.5}+e^{-5})\approx0.989). |
| `new-J13` | A 2-out-of-3 system fails at the second component failure. The successive rates are 3 and 2, so its mean lifetime is (1/3+1/2=5/6\approx0.833) years. |
| `new-V35` | The median solves (e^{-t^2}=1/2), giving (t=\sqrt{\ln2}\approx0.833) years. |

### Quality observations

- The bank distinguishes series and parallel structures, k-out-of-n systems, time-varying hazard, exponential memorylessness, and Bayesian updating from survival.
- The parallel-system expectation is correctly computed through the maximum identity; the 2-out-of-3 expectation uses order statistics of exponential failure times.
- The two hazard-function questions test cumulative hazard-to-survival conversion and inversion of a survival function for a quantile.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 483 of 638 active questions across 46 complete lesson banks.** There are 155 active questions outside this targeted cold-solve record.


## 47th lesson bank: Bayesian computation and Monte Carlo diagnostics (9/9)

All nine active items in `bayesian-computation` were independently checked.

| Stable source | Independent verification |
|---|---|
| `legacy-478` | With integrated autocorrelation time (\tau=8), (n_{\rm eff}\approx2000/8=250). |
| `new-J14` | For a standard bivariate normal with correlation 0.8, (\operatorname{Var}(X\mid Y)=1-0.8^2=0.36). |
| `new-V41` | The maximum of (6x(1-x)) on (0,1) occurs at (x=1/2), giving the optimal rejection envelope (M=1.5) and acceptance probability (2/3). |
| `new-W25` | Equal prior weights and likelihoods proportional to (p^3(1-p)) give posterior (0.1024/(0.0064+0.0625+0.1024)\approx0.598) for (p=0.8). |
| `new-W26` | Integrating the likelihood over the uniform prior gives (P(HH)=\int_0^1p^2dp=1/3), not (1/4); the shared latent (p) induces positive marginal dependence. |
| `legacy-479` | Near-one \(\hat R\) cannot override trace plots showing chains stuck in distinct regions; convergence is not established by conflicting diagnostics. |
| `new-M12` | For (\rho_k=0.5^k), integrated autocorrelation time is (1+2\sum_{k\ge1}0.5^k=3), so (n_{\rm eff}\approx1000/3=333). |
| `new-V42` | Normalised weights give (n_{\rm eff}=1/(0.5^2+0.25^2+0.25^2)=8/3\approx2.67). |
| `new-W27` | At the mode (p=0.7), (-\ell''=7/0.7^2+3/0.3^2\approx47.62). Laplace variance is (1/47.62\approx0.021), so SD is (0.145). |

### Quality observations

- The bank covers conditional Gaussian updates, rejection-envelope optimisation, finite-parameter Bayesian updating, prior-predictive dependence, MCMC convergence diagnostics, autocorrelation-adjusted ESS, importance-weight ESS, and Laplace approximation.
- The two ESS questions use different sources of dependence/information loss: serial autocorrelation versus unequal importance weights.
- The diagnostic question correctly treats (\hat R) as evidence rather than a convergence proof; separated/stuck traces prevent a positive conclusion even if one scalar diagnostic looks reassuring.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 492 of 638 active questions across 47 complete lesson banks.** There are 146 active questions outside this targeted cold-solve record.


## 48th lesson bank: Markov chain Monte Carlo (9/9)

All nine active items in `mcmc` were independently checked from the transition and acceptance kernels.

| Stable source | Independent verification |
|---|---|
| `new-J20` | For a symmetric random-walk proposal from 0 to 1 under a standard normal target, acceptance is (\min(1,e^{-1/2})=e^{-1/2}\approx0.607). |
| `new-J21` | The two-state Metropolis move from mass (3/4) to mass (1/4) is accepted with probability ((1/4)/(3/4)=1/3); detailed balance gives equal stationary flows (1/4). |
| `new-V39` | Stationarity requires (0.2\pi_1=0.4\pi_2); normalising gives ((\pi_1,\pi_2)=(2/3,1/3)). |
| `new-V40` | Under the uniform triangular target, (X\mid Y=0.4\sim U(0,0.6)), with mean 0.3. |
| `new-W19` | Solve (10(0.9)^t<0.1): (t>\ln(0.01)/\ln(0.9)\approx43.71), so the first integer is 44. |
| `new-W21` | Detailed balance for target ((1/3,2/3)) gives ((1/3)(0.4)=(2/3)P(2\to1)), hence 0.2. |
| `new-K13` | From state 2, proposal probability for state 1 is (1/2), and acceptance is (1/2); the one-step transition probability is (1/4). |
| `new-W20` | One full systematic Gibbs cycle transmits the dependence factor twice: (X' = \rho^2X+\text{noise}), so lag-one correlation is (0.9^2=0.81). |
| `new-W18` | The asymmetric Metropolis–Hastings acceptance probability for 2→1 is ((0.2\cdot1)/(0.8\cdot0.5)=0.5); including the proposal probability 0.5 gives transition probability 0.25. Detailed balance is satisfied. |

### Quality observations

- The bank distinguishes target stationary probabilities from transition probabilities, proposal probabilities from accepted-move probabilities, and symmetric Metropolis from asymmetric Metropolis–Hastings corrections.
- The Gibbs examples include both a conditional update on a constrained region and the induced autocorrelation under a full systematic sweep.
- Several finite-state examples are short detailed-balance exercises. The asymmetric-proposal item is the strongest check that the proposal-density correction is not omitted.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 501 of 638 active questions across 48 complete lesson banks.** There are 137 active questions outside this targeted cold-solve record.


## 49th lesson bank: Markov chains and recurrence (9/9)

All nine active items in `markov` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-M11` | Stationarity gives ((\pi_1,\pi_2)=(5/6,1/6)); Kac's return-time identity gives (E_1[T_1^+]=1/\pi_1=6/5=1.2). Direct first-step conditioning agrees. |
| `new-J04` | The transition matrix is symmetric under exchanging states 1 and 3; flow balance gives (pi=(1/4,1/2,1/4)). |
| `new-J06` | The two-step return probability is (P_{11}^{(2)}=0.7^2+0.3(0.6)=0.67). |
| `new-V33` | On the four-cycle, exactly two of the four equally likely two-step paths return to the start, giving probability (1/2). |
| `new-R26` | For a fair walk absorbed at 0 and 4 from 2, (E[T]=i(N-i)=2\cdot2=4). |
| `new-R27` | Reversibility gives (0.2(0.3)=0.3P(2\to1)), hence (P(2\to1)=0.2). |
| `new-R28` | The simple random walk on a star has stationary mass proportional to degree; the centre has mass (4/(4+4)=1/2). |
| `new-J05` | First-step equations (E_1=1+0.5E_1+0.5E_2), (E_2=1+0.25E_1) solve to (E_1=4), (E_2=2). |
| `new-V34` | The three-state chain has stationary distribution ((1/4,1/2,1/4)), so the mean return time to state 0 is 4. |

### Quality observations

- The bank includes stationary distributions, return-time identities, multi-step transition probabilities, absorbing-chain equations, reversibility, and random walks on graphs.
- The two return-time questions use different justifications (stationary recurrence and direct first-step conditioning); the absorbing-chain question requires solving coupled equations.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 510 of 638 active questions across 49 complete lesson banks.** There are 128 active questions outside this targeted cold-solve record.


## 50th lesson bank: Advanced Markov-chain analysis and pattern waiting times (11/11)

All eleven active items in `markov-chain-analysis` were independently checked.

| Stable source | Independent verification |
|---|---|
| `legacy-451` | For (P=[[0.8,0.2],[0.3,0.7]]), balance gives (pi_1:pi_2=3:2), hence (pi=(0.6,0.4)). |
| `new-N21` | Rainy-day stationarity solves (0.3\pi_R=0.2(1-\pi_R)), giving (pi_R=0.4). |
| `new-P04` | Pattern-state first-step equations give expected waiting times 6 for HH and 4 for HT; the overlap after a failed match changes the state. |
| `new-P13` | For three consecutive heads, the run-length recurrence gives expected wait (2+4+8=14) tosses. |
| `new-N17` | Pattern-overlap calculations give expected waits HHH=14, HTH=10, THT=10, HHT=8; HHH is largest. |
| `new-N19` | After the first die roll, each additional roll matches the previous face with probability (1/6); expected additional rolls 6, total 7. |
| `new-N20` | On the 8-cycle, the target opposite the start is distance 4 in either direction; the equivalent gambler's-ruin mean is (4\cdot4=16). |
| `new-N22` | Landing probabilities obey (p_n=(p_{n-1}+p_{n-2})/2), with (p_0=1,p_{-1}=0); (p_1=1/2,p_2=3/4,p_3=5/8,p_4=11/16). |
| `new-K25` | The graph degrees are (3,2,3,3,1), total 12; stationary mass at vertex 1 is (3/12=1/4), so mean return time is 4. |
| `new-P08` | Pattern-state recursion for HHT versus HTH gives (w=1/2+w/4), so (P(\text{HHT first})=2/3). |
| `new-N18` | HHH wins only if the first three tosses are HHH; otherwise THH appears before a third consecutive head, so (P(\text{THH first})=7/8). |

### Quality observations

- This bank goes beyond stationary distributions to recurrence, hitting times, graph walks, pattern automata, and competing-pattern probabilities.
- The pattern questions are materially distinct: expected waiting time, longest waiting time, and probability of winning a race between patterns are different quantities and require different state recursions.
- The graph return-time item uses the degree-proportional stationary law for a connected undirected graph; the cycle hitting-time item uses an absorbing-walk reduction.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 521 of 638 active questions across 50 complete lesson banks.** There are 117 active questions outside this targeted cold-solve record.


## 51st lesson bank: Confidence intervals and hypothesis tests (9/9)

All nine active items in `confidence-hypothesis-tests` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-M07` | Under independent 95%-coverage procedures, the number of intervals covering their targets is Binomial(10,0.95); (P(X=9)=10(0.95)^9(0.05)\approx0.315). |
| `new-H30` | The stated margin equation gives (n=(1.96\cdot2/0.1)^2=1536.64); round up to 1537. |
| `new-H32` | Under the fair-coin null, the two-sided probability of 9 or 10 heads or 0 or 1 heads is (2(11/1024)=22/1024\approx0.0215). |
| `new-V31` | (1.96\sqrt{0.3(0.7)/400}\approx0.0449), so the margin is 0.045. |
| `new-V32` | For five independent tests at level 0.05, familywise false-positive probability is (1-0.95^5\approx0.2262). |
| `new-W33` | The two-sided standard-normal p-value at (z=2.5) is (2[1-\Phi(2.5)]\approx0.0124). |
| `new-W35` | A 95% interval and two-sided 5% test based on the same procedure are dual; 4 outside (2.1,3.9) is rejected at 5%, not necessarily at 1%. |
| `new-H31` | Under the stated normal model, power is (P(\bar X>1.645/3\mid\mu=1)=\Phi(1.355)\approx0.912). |
| `new-W34` | With 20 independent tests at 0.0025, familywise error is (1-(0.9975)^{20}\approx0.0488), just below 0.05. |

### Assumption correction

The power calculation used a small sample ((n=9)) and a normal critical value. Independence and a known standard deviation alone do not make the sample mean exactly normal. I corrected the prompt to state that the observations are IID normal with known standard deviation, making the z-test power calculation exact under the model.

### Quality observations

- The bank covers interval coverage as a random count, sample-size design, exact binomial p-values, standard errors, familywise error, p-values, confidence-test duality, and power.
- The familywise-error questions correctly distinguish the exact independent-test probability from the Bonferroni upper bound.
- No answer-key mismatch was found; the exact-normality assumption in the power prompt has been made explicit.


## 52nd lesson bank: Likelihood and point estimation (8/8)

All eight active items in `likelihood-estimation` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-K37` | For (n=4), (E[\sum(X_i-\bar X)^2]=(n-1)\sigma^2=24); dividing by 4 gives expected value 6. |
| `new-H33` | Exponential-rate likelihood gives (\hat\lambda=n/\sum x_i=3/12=0.25). |
| `new-H34` | For 100 Bernoulli(1/2) trials, (\operatorname{sd}(\hat p)=\sqrt{0.25/100}=0.05). |
| `new-H35` | MLE invariance gives estimate (\hat p(1-\hat p)=0.2(0.8)=0.16). |
| `new-V29` | The normal likelihood MLE of variance divides the residual sum of squares 8 by (n=3), giving (8/3\approx2.667); it is not the unbiased (n-1) estimator. |
| `new-V30` | Geometric likelihood for trial counts including the success gives (\hat p=n/\sum x_i=3/12=0.25). |
| `new-R22` | For the Poisson sample mean, estimated variance is (1.5/4=0.375), giving standard error (\sqrt{0.375}\approx0.612). |
| `new-K19` | For the maximum of four IID Uniform(0,θ) observations, (E[X_{(4)}]=4\theta/5); multiplying the observed maximum 6 by (5/4) gives unbiased estimate 7.5. |

### Quality observations

- The bank distinguishes MLE from unbiased estimation, variance from standard error, and transformations of MLEs from direct re-estimation.
- The uniform-maximum estimator is the most reasoning-intensive item; it uses the order-statistic expectation to construct an unbiased estimator.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 538 of 638 active questions across 52 complete lesson banks.** There are 100 active questions outside this targeted cold-solve record.


## 53rd lesson bank: Measure-theoretic convergence and integration (5/5)

All five active items in `measure-theoretic-foundations` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-MEASURE-01` | For measurable (0\le X_n\uparrow X), monotone convergence gives (E[X_n]\uparrow E[X]), including an infinite limit. |
| `new-MEASURE-02` | For each fixed (x>0), eventually (n\ge1/x) and (X_n(x)=0), so convergence is almost sure; yet (E[X_n]=n(1/n)=1). |
| `new-MEASURE-03` | Almost-sure convergence plus an integrable common bound gives (E|X_n-X|\to0) by dominated convergence, hence (E[X_n]\to E[X]). |
| `new-MEASURE-04` | Fatou's lemma for nonnegative measurable variables states (E[\liminf X_n]\le\liminf E[X_n]). |
| `new-MEASURE-05` | For every (K), choose (n>K); then (E[X_n1_{X_n>K}]=n(1/n)=1). The family is not uniformly integrable despite bounded expectations and almost-sure convergence to zero. |

### Quality observations

- The bank distinguishes monotone convergence, dominated convergence, Fatou's one-sided inequality, and uniform integrability.
- The spike sequence is used twice for different purposes: first to disprove interchange of limits and expectations, then to identify the missing uniform-integrability condition.
- The explanations correctly avoid treating bounded first moments as sufficient for uniform integrability.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 543 of 638 active questions across 53 complete lesson banks.** There are 95 active questions outside this targeted cold-solve record.


## 54th lesson bank: Multivariate normal distributions (4/4)

All four active items in `multivariate-normal` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-MVN-01` | (\operatorname{Cov}(AX+b)=A\Sigma A^T); the deterministic translation contributes no covariance. |
| `new-MVN-02` | For jointly Gaussian variables, zero covariance implies independence; this implication is not valid for arbitrary distributions. |
| `new-MVN-03` | (\operatorname{Var}(Y\mid X=x)=\sigma_Y^2(1-\rho^2)=9(0.75)=6.75), independent of (x). |
| `new-MVN-04` | (\operatorname{Cov}(X+Y,X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)=0). The transformed pair remains jointly Gaussian, so the zero covariance gives independence. |

### Quality observations

- The bank tests affine covariance propagation, the special independence property of joint Gaussianity, conditional variance, and linear transformations.
- The final item requires both a covariance calculation and recognition that joint Gaussianity is preserved under linear maps.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 547 of 638 active questions across 54 complete lesson banks.** There are 91 active questions outside this targeted cold-solve record.


## 55th lesson bank: Copulas and dependence structure (4/4)

All four active items in `copulas-dependence` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-COPULA-01` | Sklar's theorem represents a joint distribution using its marginal CDFs and a copula; the copula is unique when all margins are continuous. |
| `new-COPULA-02` | A Gaussian copula with (|\rho|<1) has zero asymptotic upper- and lower-tail dependence, despite possible strong dependence at finite thresholds. |
| `new-COPULA-03` | Gaussian-copula Kendall correlation is (\tau=(2/\pi)\arcsin(\rho)); at (ho=0.5), (\tau=1/3). |
| `new-COPULA-04` | The sharp Fréchet–Hoeffding bounds are (\max(u+v-1,0)\le C(u,v)\le\min(u,v)). At (0.8,0.7), this is (0.5\le C\le0.7). |

### Quality observations

- The bank distinguishes marginal distributions from dependence, rank correlation from the copula parameter, asymptotic tail dependence from finite-threshold co-movement, and independence from sharp universal bounds.
- The Fréchet–Hoeffding question explicitly prevents the independence value (uv) from being mistaken for a universal lower bound.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 551 of 638 active questions across 55 complete lesson banks.** There are 87 active questions outside this targeted cold-solve record.


## 56th lesson bank: Heavy tails and extremes (4/4)

All four active items in `heavy-tails-extremes` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-TAIL-01` | For Pareto tail index (alpha), (E[X^k]<\infty) precisely when (k<\alpha); the boundary (k=\alpha) diverges logarithmically. |
| `new-TAIL-02` | Setting (nP(X>x)\asymp1) for a Pareto tail gives the sample-maximum scale (M_n\asymp n^{1/\alpha}). |
| `new-TAIL-03` | For (1<\alpha<2), the mean is finite and variance infinite. The IID strong law still applies under finite first absolute moment, but the classical finite-variance CLT does not. |
| `new-TAIL-04` | A single exceedance probability is (0.008); independence gives (P(M_{100}>10)=1-(1-0.008)^{100}\approx0.552). The union-bound sum 0.8 is not the exact value. |

### Quality observations

- The bank links tail-index moment conditions to maxima, laws of large numbers, and the limits of the classical CLT.
- The maximum-exceedance question distinguishes the exact independent formula from a union-bound approximation.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 555 of 638 active questions across 56 complete lesson banks.** There are 83 active questions outside this targeted cold-solve record.


## 57th lesson bank: Change of measure and likelihood weighting (4/4)

All four active items in `change-of-measure` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-MEASURECHANGE-01` | If (Q\ll P) and (L=dQ/dP), then (E_Q[X]=E_P[XL]) whenever the relevant expectation is well-defined. |
| `new-MEASURECHANGE-02` | To estimate (E_P[h(X)]) using samples from (Q), the unbiased weight is (dP/dQ), under the stated absolute-continuity/support condition. |
| `new-MEASURECHANGE-03` | A risk-neutral measure is a pricing measure under which discounted traded asset prices are martingales; it is not generally the physical forecasting measure. |
| `new-MEASURECHANGE-04` | The likelihood ratio is normalised: (E_P[Z]=(1/4)2+(3/4)(2/3)=1). Then (E_Q[X]=E_P[ZX]=(1/4)2(10)+(3/4)(2/3)(4)=7). |

### Quality observations

- The bank covers Radon–Nikodym weighting, importance sampling, risk-neutral pricing, and finite-state expectation conversion.
- The finite-state example checks both normalisation of the likelihood ratio and the weighted payoff expectation.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 559 of 638 active questions across 57 complete lesson banks.** There are 79 active questions outside this targeted cold-solve record.


## 58th lesson bank: Brownian motion, Gaussian processes, and mean reversion (8/8)

All eight active items in `brownian-motion` were independently checked.

| Stable source | Independent verification |
|---|---|
| `brownian-core-01` | Independent increments give (\operatorname{Cov}(W_s,W_t)=\operatorname{Var}(W_s)=s=\min(s,t)) for (s<t). |
| `brownian-core-02` | The reflection principle gives (P(\sup_{0\le u\le4}W_u\ge2)=2[1-\Phi(2/\sqrt4)]=2[1-\Phi(1)]\approx0.3173). |
| `brownian-core-03` | The lognormal mean is its median multiplied by (e^{\sigma^2t/2}), cancelling the (-\sigma^2t/2) term in the median exponent and giving (E[S_t]=S_0e^{\mu t}). |
| `new-OU-01` | The OU conditional mean is (E[X_t\mid\mathcal F_s]=\theta+(X_s-\theta)e^{-\kappa(t-s)}). |
| `new-OU-02` | The conditional variance is (\sigma^2\int_s^t e^{-2\kappa(t-u)}du=\frac{\sigma^2}{2\kappa}(1-e^{-2\kappa(t-s)})), zero at (t=s). |
| `new-OU-03` | The mean-reversion half-life solves (e^{-\kappa h}=1/2), giving (h=\ln2/0.4\approx1.733) years. |
| `new-OU-04` | Stationary OU covariance is (\frac{\sigma^2}{2\kappa}e^{-\kappa|t-s|}); at the stated values it is ((4/3)e^{-0.6}\approx0.732). |
| `new-GP-01` | A Gaussian process has multivariate-normal finite-dimensional distributions, equivalently every finite linear combination of its coordinates is normal. Normal marginals alone do not suffice. |

### Quality observations

- The bank combines Brownian covariance and path-crossing probability with geometric Brownian mean/median distinction, exact OU conditional moments, mean-reversion half-life, stationary covariance, and the general definition of a Gaussian process.
- The OU formulae are internally consistent at the limiting cases: conditional variance is zero at zero horizon and tends to the stationary variance as the horizon grows.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 567 of 638 active questions across 58 complete lesson banks.** There are 71 active questions outside this targeted cold-solve record.


## 59th lesson bank: Conditional independence and dependence (28/28)

All 28 active items in `conditional-independence` were independently checked.

| Stable source | Independent verification |
|---|---|
| `conditional-independence-q2` | Neither conditional independence nor marginal independence implies the other in general; conditioning can create or remove dependence. |
| `conditional-independence-q3` | Given exactly one of two fair coins is heads, the event both are heads is impossible, so the conditional probability is 0. |
| `independence-b03` | Independence of A and B implies independence of A with Bᶜ and Aᶜ with Bᶜ. A is not independent of itself for non-degenerate A; A∩B and A∪B are not generally independent. |
| `independence-b05` | Exactly one of three independent Bernoulli(1/3) events has probability (3(1/3)(2/3)^2=4/9\approx0.4444). |
| `independence-b06` | A and B (odd first/second die) are independent; C (odd sum) is their XOR. Every pair is independent, but the triple is not mutually independent. |
| `repair-302` | Conditional on selecting the biased coin, two heads have probability (0.9^2=0.81). |
| `repair-303` | After one head, posterior probability of the biased coin is (0.9/(0.9+0.5)=9/14\approx0.6429). |
| `repair-304` | The unconditional probability of three heads is ((0.5^3+0.9^3)/2=0.427). |
| `repair-305` | Tosses are independent conditional on the selected coin, but dependent after marginalising over the latent coin; a head raises the posterior probability of the biased coin. |
| `bayes-foundations-b04` | With prevalence 0.02, sensitivity 1, and false-positive rate 0.05, (P(D\mid+)=0.02/(0.02+0.98\cdot0.05)\approx0.4082). |
| `bayes-foundations-b05` | Third-machine posterior is (0.1(0.05)/(0.6(0.01)+0.3(0.02)+0.1(0.05))=5/17\approx0.2941). |
| `bayes-foundations-b06` | After a head from a randomly selected fair or double-headed coin, the posterior probability of the double-headed coin is (1/(1+1/2)=2/3). |
| `repair-315` | After two heads, posterior probability of the double-headed coin is (1/(1+1/4)=0.8). |
| `repair-284` | Posterior biased-coin probability after the first head is (9/14); the predictive chance of a second head is ((9/14)(0.9)+(5/14)(0.5)=0.7571). |
| `ch4-k-out-of-n` | A 2-of-3 system with component reliability 0.9 works with probability (3(0.9)^2(0.1)+(0.9)^3=0.972). |
| `independence-b07` | System reliability is (0.9[1-(0.2)(0.3)]=0.846). |
| `independence-b09` | The finite-subcollection product rule, null-event independence, and probability-one-event independence are true; pairwise independence does not imply mutual independence. |
| `conditional-independence-b07` | Given an even sum, the dice have the same parity. Of the even-sum outcomes, one quarter are both even before conditioning and half have even sum, so the conditional probability is (1/2). |
| `conditional-independence-b08` | Two conditionally independent tests give (P(D\mid++)=0.01(0.9)^2/[0.01(0.9)^2+0.99(0.1)^2]=0.45). |
| `conditional-independence-b09` | Since the alarm is (B\cup E), (P(B\mid A)=0.1/(0.1+0.1-0.01)=10/19\approx0.5263). |
| `bayes-foundations-b08` | Spam posterior after seeing “free” is (0.4(0.5)/[0.4(0.5)+0.6(0.05)]=20/23\approx0.8696). |
| `bayes-foundations-b09` | After a negative search, posterior region-1 probability is (0.6(0.2)/[0.6(0.2)+0.4]=3/13\approx0.2308). |
| `new-M01` | A positive first test gives disease posterior 0.5; conditional independence given status then gives second-positive probability (0.5(0.9)+0.5(0.1)=0.5). |
| `ch2-independence-01` | The latent Bernoulli mixture has (E[X]=E[Y]=0.5), (E[XY]=0.41), so covariance is (0.41-0.25=0.16). |
| `ch2-independence-02` | Conditioning on (X\ne Y) makes (P(X=1,Y=1\mid C)=0), while both conditional marginals are 1/2; the product is 1/4, proving conditional dependence. |
| `ch2-independence-03` | The chain factorisation gives (P(X=1\mid Y=1)=0.75), hence (P(X=1,Z=1\mid Y=1)=0.75(0.8)=0.60). Marginally (P(X=1,Z=1)=0.5[0.75(0.8)+0.25(0.2)]=0.325). |
| `ch2-independence-04` | Given C=1, (P(A=1,D=1)=0.8(0.8)=0.64), while (P(A=1)P(D=1)=0.8(0.68)=0.544). A and D are dependent; B remains independent of both because V is independent of (U,N) conditional on C. |
| `ch2-independence-05` | Conditional independence within both strata gives (\operatorname{Cov}(1_A,1_B)=\operatorname{Cov}(E[1_A\mid C],E[1_B\mid C])=p(1-p)(a_1-a_0)(b_1-b_0)). |

### Quality observations

- This bank includes pairwise versus mutual independence, latent-variable mixtures, collider/selection effects, common-cause dependence, conditional independence within strata, and Bayes updates under conditionally independent evidence.
- Several items are short Bayes calculations, but the XOR construction, latent mixture covariance, and stratum covariance identity test distinct structural reasoning.
- No answer-key mismatch was found in this 28-item bank.

**Updated cumulative unique cold-solve total: 595 of 638 active questions.** There are 43 active questions outside this targeted cold-solve record.


## 60th lesson bank: Total probability, latent regimes, and mixtures (14/14)

All 14 active items in `total-probability` were independently checked.

| Stable source | Independent verification |
|---|---|
| `new-R01` | Defect probability is (0.6(0.01)+0.3(0.03)+0.1(0.10)=0.025). |
| `new-R03` | The waiting-time atom at zero contributes nothing; otherwise the uniform mean is 5, so (E[W]=0.7(5)=3.5) minutes. |
| `legacy-319` | Total defect rate is (0.75(0.02)+0.25(0.06)=0.03). |
| `new-V01` | By conditioning on the coin, (E[S]=\tfrac12(3.5)+\tfrac12(7)=5.25). |
| `new-V02` | By exchangeability of positions in a uniformly shuffled deck, the second card is an ace with probability (4/52=1/13). |
| `new-R02` | Bayes gives third-supplier posterior (0.1(0.10)/0.025=0.4). |
| `legacy-320` | Positive-test predictive value is (0.01(0.9)/[0.01(0.9)+0.99(0.05)]\approx0.1538). |
| `new-M02` | Third-machine posterior is (0.2(0.05)/[0.5(0.01)+0.3(0.02)+0.2(0.05)]\approx0.4762). |
| `new-V03` | Equal prior die probabilities and likelihoods (1/6,0,1/12) after observing 5 give posterior probability (2/3) for the six-sided die. |
| `ch2-total-probability-01` | (P(D)=0.5(0.1)+0.3(0.4)+0.2(0.8)=0.33); (P(B_3\mid D)=0.16/0.33=16/33). |
| `ch2-total-probability-02` | Posterior probabilities sum to one because the conditioning event is decomposed over a finite partition: the cells are disjoint and their union is (Omega). |
| `ch2-total-probability-03` | Conditional failure probabilities by mode are 0.098, 0.124, and 0.150; weighting gives 0.11533. Unconditional component failure marginals are 0.20, 0.25, 0.21667; falsely treating them as independent gives 0.12583. |
| `ch2-total-probability-04` | (P(E)=\int_0^1x^2dx=1/3); (P(X>1/2\mid E)=\frac{\int_{1/2}^1x^2dx}{1/3}=7/8). |
| `ch2-total-probability-05` | (P(N=0)=(2e^{-1}+e^{-3})/3); Bayes gives (P(\text{turbulent}\mid N=0)=1/(2e^2+1)). |

### Quality observations

- The bank spans mixture expectations, posterior source attribution, conditioning over discrete and continuous latent variables, and dependence induced by a persistent hidden regime.
- The three-component system question is particularly important: conditional independence given a common regime does not imply marginal independence. The unconditional product-of-marginals calculation overstates the true failure probability here.
- The latent arrival-regime item correctly selects the regime once for the entire hour; redrawing it per arrival would define a different model.
- No answer-key mismatch was found in this 14-item bank.

**Updated cumulative unique cold-solve total: 609 of 638 active questions.** There are 29 active questions outside this targeted cold-solve record.


## 61st lesson bank: Joint distributions, covariance, and dependence (9/9)

All nine active items in `joint-distributions` were independently re-solved and added to the source-indexed ledger.

| Stable source | Independent verification |
|---|---|
| `new-R16` | Independence gives (\operatorname{Cov}(X,X+Y)=\operatorname{Var}(X)+\operatorname{Cov}(X,Y)=2). |
| `new-N46` | (Y=X^2) is determined by X, so the variables are dependent; symmetry gives (E[X]=E[XY]=0), hence covariance zero. |
| `new-H14` | The row (X=1) has mass (0.05+0.20+0.10=0.35); therefore (P(Y=2\mid X=1)=0.10/0.35=2/7). |
| `new-R17` | Marginalising (f(x,y)=x+y) gives (f_X(x)=x+1/2); (E[X]=\int_0^1x(x+1/2)dx=7/12). |
| `legacy-410` | On (0<x<y<1) with density 2, (E[X]=1/3), (E[Y]=2/3), (E[XY]=1/4); covariance is (1/4-2/9=1/36). |
| `new-H12` | On (x+y<1) with density 2, (E[X]=E[Y]=1/3), (E[XY]=1/12); covariance is (1/12-1/9=-1/36). |
| `new-R18` | For independent Poisson(1) variables, (P(X=Y)=e^{-2}\sum_{k\ge0}1/(k!)^2=e^{-2}I_0(2)\approx0.3085), rounding to 0.309. |
| `new-K16` | For two IID Uniform(0,1) variables, the order-statistic covariance and variances give (\operatorname{Corr}(\max(X,Y),\min(X,Y))=1/2). |
| `new-H11` | The bivariate-normal quadrant probability is (1/4+\arcsin(1/2)/(2\pi)=1/3); dividing by (P(Y>0)=1/2) gives (2/3). |

### Quality observations

- The bank distinguishes zero covariance from independence, discrete conditioning from marginalisation, and covariance signs arising from different triangular/simplex supports.
- The Poisson equality item requires an infinite series; the modified Bessel representation makes the numerical evaluation reproducible.
- The order-statistic and Gaussian-quadrant items test dependence structures that cannot be reduced to multiplying marginal probabilities.
- No answer-key mismatch was found.


## 62nd lesson bank: Conditional expectation and total variance (12/12)

All twelve active items in `conditional-expectation` were independently re-solved and added to the source-indexed ledger.

| Stable source | Independent verification |
|---|---|
| `new-N13` | Given (N), the expected total of N fair dice is (3.5N). Since (E[N]=3.5), the unconditional expectation is (12.25). |
| `new-N40` | Given the minimum is 3, the seven ordered outcomes have larger values (3,4,5,6,4,5,6); their mean is (33/7\approx4.714). |
| `new-F03` | With fixed envelope amounts (X) and (2X), switching changes the amount by (+X) or (-X) with equal probability; expected change is zero. |
| `new-H02` | Given the maximum is 6, there are 11 ordered outcomes; the sum of the first-die values is 51, giving conditional mean (51/11\approx4.636). |
| `new-H04` | Total variance gives (\operatorname{Var}(Y)=\operatorname{Var}(E[Y\mid X])+E[\operatorname{Var}(Y\mid X)]=4+1=5). |
| `legacy-413` | Within-group variance is 4; between-group variance for equally likely means 10 and 14 is 4; total variance is 8. |
| `new-K20` | (P(X>Y^2)=\int_0^1(1-y^2)dy=2/3), and (E[X1_{X>Y^2}]=\frac12\int_0^1(1-y^4)dy=2/5); ratio is (3/5). |
| `new-H01` | For Poisson(2), (E[N\mid N\ge1]=E[N]/P(N\ge1)=2/(1-e^{-2})\approx2.313). |
| `new-H05` | Compound-Poisson variance is (\lambda E[X^2]); for rate 3 and (X\sim U(0,20)), it is (3(400/3)=400). |
| `new-N43` | (E[\operatorname{Var}(S\mid N)]=35(3.5)/12), (\operatorname{Var}(E[S\mid N])=12.25(35/12)); total is (45.9375\approx45.94). |
| `new-K33` | Conditional on all rolls being even, each preterminal roll is 2 or 4, with probability 1/3 per roll; the number of rolls has geometric mean (1/(1-1/3)=3/2). |
| `new-L2-01` | Orthogonality of (X-Z) to square-integrable (\mathcal G)-measurable variables gives (E[(X-U)^2]=E[(X-Z)^2]+E[(Z-U)^2]). |

### Quality observations

- The bank covers iterated expectation, conditioning on order statistics, total variance, truncated distributions, compound-Poisson sums, and the (L^2) projection property of conditional expectation.
- The two random-sum questions are complementary: one checks the mean, while the other requires both terms in the law of total variance.
- The two-envelope question is correctly framed with fixed amounts; it does not smuggle in an arbitrary prior distribution for the unknown amount.
- No answer-key mismatch was found.

**Updated cumulative unique cold-solve total: 630 of 638 active questions.** There are 8 active questions outside this targeted cold-solve record.


## Final active-bank completion: Conditional probability, Bayes, and persistent mixtures (8/8)

The remaining eight active questions outside the source-indexed cold-solve record were independently re-solved. This closes answer-key cold-solve coverage of the complete active bank.

| Stable source | Independent verification |
|---|---|
| `ch2-conditional-01` | Chain rule gives (P(A\cap B\cap C)=0.6(0.5)(0.2)=0.06). Conditioning on A and partitioning by B gives (P(C\mid A)=0.5(0.2)+0.5(0.4)=0.30). |
| `ch2-conditional-02` | The sets (A_i\cap B) remain disjoint and their union is (B\cap(\cup_iA_i)). Countable additivity gives (Q(\cup_iA_i)=\sum_iP(A_i\cap B)/P(B)). |
| `ch2-conditional-03` | With the specified knowledgeable-host protocol, switching wins exactly when the initial choice is wrong, probability (5/6). |
| `ch2-conditional-04` | (P(X<1/4,X<Y)=\int_0^{1/4}(1-x)dx=7/32), while (P(X<Y)=1/2); the conditional probability is (7/16). |
| `ch2-bayes-01` | Prior odds are (1:49); conditionally independent signals multiply the likelihood ratio to 16, giving posterior odds (16:49) and posterior probability (16/65). |
| `ch2-bayes-02` | With equal priors and joint likelihoods 0.25 and 0.4, posterior probability is (0.25/(0.25+0.4)=5/13). Marginal likelihoods cannot be multiplied because the signals are not independent under (H^c). |
| `ch2-bayes-03` | The prior is Beta(2,3); three successes and one failure give Beta(5,4), so the next-success predictive probability is the posterior mean (5/9). |
| `priority-dist-05` | Two non-occurrences update the persistent regime posterior to (P(A\mid\text{two non-occurrences})=9/10); the next non-occurrence probability is ((9/10)(3/4)+(1/10)(1/4)=0.70). |

### Final answer-key verification boundary

- All **638/638 active questions** have now been independently cold-solved against their keyed answers. The 11 archived questions are excluded from the active denominator.
- No answer-key mismatch remains in the active bank after the documented prompt-assumption corrections.
- This is a complete answer-key check, not yet a complete study-readiness certification. The remaining work is to assess lesson-level mathematical completeness and exposition, cognitive demand, distractor quality, duplicate/redundancy, accessibility/first-use clarity, and whether worked solutions teach the reasoning rather than merely state the answer.
- The audit does not claim that every problem is high quality simply because its key is correct; weak or repetitive items still need to be retired or replaced under the curriculum standard.
