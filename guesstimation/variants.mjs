/**
 * One fresh variant per non-challenge problem, offered after the learner has seen a solution.
 * Each variant changes the numbers or context but needs the same method. Answers are computed
 * from the same constants that appear in the text, so text and answer cannot drift apart.
 */
const f = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 2 });
const sci = (x) => { const e = Math.floor(Math.log10(Math.abs(x))); return (x / 10 ** e).toPrecision(3).replace(/\.?0+$/, "") + "\\times10^{" + e + "}"; };
const ln = Math.log, comb = (...ks) => Math.exp(Math.sqrt(ks.reduce((s, k) => s + ln(k) ** 2, 0)));
const V = {};

{ const a = 2340, b = 18, ans = a * b;
  V["pt-1"] = { q: `A bus company moves ${f(a)} passengers per trip and runs ${b} trips a day. Round each number to one digit, then estimate the passengers carried per day.`, answer: ans, scoringTarget: 40000,
    hints: ["This is a product of two numbers.", "Round 2,340 to 2,000 and 18 to 20.", "Multiply and write the result in scientific notation."],
    solution: `Rounded: \\(2000\\times20=4\\times10^{4}\\). Exact: \\(${f(a)}\\times${b}=${f(ans)}\\). The rounded estimate is within a factor of 1.1.` }; }
{ const d = 3.84e8, c = 3e8, ans = d / c;
  V["pt-2"] = { q: "Light travels at about 3×10^8 m/s. The Earth–Moon distance is about 3.84×10^8 m. How many seconds does light take to arrive?", answer: ans,
    hints: ["Which formula links distance, speed and time?", "Time = distance ÷ speed. Check that metres cancel.", "Divide 3.84 by 3, and the powers of ten cancel."],
    solution: `\\(t=\\dfrac{3.84\\times10^{8}}{3\\times10^{8}}=${f(ans)}\\) s, a little over a second.` }; }
{ const ans = 30 * 24 * 3600;
  V["pt-3"] = { q: "Estimate the number of seconds in a 30-day month.", answer: ans,
    hints: ["Build it from days, hours, minutes and seconds.", "Seconds in a day: 60 × 60 × 24 = 86,400.", "Multiply by 30 and round as you go."],
    solution: `\\(86{,}400\\times30=${f(ans)}\\approx2.6\\times10^{6}\\) s.` }; }
{ const p = 1.3e9, l = 20, ans = p * l * 365 / 1000;
  V["pt-4"] = { q: "A country has 1.3×10^9 people and each uses 20 litres of water a day for washing. How many cubic metres is that per year? (1 m³ = 1,000 litres.)", answer: ans,
    hints: ["Work in litres per day first, then change units.", "People × litres per person, then × 365.", "Divide litres by 1,000 to get cubic metres."],
    solution: `\\(1.3\\times10^{9}\\times20=2.6\\times10^{10}\\) L/day. Per year \\(\\times365\\approx9.5\\times10^{12}\\) L, which is \\(${sci(ans)}\\) m³.` }; }
{ const ans = 3e6 * 0.4 * 2;
  V["de-1"] = { q: "Estimate the cups of coffee drunk in a day in a city of 3×10^6 people. Anchors you may use: between 30% and 50% of people drink coffee regularly; a coffee drinker has 1 to 3 cups a day.", answer: ans,
    hints: ["Write the unknown as a product of three factors.", "People × fraction who drink coffee × cups per drinker.", "Pick middle values: 0.4 and 2."],
    solution: `\\(3\\times10^{6}\\times0.4\\times2=${sci(ans)}\\) cups a day. Any choice inside the ranges gives between about \\(0.9\\times10^{6}\\) and \\(4.5\\times10^{6}\\).` }; }
{ const vol = 8 * 6 * 3, r = 0.02, bv = 4 / 3 * Math.PI * r ** 3, ans = vol * 0.64 / bv;
  V["de-2"] = { q: "How many ping-pong balls fit in a classroom? Anchors: the room is about 8 m × 6 m × 3 m; a ball has diameter 4.0 cm; randomly packed spheres fill about 64% of the space.", answer: ans,
    hints: ["Compare two volumes: the room and one ball.", "Number ≈ (room volume × 0.64) ÷ (volume of one ball).", "Ball volume is (4/3)πr³ with r = 0.02 m, about 3.4×10⁻⁵ m³."],
    solution: `Room: \\(${vol}\\) m³. Usable: \\(${f(vol * 0.64)}\\) m³. One ball: \\(3.4\\times10^{-5}\\) m³. Count \\(\\approx${sci(ans)}\\).` }; }
{ const ans = 1.5e6 / 4 * 30 / 15;
  V["de-3"] = { q: "An illustrative city has 1.5×10^6 people. Assume 1 car per 4 people, each driven 30 km a day, and each does 15 km per litre. Estimate the petrol used per day.", answer: ans,
    hints: ["Start from one car (bottom-up) and scale up.", "Cars = people ÷ 4. Petrol per car = distance ÷ efficiency.", "Check that km cancels, leaving litres."],
    solution: `Cars: \\(3.75\\times10^{5}\\). Petrol each: \\(30/15=2\\) L. Total \\(${sci(ans)}\\) L per day.` }; }
{ const ans = 24 * 3600 * 2 * 0.05 / 1000;
  V["rv-1"] = { q: "A tap drips twice every second, and one drop is about 0.05 mL. How many litres leak in a day? (1 day = 86,400 s; 1 L = 1,000 mL.)", answer: ans,
    hints: ["This is a rate problem: amount = rate × time.", "Drops in a day = 2 × 86,400. Volume per drop = 0.05 mL.", "Convert millilitres to litres at the end."],
    solution: `\\(172{,}800\\times0.05\\) mL \\(=8{,}640\\) mL \\(=${f(ans)}\\) L.` }; }
{ const ring = 2 * (6 + 3) * 2.5, ans = ring * 2 / 8;
  V["rv-2"] = { q: "A room is 6 m × 3 m with 2.5 m high walls. Paint the four walls with two coats, ignoring doors and windows. One litre covers 8 m². How many litres?", answer: ans,
    hints: ["Which surface is being painted?", "The walls form a ring of length 2(6 + 3) metres and height 2.5 m.", "Area × 2 coats ÷ 8 m² per litre."],
    solution: `Wall area \\(=18\\times2.5=${ring}\\) m². Two coats: \\(${ring * 2}\\) m². Paint: \\(${ring * 2}/8=${f(ans)}\\) L.` }; }
{ const litres = 10 * 4 * 1.5 * 1000, ans = litres / 50 / 60;
  V["rv-3"] = { q: "A tank is 10 m × 4 m × 1.5 m and is filled by a pump delivering 50 litres per minute. How many hours does it take? (1 m³ = 1,000 L.)", answer: ans,
    hints: ["Find the volume first, then convert units.", "Volume in litres ÷ rate in litres per minute gives minutes.", "Divide minutes by 60 for hours."],
    solution: `Volume \\(60\\) m³ \\(=${f(litres)}\\) L. Time \\(=${f(litres)}/50=${f(litres / 50)}\\) min \\(=${f(ans)}\\) h.` }; }
{ const ans = 80 * 50 * 4;
  V["rv-4"] = { q: "How many people can stand in a ground of 80 m × 50 m if a standing crowd packs 4 people per square metre?", answer: ans,
    hints: ["Which family is this: rate, area or volume?", "Area first, then density times area.", "80 × 50 = 4,000 m²."],
    solution: `\\(4{,}000\\) m² \\(\\times4=${f(ans)}\\) people.` }; }
{ const ans = Math.sqrt(500 * 80000);
  V["be-1"] = { q: "You are sure a quantity is at least 500 and at most 80,000. Give the geometric-mean estimate.", answer: ans,
    hints: ["The geometric mean sits halfway on a log scale.", "Compute √(low × high).", "500 × 80,000 = 4×10^7."],
    solution: `\\(\\sqrt{500\\times80000}=\\sqrt{4\\times10^{7}}\\approx${f(ans)}\\). The ordinary average, 40,250, is about 6 times larger.` }; }
{ const ans = 3 ** 8;
  V["be-2"] = { q: "An estimate multiplies 8 independent factors, each of which could be wrong by at most a factor of 3. What is the largest possible total error factor?", answer: ans,
    hints: ["Worst case: all eight errors push the same direction.", "Each error multiplies the total by 3.", "Compute 3 to the power of 8."],
    solution: `\\(3^{8}=${f(ans)}\\). In practice errors partly cancel, so the typical error is far smaller.` }; }
{ const per = 300 * 400 * 6, ans = 1e10 / per;
  V["be-3"] = { q: "A book has 300 pages, about 400 words per page and about 6 characters per word (counting the space). How many such books contain 10^10 characters of text?", answer: ans,
    hints: ["First estimate the characters in one book.", "Pages × words per page × characters per word.", "Then divide 10^10 by that."],
    solution: `One book: \\(300\\times400\\times6=${f(per)}\\). Books: \\(10^{10}/${f(per)}\\approx${f(ans)}\\).` }; }
{ const hh = 8e5 / 5, buyers = hh / 8, packs = buyers * 3 * 52, ans = packs * 120;
  V["ms-1"] = { q: "An illustrative town has 8×10^5 people, 5 per household. Assume 1 household in 8 buys packs of tea, 3 packs a week, at ₹120 a pack. Estimate the yearly spend in rupees. (Use 52 weeks.)", answer: ans,
    hints: ["Which unit of counting fits here: people or households?", "Households = people ÷ 5, buyers = ÷ 8 of those, packs per year per household = 3 × 52.", "Multiply all factors, finishing with ₹120 per pack."],
    solution: `Households \\(${f(hh)}\\); buyers \\(${f(buyers)}\\); packs a year \\(${f(packs)}\\); spend \\(${f(packs)}\\times120=${f(ans)}\\) rupees.` }; }
{ const packs = 3.12e6, cap = 150 * 3 * 250, ans = packs / cap;
  V["ms-2"] = { q: "The town in the previous problem buys 3.12×10^6 packs a year. One van carries 150 packs, makes 3 trips a day and works 250 days a year. How many vans are needed?", answer: ans,
    hints: ["Find one van's yearly capacity first.", "Capacity = 150 × 3 × 250 packs per year.", "Divide total demand by one van's capacity."],
    solution: `One van: \\(150\\times3\\times250=${f(cap)}\\) packs a year. Vans: \\(3.12\\times10^{6}/${f(cap)}\\approx${f(ans)}\\).` }; }
{ const wk = 1.5e4 * 10 + 3.5e4 * 3, ans = wk / 7;
  V["ms-3"] = { q: "A town has 5×10^4 households. 30% are heavy users who buy 10 kg of rice a week; the other 70% buy 3 kg a week. How many kilograms does the town buy per day?", answer: ans,
    hints: ["Do not average the two groups; treat each segment separately.", "Heavy: 1.5×10^4 households × 10. Light: 3.5×10^4 households × 3. Add for kg per week.", "Divide the weekly total by 7."],
    solution: `Weekly: \\(1.5\\times10^{5}+1.05\\times10^{5}=${f(wk)}\\) kg. Per day: \\(${f(wk)}/7\\approx${f(ans)}\\) kg.` }; }
{ const td = 2e6 / 20, bu = 4000 * 10, ans = Math.sqrt(td * bu);
  V["ms-4"] = { q: "Two routes estimate daily auto-rickshaw rides in a city. Top-down: 2×10^6 people, 1 in 20 rides a day. Bottom-up: 4,000 rickshaws × 10 rides a day. Combine the two with the geometric mean.", answer: ans,
    hints: ["First compute each route's estimate separately.", "Top-down = 2×10^6 ÷ 20. Bottom-up = 4,000 × 10.", "The geometric mean is √(top-down × bottom-up)."],
    solution: `Top-down \\(${f(td)}\\); bottom-up \\(${f(bu)}\\). They differ by \\(2.5\\times\\). Geometric mean \\(\\sqrt{${f(td)}\\times${f(bu)}}\\approx${f(ans)}\\).` }; }
{ const ans = comb(...Array(16).fill(2));
  V["eu-1"] = { q: "You multiply 16 independent factors, each with typical error factor 2. Use the quadrature rule to find the combined typical error factor.", answer: ans,
    hints: ["Log errors combine in quadrature, not by simple addition.", "Each has s = ln 2, so s_total = √16 × ln 2.", "Then k_total = 2^√16."],
    solution: `\\(2^{\\sqrt{16}}=2^{4}=${f(ans)}\\). The worst case \\(2^{16}=65{,}536\\) needs every error to push the same way.` }; }
{ const ans = comb(3, 3, 3, 3);
  V["eu-2"] = { q: "Now 4 independent factors, each with typical error factor 3. What is the combined typical error factor?", answer: ans,
    hints: ["Same rule, with n = 4 and error factor 3.", "k_total = 3^√n.", "√4 = 2."],
    solution: `\\(3^{\\sqrt4}=3^{2}=${f(ans)}\\). Compare the worst case \\(3^{4}=81\\).` }; }
{ const ans = comb(2, 2, 4);
  V["eu-3"] = { q: "Three independent factors have typical error factors 2, 2 and 4. Find the combined typical error factor. (ln 2 = 0.693, ln 4 = 1.386.)", answer: ans,
    hints: ["Convert each error factor to its log, then combine in quadrature.", "Square each log and add: 0.481 + 0.481 + 1.922.", "Take the square root, then exponentiate."],
    solution: `\\(\\sqrt{2.884}=1.698\\), and \\(e^{1.698}\\approx${f(ans)}\\). The factor 4 dominates.` }; }
{ const ans = comb(2, 2, 2);
  V["eu-4"] = { q: "Three independent factors have typical error factors 6, 2 and 2. You bring the worst one down from 6 to 2. What is the new combined typical error factor? (ln 2 = 0.693.)", answer: ans,
    hints: ["After the improvement, all three factors are 2.", "Add the squared logs: three times 0.481.", "Square root, then exponentiate. Compare with the old value of about 7.7."],
    solution: `\\(\\sqrt{3}\\ln2=1.201\\), \\(e^{1.201}\\approx${f(ans)}\\). Before, the combined factor was about 7.7, so fixing the biggest uncertainty cut the error by more than half.` }; }

export const VARIANTS = V;
