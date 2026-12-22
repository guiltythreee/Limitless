/** Combinatorics lessons: HTML + TeX. quiz = [question, options, answerIndex, explanation] */
const r = String.raw;
export const LESSONS = {
counting: { html: r`
<h3>1. Why count cleverly?</h3>
<p>How many four-digit PINs are there? You could list \(0000, 0001, \dots\), but there is a faster way. Combinatorics is the art of counting a collection <i>without</i> listing it. Two rules do most of the work.</p>
<h3>2. The sum rule: "or"</h3>
<p>If a task can be done in one of two <b>separate</b> ways, with \(m\) choices in the first and \(n\) in the second, and no choice is in both, there are \(m+n\) choices in total.</p>
<p><b>Example.</b> A shop sells 5 kinds of tea and 3 kinds of coffee. You pick one drink: \(5+3=8\) choices.</p>
<h3>3. The product rule: "and"</h3>
<p>If a task has two stages, with \(m\) ways for the first and, <i>whatever you chose there</i>, \(n\) ways for the second, there are \(m\times n\) ways in all. It extends to any number of stages.</p>
<p><b>Example.</b> A menu has 2 starters, 3 mains and 2 desserts. A full meal: \(2\times3\times2=12\) meals. A tree diagram shows why: each branch splits again at the next stage.</p>
<h3>4. How to use them</h3>
<p>Break the job into stages in the order you would actually make the choices. Write the number of options for each stage on a line, then multiply. If the stages depend on each other, <b>make the most restricted choice first</b>.</p>
<h3>Illustration 1: PINs</h3>
<p>Four digits, each with 10 options: \(10^4=10{,}000\) PINs. With no digit repeated: \(10\times9\times8\times7=5040\).</p>
<h3>Illustration 2: three-digit numbers</h3>
<p>How many three-digit numbers are there? The first digit cannot be 0: \(9\times10\times10=900\).</p>
<h3>Illustration 3: a restriction first</h3>
<p>How many three-digit <b>even</b> numbers have distinct digits? Fill the units digit first: 0 or 2, 4, 6, 8.</p>
<p>If the units digit is 0: \(9\times8=72\) ways for the rest. If it is 2, 4, 6 or 8 (4 ways): the first digit has 8 choices (not 0, not the units digit), the middle has 8, giving \(4\times8\times8=256\). Total: \(72+256=328\).</p>
<h3>5. The complement trick</h3>
<p>Sometimes it is easier to count what you do <i>not</i> want. Number wanted = total − number unwanted.</p>
<p><b>Example.</b> How many 4-digit PINs have at least one repeated digit? Total \(10^4\), minus those with no repeat \(5040\), gives \(4960\).</p>
<h3>Illustration 4: counting divisors</h3>
<p>Every divisor of \(360=2^3\cdot3^2\cdot5\) is \(2^a3^b5^c\) with \(0\le a\le3\), \(0\le b\le2\), \(0\le c\le1\). Choices: \(4\times3\times2=24\) divisors.</p>
<h3>Illustration 5: roads</h3>
<p>There are 3 roads from A to B and 4 from B to C. Going from A to C via B: \(3\times4=12\). Going there and returning by <b>different</b> roads: \(3\cdot4\cdot3\cdot2=72\), because each return leg has one fewer road to choose from.</p>
<h3>Illustration 6: subsets</h3>
<p>Each element of an \(n\)-element set is either in a subset or out, 2 choices each: \(2^n\) subsets. A 5-element set has \(2^5=32\), including the empty set and the whole set.</p>
<h3>Illustration 7: functions</h3>
<p>Functions from a set of \(m\) elements to a set of \(n\) elements: each input has \(n\) possible outputs, so \(n^m\). From 3 elements to 5 elements: \(5^3=125\). One-one (no two inputs share an output): \(5\cdot4\cdot3=60\).</p>
<h3>Illustration 8: numbers from given digits</h3>
<p>Three-digit numbers using the digits 1, 2, 3, 4, 5 and divisible by 5: the last digit must be 5. With repetition allowed the other two digits have \(5\times5=25\) options; without repetition, \(4\times3=12\).</p>
<h3>Common mistakes</h3>
<p>Adding when you should multiply. Forgetting that a later choice may depend on an earlier one. Counting a case twice because the "or" ways overlap.</p>`,
quiz: [
[r`A code has 2 letters (A–Z) followed by 3 digits (0–9). How many codes?`,[r`\(26^2\cdot10^3\)`,r`\(26\cdot2+10\cdot3\)`,r`\(26^3\cdot10^2\)`,r`\(36^5\)`],0,r`Five stages: \(26\cdot26\cdot10\cdot10\cdot10\).`],
[r`How many 4-digit numbers have all digits different?`,["5040","4536","9000","3024"],1,r`First digit 9 ways (not 0), then 9, 8, 7: \(9\cdot9\cdot8\cdot7=4536\).`],
[r`How many positive divisors does \(72=2^3\cdot3^2\) have?`,["6","10","12","24"],2,r`\((3+1)(2+1)=12\).`]]},

permutations: { html: r`
<h3>1. Order matters</h3>
<p>A <b>permutation</b> is an arrangement of objects in a definite order. ABC and CAB are different permutations of the same three letters.</p>
<h3>2. Arranging all n objects</h3>
<p>There are \(n\) choices for the first position, \(n-1\) for the second, and so on down to 1. By the product rule the total is the factorial:</p>\[n!=n(n-1)(n-2)\cdots2\cdot1,\qquad 0!=1\]
<p>Why \(0!=1\)? There is exactly one way to arrange nothing: do nothing.</p>
<h3>3. Arranging r of n objects</h3>
<p>Fill only \(r\) positions from \(n\) objects: \(n(n-1)\cdots(n-r+1)\), which equals</p>\[P(n,r)=\frac{n!}{(n-r)!}\]
<h3>Illustration 1: a race</h3>
<p>Gold, silver and bronze among 8 runners: \(P(8,3)=8\cdot7\cdot6=336\).</p>
<h3>4. Repeated objects</h3>
<p>If some objects are identical, swapping them gives nothing new, so we over-counted. Divide by the arrangements of each identical group:</p>\[\frac{n!}{n_1!\,n_2!\cdots n_k!}\]
<h3>Illustration 2: words</h3>
<p>BANANA has 6 letters: 3 A's, 2 N's, 1 B. Arrangements: \(\frac{6!}{3!\,2!\,1!}=60\). MISSISSIPPI: \(\frac{11!}{4!\,4!\,2!}=34650\).</p>
<h3>5. Restrictions</h3>
<p><b>Together:</b> glue the objects into one block, arrange the blocks, then arrange inside the block.</p>
<p><b>Not together:</b> total − together.</p>
<p><b>Separated:</b> place the others first, then put the special objects into the gaps.</p>
<h3>Illustration 3: together</h3>
<p>4 men and 3 women stand in a row. Arrangements with all 3 women adjacent: treat them as one block, so there are 5 items: \(5!\times3!=720\).</p>
<h3>Illustration 4: not together</h3>
<p>Same people, but no two women adjacent. Arrange the 4 men: \(4!=24\). This makes 5 gaps; choose positions for the 3 women in order: \(P(5,3)=60\). Total \(24\times60=1440\).</p>
<h3>6. Circular arrangements</h3>
<p>Around a table, rotating everyone gives the same arrangement. Fix one person and arrange the rest: \((n-1)!\). Seating 6 people at a round table: \(5!=120\).</p>
<h3>Illustration 5: vowels together</h3>
<p>Arrangements of EQUATION with all vowels together. Vowels: E, U, A, I, O (5). Consonants: Q, T, N (3). Glue the vowels into one block: 4 items arrange in \(4!\) ways, and the vowels inside the block in \(5!\) ways. Total \(4!\times5!=2880\).</p>
<h3>Illustration 6: rank in a dictionary</h3>
<p>Find the rank of MATH among all arrangements of its letters in alphabetical order. Sorted letters: A, H, M, T.</p>
<p>Words starting with A: \(3!=6\). Starting with H: 6. Starting with MA: MAHT, then MATH, so MATH is 2nd in that group. Rank \(=6+6+2=14\).</p>
<h3>Illustration 7: necklaces</h3>
<p>Six different beads on a necklace. A circle gives \((6-1)!=120\), but a necklace can be flipped over, so each arrangement equals its mirror image: \(\frac{5!}{2}=60\).</p>
<h3>Illustration 8: numbers from digits</h3>
<p>Four-digit numbers from 1, 2, 3, 4, 5 with no repeats: \(P(5,4)=120\). Of these, the even ones: last digit 2 or 4 (2 ways), then arrange 3 of the other 4 digits: \(2\times P(4,3)=2\times24=48\).</p>
<h3>Common mistakes</h3>
<p>Using \(n!\) when objects repeat. Treating a block as one position and forgetting to arrange within it. Using \(n!\) for a circle.</p>`,
quiz: [
[r`How many ways can 5 people be arranged in a line?`,["25","60","120","720"],2,r`\(5!=120\).`],
[r`How many distinct arrangements of the letters of LEVEL?`,["120","60","30","24"],2,r`5 letters with L twice and E twice: \(5!/(2!\,2!)=30\).`],
[r`Six people sit at a round table. How many arrangements?`,["720","120","60","24"],1,r`Fix one person: \((6-1)!=120\).`]]},

combinations: { html: r`
<h3>1. Order does not matter</h3>
<p>Choosing a committee of 3 from 5 people is different from arranging 3 of them in a row. {Ann, Bo, Cy} is the same committee however you list it. A <b>combination</b> is such a selection.</p>
<h3>2. The formula, built from permutations</h3>
<p>Count ordered selections first: \(P(n,r)\). Each unordered group has been counted \(r!\) times (once per ordering). So divide:</p>\[\binom nr=\frac{P(n,r)}{r!}=\frac{n!}{r!\,(n-r)!}\]
<p>Read \(\binom nr\) as "n choose r". Other notations: \(C(n,r)\), \({}^nC_r\).</p>
<h3>3. Useful facts</h3>
<p>\(\binom n0=\binom nn=1\), \(\binom n1=n\). <b>Symmetry:</b> \(\binom nr=\binom n{n-r}\), because choosing who is in is the same as choosing who is out.</p>
<h3>Illustration 1: cards</h3>
<p>Number of 5-card hands from 52 cards: \(\binom{52}{5}=2{,}598{,}960\).</p>
<h3>Illustration 2: committees with conditions</h3>
<p>A committee has 3 men and 2 women, chosen from 6 men and 5 women: \(\binom63\binom52=20\times10=200\). Choose each group, then multiply.</p>
<p>"At least one woman" in a committee of 4 from 5 men and 4 women: total \(\binom94=126\), minus all-men \(\binom54=5\), gives 121.</p>
<h3>Illustration 3: geometry</h3>
<p>Handshakes among 8 people: \(\binom82=28\). Diagonals of an \(n\)-sided polygon: choose any 2 vertices, \(\binom n2\), and remove the \(n\) sides, giving \(\frac{n(n-3)}2\).</p>
<h3>4. Splitting into groups</h3>
<p>Split 10 people into groups of 4, 3 and 3 (groups unlabelled by size): the 4-group \(\binom{10}4\), then \(\binom63\) for a 3-group, and the last 3 are fixed. If the two groups of 3 are interchangeable, divide by \(2!\): \(\frac{210\times20}{2}=2100\).</p>
<h3>5. Which one should I use?</h3>
<p>Ask: <b>if I swap two chosen items, do I get something different?</b> If yes, permutation. If no, combination. Choosing a president and a secretary is a permutation; choosing two representatives is a combination.</p>
<h3>Illustration 4: always and never</h3>
<p>A committee of 5 is chosen from 9 people, including Asha and Ben. Asha always included: choose the other 4 from 8, \(\binom84=70\). Asha never: \(\binom85=56\). Both included: \(\binom73=35\). Exactly one of them: \(2\binom74=70\).</p>
<p>Check: both + exactly one + neither \(=35+70+21=126=\binom95\).</p>
<h3>Illustration 5: rectangles on a chessboard</h3>
<p>A rectangle is fixed by choosing 2 of the 9 vertical lines and 2 of the 9 horizontal lines: \(\binom92^2=36^2=1296\). Squares are counted by size: \(1^2+2^2+\dots+8^2=204\).</p>
<h3>Illustration 6: triangles from points</h3>
<p>10 points in a plane, of which 4 lie on one line. Any 3 points make a triangle unless they are all on the line: \(\binom{10}3-\binom43=120-4=116\).</p>
<h3>Illustration 7: poker hands</h3>
<p>A hand is 5 cards from 52, \(2{,}598{,}960\) in all. <b>Four of a kind:</b> choose the rank, then any fifth card: \(13\times48=624\). <b>Full house:</b> \(13\binom43\times12\binom42=3744\). <b>One pair:</b> \(13\binom42\binom{12}3\,4^3=1{,}098{,}240\).</p>
<h3>Common mistakes</h3>
<p>Using \(P(n,r)\) for a committee. Forgetting to divide when groups are identical. Adding instead of multiplying the independent choices.</p>`,
quiz: [
[r`Evaluate \(\binom{10}{3}\).`,["30","120","720","1000"],1,r`\(\frac{10\cdot9\cdot8}{3\cdot2\cdot1}=120\).`],
[r`A committee of 3 men and 2 women is chosen from 6 men and 5 women. How many committees?`,["50","120","200","330"],2,r`\(\binom63\binom52=20\cdot10\).`],
[r`How many diagonals does a hexagon have?`,["6","9","12","15"],1,r`\(\binom62-6=15-6=9\).`]]},

binomial: { html: r`
<h3>1. Expanding powers</h3>
<p>\((x+y)^2=x^2+2xy+y^2\), \((x+y)^3=x^3+3x^2y+3xy^2+y^3\). The coefficients 1, 2, 1 and 1, 3, 3, 1 are not accidents. They count things.</p>
<h3>2. Why combinations appear</h3>
<p>Write \((x+y)^n=(x+y)(x+y)\cdots(x+y)\). To get a term, pick \(x\) or \(y\) from each bracket. A term \(x^{n-k}y^k\) arises whenever \(y\) is picked from exactly \(k\) of the \(n\) brackets, and there are \(\binom nk\) ways to choose which \(k\) brackets. Hence the <b>binomial theorem</b>:</p>\[(x+y)^n=\sum_{k=0}^{n}\binom nk x^{n-k}y^{k}\]
<h3>3. Pascal's triangle</h3>
<p>Write the coefficients for \(n=0,1,2,\dots\) in rows. Each number is the sum of the two above it. This is <b>Pascal's rule</b>:</p>\[\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}\]
<p><b>Why:</b> choose \(k\) people from \(n\), and single out one person, Zoe. Either Zoe is in the group (choose the other \(k-1\) from \(n-1\)) or she is not (choose all \(k\) from the other \(n-1\)).</p>
<h3>4. Total of a row</h3>
<p>Put \(x=y=1\): \(\sum_k\binom nk=2^n\). It also counts all subsets of an \(n\)-set, by size. Put \(x=1,y=-1\): the alternating sum is 0.</p>
<h3>Illustration 1: a coefficient</h3>
<p>Coefficient of \(x^3\) in \((2x+1)^5\): the term is \(\binom53(2x)^3(1)^2=10\cdot8x^3=80x^3\).</p>
<h3>Illustration 2: the general term</h3>
<p>The \((k+1)\)th term is \(T_{k+1}=\binom nk x^{n-k}y^k\). Constant term of \(\left(x+\frac1x\right)^6\): \(\binom6k x^{6-2k}\); we need \(6-2k=0\), so \(k=3\) and the term is \(\binom63=20\).</p>
<h3>Illustration 3: lattice paths</h3>
<p>Walk from the bottom-left to the top-right of a 3 × 3 grid, moving only right (R) or up (U). Every path is a word with 3 R's and 3 U's. Choose which 3 of the 6 steps are R: \(\binom63=20\) paths.</p>
<h3>Illustration 4: the hockey stick</h3>
<p>Adding along a diagonal of Pascal's triangle gives the next entry down: \(\binom22+\binom32+\binom42+\binom52+\binom62=\binom73=35\).</p>
<h3>Illustration 5: powers of 11</h3>
<p>The rows of Pascal's triangle are the digits of powers of 11: row 4 is 1, 4, 6, 4, 1, so \(11^4=14641\). (From row 5 on, carrying breaks the pattern.)</p>
<h3>Illustration 6: a famous identity</h3>
<p>\(\sum_{k=0}^n\binom nk^2=\binom{2n}{n}\). Count committees of \(n\) people from \(n\) men and \(n\) women. Choosing \(k\) men and \(n-k\) women gives \(\binom nk\binom n{n-k}=\binom nk^2\). Adding over all \(k\) counts every committee, which is also \(\binom{2n}n\). Check \(n=3\): \(1+9+9+1=20=\binom63\).</p>
<h3>Illustration 7: approximation</h3>
<p>For small \(h\), the first terms dominate: \((1+h)^n\approx1+nh+\binom n2h^2\). So \((1.02)^5\approx1+0.10+0.004=1.104\); the true value is 1.10408.</p>
<h3>Illustration 8: middle term</h3>
<p>\((x+y)^8\) has 9 terms, so the middle one is the 5th: \(\binom84x^4y^4=70x^4y^4\).</p>
<h3>Common mistakes</h3>
<p>Forgetting that \(y\) can carry a coefficient: the \(2\) in \(2x\) is also raised to a power. Sign errors in \((x-y)^n\). Counting from \(k=1\) instead of \(0\).</p>`,
quiz: [
[r`Coefficient of \(x^2\) in \((1+x)^6\)`,["6","12","15","20"],2,r`\(\binom62=15\).`],
[r`How many subsets does a 5-element set have?`,["10","25","32","120"],2,r`\(\sum_k\binom5k=2^5\).`],
[r`How many shortest paths go from corner to corner of a \(4\times4\) grid (right and up moves)?`,["16","56","70","256"],2,r`Choose 4 of the 8 steps to be right: \(\binom84=70\).`]]}
};
