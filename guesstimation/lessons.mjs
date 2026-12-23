/** Guesstimation lessons: HTML + TeX. Written for the Limitless Studies shell. */
const r = String.raw;
export const LESSONS = {
"powers-of-ten": { html: r`
<h3>1. What a guesstimate is</h3>
<p>A <b>guesstimate</b> (also called a <b>Fermi estimate</b>) is a quick, reasoned answer to a question you cannot look up. Nobody asks you for the exact number of cups of tea drunk in India today. They want to see whether you can get within a sensible factor, and whether you can explain how.</p>
<p>Think of it like judging the weight of a bag of rice by lifting it. You will not get the gram, but you will never say 1 kg when it is 25 kg. The skill is to be reliably <i>close in size</i>.</p>
<h3>2. Scientific notation: the tool underneath everything</h3>
<p>Write a number as \(a\times10^{n}\) with \(1\le a<10\). The power \(n\) tells you the size, and \(a\) tells you the detail.</p>
<p>\(4{,}500{,}000=4.5\times10^{6}\) and \(0.00032=3.2\times10^{-4}\).</p>
<p>To multiply, multiply the front numbers and <b>add</b> the powers. To divide, divide the front numbers and <b>subtract</b> the powers:</p>
\[(3\times10^{5})\times(2\times10^{4})=6\times10^{9},\qquad \frac{6\times10^{9}}{2\times10^{4}}=3\times10^{5}.\]
<h3>3. Order of magnitude</h3>
<p>The <b>order of magnitude</b> of a number is the power of ten it is closest to. \(27{,}140\) is about \(3\times10^{4}\), so its order of magnitude is \(10^{4}\). Two numbers have the same order of magnitude when they are within about a factor of 10 of each other (the cut-off at \(\sqrt{10}\approx3.2\) is the usual rule for rounding).</p>
<h3>4. Round to one digit before you multiply</h3>
<p>When you are guessing, extra digits are false precision. Round every number to one significant digit (or to a friendly value like 3 or 5), multiply, and only then compare with the real size you expect.</p>
<h3>Worked example 1: a daily route</h3>
<p>A train carries \(1{,}180\) passengers and 23 trains run each day. Round: \(1{,}000\) and \(20\). The product is \(2\times10^{4}\). The exact value is \(27{,}140\), within a factor of 1.4 of the rounded answer. Rounding cost almost nothing.</p>
<h3>Worked example 2: seconds in a year</h3>
<p>Build it in stages: \(60\) seconds \(\times\,60\) minutes \(\times\,24\) hours \(\times\,365\) days. Round as you go: \(3600\times24\approx9\times10^{4}\) seconds a day, and \(9\times10^{4}\times365\approx3.3\times10^{7}\). The exact value is \(3.15\times10^{7}\). A handy memory aid: <b>a year is about \(\pi\times10^{7}\) seconds</b> (\(3.14\times10^{7}\)).</p>
<h3>Worked example 3: use a known constant</h3>
<p>Light travels about \(3\times10^{8}\) m/s. The Earth–Sun distance is about \(1.5\times10^{11}\) m. Time \(=\) distance \(\div\) speed \(=1.5\times10^{11}/3\times10^{8}=0.5\times10^{3}=500\) s, a little over 8 minutes. <b>Check the units:</b> metres divided by metres per second leaves seconds.</p>
<h3>5. Common slips</h3>
<p>Mixing up lakh/crore with millions: \(1\) lakh \(=10^{5}\), \(1\) crore \(=10^{7}\). Dropping a power of ten when moving a decimal. Forgetting that 1 km\(^2=10^{6}\) m\(^2\), not \(10^{3}\).</p>
` },

"decomposition": { html: r`
<h3>1. The big idea: split the unknown into knowns</h3>
<p>You cannot guess "cups of tea in India" directly, but you can guess its pieces. Write the unknown as a product of factors you can estimate:</p>
\[\text{answer}=\text{(how many things)}\times\text{(fraction that count)}\times\text{(amount each)}.\]
<p>Think of building a wall: you do not guess the wall, you count bricks per row, rows per wall.</p>
<h3>2. A reliable recipe</h3>
<ol>
<li><b>Ask what the answer measures</b> and its unit (cups per day, balls, litres).</li>
<li><b>Choose a chain</b> of factors whose units multiply to the answer's unit.</li>
<li><b>Estimate each factor</b> from something you know well, using round numbers.</li>
<li><b>Multiply</b> in scientific notation, then <b>sanity check</b> the size.</li>
</ol>
<h3>Worked example 1: cups of tea per day in India</h3>
<p>Chain: people \(\times\) fraction who drink tea \(\times\) cups per tea drinker per day.</p>
<p>People: \(1.4\times10^{9}\). Fraction: between one half and three quarters, so take \(0.6\). Cups: between 1 and 4, take \(2\).</p>
\[1.4\times10^{9}\times0.6\times2\approx1.7\times10^{9}.\]
<p>About \(2\) billion cups a day. Different sensible choices (0.5 and 3 cups, say, give \(2.1\times10^{9}\)) land within a factor of 1.5. That is the point: <b>reasonable choices land close together.</b></p>
<h3>Worked example 2: golf balls in a school bus</h3>
<p>This one is a volume problem. Chain: (bus volume \(\times\) fraction filled) \(\div\) (volume of one ball).</p>
<p>Bus: about \(10\times2.5\times2=50\) m\(^3\). Spheres cannot fill space; randomly poured spheres fill about \(0.64\) of it. Ball diameter \(4.3\) cm, so radius \(0.0215\) m and volume \(\tfrac43\pi r^{3}\approx4.2\times10^{-5}\) m\(^3\).</p>
\[N\approx\frac{50\times0.64}{4.2\times10^{-5}}\approx7.7\times10^{5}.\]
<p>About three-quarters of a million. A shortcut that treats each ball as a \(4.3\) cm cube gives \(50/0.043^{3}\approx6.3\times10^{5}\), in the same range.</p>
<h3>Worked example 3: petrol for a city's two-wheelers</h3>
<p>Illustrative city of \(2\times10^{6}\) people. Assume one two-wheeler per 5 people, each riding 25 km a day at 50 km per litre.</p>
\[\frac{2\times10^{6}}{5}\times25\ \text{km}\times\frac{1\ \text{L}}{50\ \text{km}}=2\times10^{5}\ \text{litres/day}.\]
<p>Notice how kilometres cancel and litres remain. Unit cancellation is the checking tool.</p>
<h3>3. Top-down and bottom-up</h3>
<p><b>Top-down</b> starts from a big total and takes a fraction (the tea example). <b>Bottom-up</b> starts from one unit and scales up (the petrol example). When you can do both and they agree, trust the answer more.</p>
<h3>4. Common slips</h3>
<p>Choosing factors whose units do not multiply to the target. Treating a fraction as a count. Using the whole population when only a part is relevant (children, for instance).</p>
` },

"rates-areas-volumes": { html: r`
<h3>1. Three families that cover most problems</h3>
<p><b>Rates</b> (per second, per day), <b>areas</b> (length \(\times\) width) and <b>volumes</b> (length \(\times\) width \(\times\) height). Almost every everyday estimate is one of these, or a mix.</p>
<h3>2. Rates: amount = rate \(\times\) time</h3>
<p>A dripping tap loses one drop each second. A drop is about \(0.05\) mL. In a day there are \(86{,}400\) seconds:</p>
\[86{,}400\times0.05\ \text{mL}=4{,}320\ \text{mL}\approx4.3\ \text{L}.\]
<p>It sounds small until you multiply by a year: about \(1{,}600\) litres.</p>
<h3>3. Areas: cover a surface</h3>
<p>Painting a room 4 m by 5 m with 3 m high walls: the walls form a ring of length \(2(4+5)=18\) m and height 3 m, so the area is \(54\) m\(^2\). Ignore doors and windows at this level. Two coats double it to \(108\) m\(^2\). If one litre covers \(10\) m\(^2\), you need \(10.8\) L.</p>
<h3>4. Volumes and unit conversion</h3>
<p>Remember: \(1\ \text{m}^3=1{,}000\) litres. A pool \(25\times12.5\times2\) m holds \(625\) m\(^3\) \(=625{,}000\) L. A tap delivering \(20\) L per minute needs \(31{,}250\) minutes, about \(521\) hours, which is \(21.7\) days.</p>
<h3>5. Density: people per square metre</h3>
<p>For a purely arithmetic density estimate, assume 3 people per m\(^2\). A pitch 100 m by 60 m is \(6{,}000\) m\(^2\), giving \(18{,}000\) people under that assumption. This is not a safe-capacity rule: real occupancy depends on the venue, exits, movement, barriers and applicable local standards.</p>
<h3>Worked example: choosing the family</h3>
<p>"How long to count to a million aloud?" This is a <b>rate</b>: 1 number per second gives \(10^{6}\) s. Divide by \(86{,}400\): about \(11.6\) days with no sleep. Naming the family first tells you which factors to look for.</p>
<h3>6. Common slips</h3>
<p>Mixing units (cm with m). Forgetting that area scales as length squared: doubling the sides quadruples the area and multiplies the volume by 8. Forgetting that \(1\ \text{km}^2=10^{6}\ \text{m}^2\).</p>
` },

"bounds-and-error": { html: r`
<h3>1. Measure error with a factor, not a difference</h3>
<p>Suppose the true answer is \(10^{6}\). Guessing \(10^{6}+500\) is excellent, while guessing \(10^{5}\) or \(10^{7}\) is off by a power of ten. For quantities that can be tiny or enormous, the sensible comparison is a <b>ratio</b>, not a difference. Define the <b>error factor</b>:</p>
\[f=\max\!\left(\frac{\text{guess}}{\text{true}},\frac{\text{true}}{\text{guess}}\right)\ \ge 1.\]
<p>Guessing \(2\times10^{6}\) for a true \(10^{6}\) and guessing \(5\times10^{5}\) are both \(f=2\).</p>
<h3>2. Errors compound when you multiply</h3>
<p>If each of \(k\) factors could be off by at most a factor of 2, then in the worst case, with all errors pushing the same way, the product is off by \(2^{k}\). Six such factors: \(2^{6}=64\). That sounds alarming, but errors are usually in <b>both directions</b>, so many cancel. Typical total error grows much more slowly, roughly like \(2^{\sqrt{k}}\), not \(2^{k}\). This is why fewer, better-chosen factors beat a long chain, and why you should avoid factors you know nothing about.</p>
<h3>3. Bounds and the geometric mean</h3>
<p>When unsure of a factor, give a <b>lower bound</b> and an <b>upper bound</b> you are confident about, then take the <b>geometric mean</b>:</p>
\[\sqrt{\text{low}\times\text{high}}.\]
<p>It sits halfway on a log scale. Between \(2{,}000\) and \(50{,}000\): \(\sqrt{2000\times50000}=\sqrt{10^{8}}=10{,}000\). The ordinary average, \(26{,}000\), would be pulled far above the typical value.</p>
<h3>Worked example: sizing a book</h3>
<p>A book has 200 pages, about 500 words a page, and about 6 characters per word (including the space). Characters per book: \(200\times500\times6=6\times10^{5}\). How many such books hold \(10^{9}\) characters of text? \(10^{9}/(6\times10^{5})\approx1{,}700\) books. Compare with your sense of a school library: does that seem right? If you had got \(17\) million, the check would have flagged it.</p>
<h3>4. Sanity checks to run every time</h3>
<ul>
<li><b>Units:</b> do they cancel to the target unit?</li>
<li><b>Scale:</b> compare with something you know. An answer of \(10^{12}\) cups of tea a day in India would be about 700 cups per person, which is impossible.</li>
<li><b>Second route:</b> estimate it again top-down or bottom-up.</li>
<li><b>Limits:</b> is it above your lower bound and below your upper bound?</li>
</ul>
<h3>5. Scoring in this section</h3>
<p>When you type a guess, the page reports the error factor against a reference value computed from the stated anchors. As a working rule here: within 1.5 is excellent, within 3 is good, within 10 is the right order of magnitude. These cut-offs are an editorial teaching choice, not a standard.</p>
` }
,
"market-sizing": { html: r`
<h3>1. The question behind a "market size"</h3>
<p>"How much do people in a city spend on bottled water cans in a year?" is the same kind of problem as the earlier ones, with money at the end. A <b>market-sizing</b> estimate turns a population into a count of buyers, then into units, then into rupees. Think of a <b>funnel</b>: a wide top (everyone) narrowed step by step to the people who actually buy.</p>
<h3>2. The funnel chain</h3>
\[\text{revenue}=\text{people}\times\text{share who are relevant}\times\text{units each per period}\times\text{price per unit}.\]
<p>Each factor has a unit, and the units must cancel to the unit you want (here, rupees per year). Choose the <b>unit of counting</b> early: people, households or vehicles. Households are often better than people when a whole family buys once.</p>
<h3>Worked example 1: bottled water cans</h3>
<p>An illustrative city has \(2\times10^{6}\) people, 4 per household. Assume 1 household in 10 buys water cans, 2 cans a week, at ₹40 a can.</p>
<p>Households: \(2\times10^{6}/4=5\times10^{5}\). Buying households: \(5\times10^{4}\). Cans a year: \(5\times10^{4}\times2\times52=5.2\times10^{6}\). Money: \(5.2\times10^{6}\times40=2.08\times10^{8}\), about ₹2×10<sup>8</sup> (₹20 crore) a year.</p>
<h3>3. Cross-check with a second route</h3>
<p>Estimate the same thing a different way. One delivery van carries 200 cans, makes 2 trips a day and works 300 days: \(200\times2\times300=1.2\times10^{5}\) cans a year. The city needs \(5.2\times10^{6}/1.2\times10^{5}\approx43\) vans. Ask whether 43 vans for a city of two million sounds sensible. If you had got 4,300 or 0.4 vans, the funnel would need rechecking.</p>
<h3>4. Segments: do not average people who behave differently</h3>
<p>If 20% of households are heavy users and 80% are light users, an average hides the difference. Compute each segment and add. A town of \(10^{5}\) households with 20% buying 14 litres of milk a week and 80% buying 4 litres uses \(2\times10^{4}\times14+8\times10^{4}\times4=6\times10^{5}\) litres a week, which is about \(86{,}000\) litres a day.</p>
<h3>5. When two routes disagree</h3>
<p>Say the top-down route gives \(10^{5}\) taxi rides a day and the bottom-up route gives \(6\times10^{4}\). They differ by a factor of about 1.7, which is small enough that either could be right. Combine them with the geometric mean from the previous lesson: \(\sqrt{10^{5}\times6\times10^{4}}\approx7.7\times10^{4}\). If they differed by 100, you would stop and look for a missing or wrong factor instead.</p>
<h3>6. Common slips</h3>
<p>Counting people when the buying unit is a household. Using the whole population when only adults qualify. Multiplying a weekly rate by 12 instead of 52. Forgetting the price or the currency unit at the end. Treating a one-off cost like a yearly one.</p>
` },

"estimation-under-uncertainty": { html: r`
<h3>1. Say how sure you are</h3>
<p>A single number hides your uncertainty. "About \(8\times10^{5}\), give or take a factor of 3" is more honest and more useful. The pair (best guess, typical error factor) is the language of this lesson.</p>
<h3>2. A simple model: errors on the log scale</h3>
<p>Because we compare by ratio, we measure error on the <b>log scale</b>. Suppose a factor is estimated as \(g\) with <b>typical error factor</b> \(k\), meaning the truth is usually between \(g/k\) and \(g\times k\). Write \(s=\ln k\). In the standard model, the log of the error is a bell curve with spread \(s\), so the interval \([g/k,\ g\,k]\) holds the truth roughly two times in three. This is a <i>model</i>, not a law: real errors are not always symmetric or independent.</p>
<h3>3. Combining independent factors</h3>
<p>When you multiply factors, their log errors <b>add</b>, and independent spreads combine like the sides of a right triangle, in quadrature:</p>
\[s_{\text{total}}=\sqrt{s_1^{2}+s_2^{2}+\cdots+s_n^{2}},\qquad k_{\text{total}}=e^{s_{\text{total}}}.\]
<p>If \(n\) factors each have error factor 2, then \(s_{\text{total}}=\sqrt{n}\ln2\), so \(k_{\text{total}}=2^{\sqrt{n}}\). Four factors: \(2^{2}=4\). Nine factors: \(2^{3}=8\), much smaller than the worst case \(2^{9}=512\) because errors in both directions cancel.</p>
<h3>Worked example 1: unequal factors</h3>
<p>Three independent factors with error factors 2, 3 and 1.5. Logs: \(\ln2=0.693\), \(\ln3=1.099\), \(\ln1.5=0.405\). Squares: \(0.481+1.207+0.164=1.852\). Square root: \(1.361\). Then \(e^{1.361}\approx3.9\). The factor 3 dominates; the factor 1.5 barely matters.</p>
<h3>Worked example 2: where to spend effort</h3>
<p>Factors with error factors 4, 2 and 1.5 combine to \(\approx5.0\). Now improve only the worst factor, bringing 4 down to 2: the new combined factor is \(\approx2.9\). Improving the largest uncertainty pays most; polishing the smallest barely changes the total.</p>
<h3>4. Reporting a range</h3>
<p>If your estimate is \(8\times10^{5}\) with typical error factor 3, report \(8\times10^{5}\) with a typical range from \(2.7\times10^{5}\) to \(2.4\times10^{6}\). Notice the range is lopsided in plain numbers (\(-5.3\times10^{5}\), \(+1.6\times10^{6}\)) but symmetric in ratio.</p>
<h3>5. Calibration: check your own honesty</h3>
<p>Keep a short log of your estimates against the real values. If your "factor of 3" intervals miss the truth much more than one time in three, your error factors are too small. Widen them. If they never miss, they are too wide. Calibration improves with practice and is the real skill being trained here.</p>
<h3>6. Common slips</h3>
<p>Adding errors instead of combining them in quadrature. Assuming factors are independent when they share a cause (two estimates both based on the same population guess). Quoting a very precise number with a very rough method.</p>
` }
};
