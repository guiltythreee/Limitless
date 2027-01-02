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
<h3>Practice</h3>
<p>For each problem, identify the sample space and the counting principle before calculating. Open the hints in order; the solution includes a check on the cases being counted.</p>
<p><b>Problem 1</b> <i>(overlapping cases)</i>. How many integers from 1 to 60 inclusive are divisible by 4 or by 6?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Count multiples of 4 and multiples of 6 separately.</li><li>Numbers divisible by both are multiples of their least common multiple.</li><li>Subtract the overlap once; otherwise it is counted twice.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are \(\lfloor60/4\rfloor=15\) multiples of 4 and \(\lfloor60/6\rfloor=10\) multiples of 6. Their intersection consists of multiples of \(\operatorname{lcm}(4,6)=12\), of which there are \(\lfloor60/12\rfloor=5\). Hence the total is \(15+10-5=20\). The subtraction is necessary because each common multiple was included in both initial counts.</div></details>
<p><b>Problem 2</b> <i>(dependent choices)</i>. How many five-digit positive integers have distinct digits and are even?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Split according to whether the final digit is 0 or is one of 2, 4, 6, 8.</li><li>If the final digit is 0, count the first digit before the three middle digits.</li><li>If the final digit is nonzero, the first digit has 8 choices; then fill the middle positions.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">If the final digit is 0, the first digit has 9 choices and the three middle positions have \(8\cdot7\cdot6\) choices, giving \(9\cdot8\cdot7\cdot6=3024\). If the final digit is one of 2, 4, 6, 8, there are 4 choices for it; the first digit then has 8 choices (nonzero and different from the final digit), and the middle positions have \(8\cdot7\cdot6\) choices. This gives \(4\cdot8\cdot8\cdot7\cdot6=10752\). The cases are disjoint, so the total is \(3024+10752=13776\).</div></details>
<p><b>Problem 3</b> <i>(complement)</i>. A six-character code is an ordered string of distinct letters from the 26-letter English alphabet. How many such codes contain at least one of A or B?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Count all six-character codes first.</li><li>It is easier to count codes containing neither A nor B.</li><li>Use the complement: wanted = total minus neither.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are \(P(26,6)\) codes in total. A code containing neither A nor B uses six distinct letters from the other 24, in order, so there are \(P(24,6)\) such codes. Therefore the required number is \(P(26,6)-P(24,6)\). This counts a code containing both A and B once, as required by “at least one”.</div></details>
<p><b>Problem 4</b> <i>(classifying functions)</i>. Let \(A\) have 3 elements and \(B\) have 4. How many functions \(f:A\to B\) are there, and how many are one-to-one?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>A function chooses one output in B for each input in A.</li><li>For an arbitrary function, outputs may repeat.</li><li>For a one-to-one function, the three outputs must be distinct.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Each of the three inputs has 4 independent output choices, so there are \(4^3=64\) functions. For a one-to-one function, the first input has 4 choices, the second 3 remaining choices and the third 2, giving \(4\cdot3\cdot2=24\). Thus 40 of the functions are not one-to-one.</div></details>
<p><b>Problem 5</b> <i>(bijection and proof)</i>. Prove that an \(n\)-element set has exactly \(2^n\) subsets, including the empty set and the whole set. Give an explicit one-to-one correspondence with binary strings of length \(n\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Fix an ordering \(a_1,\ldots,a_n\) of the set.</li><li>Associate a bit with each element, recording whether it is selected.</li><li>Explain why every subset gives one string and every string comes from exactly one subset.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Fix an ordering \(a_1,\ldots,a_n\). Map a subset \(S\) to the string \(b_1\cdots b_n\), where \(b_i=1\) exactly when \(a_i\in S\), and \(b_i=0\) otherwise. This map is injective because two different subsets differ on some element and therefore on its bit. It is surjective because any binary string determines the subset of elements whose positions carry 1. It is a bijection. There are two choices for each of the \(n\) bits, so there are \(2^n\) strings and hence \(2^n\) subsets. For \(n=0\), the unique empty string corresponds to the empty subset.</div></details>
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
<p>For integers \(n\ge0\) and \(0\le r\le n\), fill only \(r\) positions from \(n\) distinct objects: \(n(n-1)\cdots(n-r+1)\), which equals</p>\[P(n,r)=\frac{n!}{(n-r)!}\]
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
<h3>Practice</h3>
<p>State what is being arranged, whether positions are distinguishable, and whether repeated objects are identical before applying a formula.</p>
<p><b>Problem 1</b> <i>(ordered assignment)</i>. From 8 applicants, how many ways can a chair, secretary and treasurer be appointed if no person may hold more than one office?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>The three offices are distinct, so swapping two appointees changes the outcome.</li><li>Choose the chair, then the secretary, then the treasurer.</li><li>Check that the number of choices decreases after each appointment.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are 8 choices for chair, 7 for secretary and 6 for treasurer. The product rule gives \(8\cdot7\cdot6=P(8,3)=336\).</div></details>
<p><b>Problem 2</b> <i>(identical objects)</i>. How many distinct arrangements of the letters in BALLOON are there?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>There are 7 letters, but L occurs twice and O occurs twice.</li><li>First pretend all letters are distinct, then account for swaps of identical letters.</li><li>Divide by \(2!2!\), not by \(7!\).</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">If all seven letters were distinct there would be \(7!\) arrangements. Swapping the two Ls or the two Os does not create a new word, so each distinct arrangement has been counted \(2!2!\) times. The answer is \(\frac{7!}{2!2!}=1260\).</div></details>
<p><b>Problem 3</b> <i>(circular arrangements and complement)</i>. Seven distinct people sit around a round table. How many circular arrangements have two specified people not adjacent?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Count all circular arrangements by fixing one person.</li><li>For the unwanted case, glue the specified pair into one block.</li><li>There are two internal orders for that block.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are \((7-1)!=720\) circular arrangements in total. If the specified pair are adjacent, treat them as one block; there are then 6 objects around the table, giving \((6-1)!\) circular arrangements, and the pair can be ordered in 2 ways. Thus there are \(2\cdot5!=240\) adjacent arrangements. The required number is \(720-240=480\). Rotations are identified in both counts, while reflections are not.</div></details>
<p><b>Problem 4</b> <i>(gap method)</i>. In how many ways can 5 distinct men and 4 distinct women stand in a row if no two women are adjacent?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Arrange the men first.</li><li>The men create gaps before, between and after them.</li><li>Choose 4 of those gaps, then order the women in them.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Arrange the men in \(5!\) ways. This creates 6 distinct gaps. Choose 4 gaps for the women in \(\binom64\) ways and arrange the 4 distinct women in \(4!\) ways. The total is \(5!\binom64 4!=120\cdot15\cdot24=43200\).</div></details>
<p><b>Problem 5</b> <i>(lexicographic rank)</i>. List all permutations of A, B, C, D, E in alphabetical order. What is the rank of CBADE, counting the first word as rank 1?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Count words that begin with a letter earlier than C.</li><li>After fixing C, count words whose second letter is earlier than B.</li><li>Continue position by position, and add 1 for CBADE itself.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Words beginning with A or B contribute \(2\cdot4!=48\). With prefix C, words whose second letter is A contribute \(3!=6\). With prefix CB, the remaining letters are A, D, E and the target begins with A, so there are no earlier choices at the third position. No later position contributes an earlier word. Thus 54 words precede CBADE, and its rank is \(54+1=55\).</div></details>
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
<p>For integers \(n\ge0\) and \(0\le r\le n\), count ordered selections first: \(P(n,r)\). Each unordered group has been counted \(r!\) times (once per ordering). So divide:</p>\[\binom nr=\frac{P(n,r)}{r!}=\frac{n!}{r!\,(n-r)!}\]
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
<p>10 points in a plane, of which exactly 4 lie on one line, and no other three are collinear. Under this assumption, any 3 points make a triangle unless they are all on the line: \(\binom{10}3-\binom43=120-4=116\).</p>
<h3>Illustration 7: poker hands</h3>
<p>A hand is 5 cards from 52, \(2{,}598{,}960\) in all. <b>Four of a kind:</b> choose the rank, then any fifth card: \(13\times48=624\). <b>Full house:</b> \(13\binom43\times12\binom42=3744\). <b>One pair:</b> \(13\binom42\binom{12}3\,4^3=1{,}098{,}240\).</p>
<h3>Practice</h3>
<p>For each selection, distinguish labelled roles or groups from interchangeable ones. When useful, count the same collection in two different ways.</p>
<p><b>Problem 1</b> <i>(restricted committee)</i>. A committee of 5 is chosen from 7 men and 6 women. How many committees contain exactly 2 women?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Choose the women and men separately.</li><li>The two choices determine disjoint parts of the committee.</li><li>Multiply the numbers of choices.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Choose 2 of the 6 women and 3 of the 7 men. These choices are independent, so the number is \(\binom62\binom73=15\cdot35=525\).</div></details>
<p><b>Problem 2</b> <i>(unlabelled groups)</i>. In how many ways can 8 distinct people be split into two groups of 4 if the groups have no names or labels?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>First choose the members of one group.</li><li>Every split is counted again when the other group is chosen as the first group.</li><li>Divide by the number of ways to exchange the two groups.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Choosing 4 of the 8 people gives \(\binom84=70\), but each unlabelled split is counted twice: once for each group being selected first. Therefore the number is \(\binom84/2=35\). The division is valid because the two disjoint groups are distinct as sets, even though neither has a label.</div></details>
<p><b>Problem 3</b> <i>(non-adjacent selection)</i>. A circular table has 9 numbered seats. How many ways can 4 seats be selected so that no two selected seats are adjacent around the circle?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>First count selections on a line of 9 positions with no adjacent choices.</li><li>For the circle, split according to whether seat 1 is selected.</li><li>If seat 1 is selected, seats 2 and 9 are forbidden; otherwise choose 4 from seats 2 through 9 with no adjacency.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">If seat 1 is selected, seats 2 and 9 cannot be selected, and we need 3 non-adjacent seats from the line 3 through 8 (6 positions). The number is \(\binom{6-3+1}{3}=\binom43=4\). If seat 1 is not selected, choose 4 non-adjacent seats from the line 2 through 9 (8 positions), giving \(\binom{8-4+1}{4}=\binom54=5\). The total is \(4+5=9\). The line formula follows by shifting selected positions \(i_1<\cdots<i_k\) with gaps at least 2 to \(j_t=i_t-(t-1)\), producing an ordinary \(k\)-subset of \(n-k+1\) positions.</div></details>
<p><b>Problem 4</b> <i>(Vandermonde identity)</i>. Let two disjoint groups contain \(m\) and \(n\) people. Prove that
\[
\sum_{k=0}^{r}\binom{m}{k}\binom{n}{r-k}=\binom{m+n}{r},
\]
where a binomial coefficient is interpreted as zero when its lower index is outside its valid range.</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Count committees of size \(r\) from the combined population.</li><li>Partition committees according to the number \(k\) chosen from the first group.</li><li>Explain why these cases are disjoint and exhaustive.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are \(\binom{m+n}{r}\) committees of size \(r\) from the combined population. A committee containing exactly \(k\) people from the first group must contain \(r-k\) from the second, and there are \(\binom mk\binom n{r-k}\) such committees. As \(k\) ranges from 0 to \(r\), these cases are disjoint and cover every committee. Summing their counts gives the identity. The zero convention automatically handles values of \(k\) that are impossible for either group.</div></details>
<p><b>Problem 5</b> <i>(counting twice)</i>. Prove that
\[
\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}.
\]
Give a combinatorial proof, not an algebraic manipulation of factorials.</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Take two disjoint groups, each containing \(n\) people.</li><li>Count committees of size \(n\) from the combined \(2n\) people.</li><li>Partition by the number \(k\) selected from the first group.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are \(\binom{2n}{n}\) committees of size \(n\) from the two groups together. If exactly \(k\) are selected from the first group, then \(n-k\) must be selected from the second. The number is \(\binom nk\binom n{n-k}=\binom nk^2\), by symmetry of binomial coefficients. Summing over \(k=0,\ldots,n\) partitions all committees into disjoint cases and proves the identity.</div></details>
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
<h3>Practice</h3>
<p>Use the general term with its index range stated explicitly. For coefficient problems, solve the exponent equation before substituting the index.</p>
<p><b>Problem 1</b> <i>(coefficient with signs)</i>. Find the coefficient of \(x^4y^3\) in \((2x-3y)^7\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>In the general term, choose \(k\) copies of \(-3y\).</li><li>The power of \(y\) is \(k\), so set \(k=3\).</li><li>Keep the sign of \((-3)^3\).</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The general term is \(\binom7k(2x)^{7-k}(-3y)^k\). To obtain \(x^4y^3\), take \(k=3\), giving coefficient \(\binom73 2^4(-3)^3=35\cdot16\cdot(-27)=-15120\).</div></details>
<p><b>Problem 2</b> <i>(constant term)</i>. Find the constant term in \(\left(x^2-\frac2x\right)^9\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>The term indexed by \(k\) has power \(x^{2(9-k)-k}\).</li><li>Set this exponent equal to zero.</li><li>Only one integer index in the range \(0\le k\le9\) satisfies the equation.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The general term is \(\binom9k(x^2)^{9-k}(-2/x)^k=\binom9k(-2)^k x^{18-3k}\). A constant term requires \(18-3k=0\), so \(k=6\). Its coefficient is \(\binom96(-2)^6=84\cdot64=5376\).</div></details>
<p><b>Problem 3</b> <i>(coefficient convolution)</i>. Find the coefficient of \(x^5\) in \((1+x)^8(1+x)^7\), and explain why the answer can also be written as a single binomial coefficient.</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Combine the factors using the law of exponents.</li><li>Alternatively, multiply terms whose exponents add to 5.</li><li>Interpret the product as choosing 5 objects from two disjoint groups of sizes 8 and 7.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Since \((1+x)^8(1+x)^7=(1+x)^{15}\), the coefficient is \(\binom{15}{5}=3003\). Expanding the product separately gives \(\sum_{k=0}^{5}\binom8k\binom7{5-k}\). This is the same count: choose 5 objects from two disjoint groups of sizes 8 and 7, partitioned by the number \(k\) chosen from the first group.</div></details>
<p><b>Problem 4</b> <i>(lattice paths)</i>. A path from \((0,0)\) to \((4,4)\) uses only unit steps right and up. How many such paths pass through \((2,1)\)?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Every path through the specified point splits uniquely into an initial and a final segment.</li><li>The first segment has 2 right steps and 1 up step.</li><li>The second has 2 right steps and 3 up steps.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">From \((0,0)\) to \((2,1)\), there are 3 steps with 1 up step, giving \(\binom31=3\) paths. From \((2,1)\) to \((4,4)\), there are 5 steps with 2 right steps, giving \(\binom52=10\) paths. Concatenation is a bijection between a pair of such segments and a full path through \((2,1)\), so the answer is \(3\cdot10=30\).</div></details>
<p><b>Problem 5</b> <i>(combinatorial identity)</i>. Prove the hockey-stick identity
\[
\sum_{j=r}^{n}\binom jr=\binom{n+1}{r+1}
\]
for integers \(0\le r\le n\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Count subsets of size \(r+1\) from \(\{1,\ldots,n+1\}\).</li><li>Classify each subset by its largest element, say \(j+1\).</li><li>Once the largest element is fixed, choose the other \(r\) elements from the \(j\) smaller elements.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are \(\binom{n+1}{r+1}\) subsets of size \(r+1\) from \(\{1,\ldots,n+1\}\). If the largest element is \(j+1\), then the remaining \(r\) elements must be chosen from \(\{1,\ldots,j\}\), giving \(\binom jr\) subsets. The possible largest elements correspond to \(j=r,\ldots,n\). These classes are disjoint and exhaustive, so summing their sizes proves the identity.</div></details>
<h3>Common mistakes</h3>
<p>Forgetting that \(y\) can carry a coefficient: the \(2\) in \(2x\) is also raised to a power. Sign errors in \((x-y)^n\). Counting from \(k=1\) instead of \(0\).</p>`,
quiz: [
[r`Coefficient of \(x^2\) in \((1+x)^6\)`,["6","12","15","20"],2,r`\(\binom62=15\).`],
[r`How many subsets does a 5-element set have?`,["10","25","32","120"],2,r`\(\sum_k\binom5k=2^5\).`],
[r`How many shortest paths go from corner to corner of a \(4\times4\) grid (right and up moves)?`,["16","56","70","256"],2,r`Choose 4 of the 8 steps to be right: \(\binom84=70\).`]]},

"stars-bars": { html: r`
<p><b>In this lesson</b> you will learn to count the ways of sharing identical items among distinct boxes, and to recognise the many questions that are really this one question in disguise.</p>
<h3>1. Choosing with repetition</h3>
<p>Ten identical sweets are shared among 4 children, and a child may get none. Or you pick 5 pieces of fruit from four kinds (apples, bananas, cherries, dates) and may take the same kind more than once.</p>
<p>These look different but are the same problem: <b>split \(n\) identical things among \(k\) labelled boxes</b>. Permutations and combinations do not apply, because an item can be used again and the items cannot be told apart.</p>
<h3>2. The stars-and-bars picture</h3>
<p>Draw each sweet as a star and separate the children with bars. Four children need 3 bars. The row \(\star\star\star\,|\,\star\star\star\star\,|\,\star\,|\,\star\star\) means child 1 gets 3 sweets, child 2 gets 4, child 3 gets 1 and child 4 gets 2.</p>
<p>Every share-out gives exactly one such row, and every row of 10 stars and 3 bars gives exactly one share-out. So counting share-outs is the same as counting rows.</p>
<p>A row has \(10+3=13\) places. Choose which 3 places hold the bars and fill the rest with stars: \(\binom{13}{3}=286\).</p>
<h3>3. The formula</h3>
<p>For integers \(n\ge0\) and \(k\ge1\), the number of ways to put \(n\) identical items into \(k\) distinct boxes, with empty boxes allowed, is
\[\binom{n+k-1}{k-1}=\binom{n+k-1}{n}.\]
This also counts the solutions of \(x_1+x_2+\dots+x_k=n\) in non-negative integers (where \(x_i\) is the amount in box \(i\)), and the ways to choose \(n\) objects from \(k\) types when repeats are allowed.</p>
<h3>4. When every box must get something</h3>
<p>If each box needs at least one item, then \(n\ge k\) is necessary; if \(n<k\), there are no valid distributions. Hand one item to every box first. That leaves \(n-k\) items to share freely among \(k\) boxes:
\[\binom{(n-k)+k-1}{k-1}=\binom{n-1}{k-1}.\]
This counts the solutions of \(x_1+\dots+x_k=n\) in <i>positive</i> integers.</p>
<p>The same trick handles any minimum amounts: set the required amounts aside, then share out what is left. If the required amounts already exceed \(n\), the count is zero.</p>
<h3>5. A method</h3>
<p><b>(1)</b> Name the boxes and say what is being shared. <b>(2)</b> Remove any guaranteed amounts so that what is left can be shared freely. <b>(3)</b> Apply \(\binom{n+k-1}{k-1}\) with the remaining \(n\). <b>(4)</b> Test the idea on a tiny case that you can list by hand.</p>
<h3>6. When the formula does not apply</h3>
<p>The formula needs identical items and distinct boxes. If the 10 sweets were all different, each could go to any of 4 children independently, giving \(4^{10}\) outcomes, far more than 286. If the children were not distinguishable, the problem becomes one of splitting a number into parts (partitions), which is counted differently.</p>
<h3>Illustration 1: sweets</h3>
<p>10 identical sweets, 4 children, empty hands allowed: \(\binom{13}{3}=286\). The figure for this lesson shows the row for the share-out 3, 4, 1, 2.</p>
<h3>Illustration 2: equations</h3>
<p>Non-negative solutions of \(x+y+z=10\): \(n=10\), \(k=3\), so \(\binom{12}{2}=66\). Positive solutions: \(\binom{9}{2}=36\).</p>
<h3>Illustration 3: minimum amounts</h3>
<p>Solutions of \(x_1+x_2+x_3+x_4=20\) with \(x_1\ge2\) and \(x_2\ge3\). Reserve 2 for the first variable and 3 for the second. That leaves \(20-5=15\) to share among 4 variables: \(\binom{18}{3}=816\).</p>
<h3>Illustration 4: a mixed box of fruit</h3>
<p>Choose 5 pieces of fruit from 4 kinds, repeats allowed. The boxes are the kinds and the items are the 5 pieces: \(\binom{5+4-1}{4-1}=\binom{8}{3}=56\).</p>
<h3>Illustration 5: counting terms</h3>
<p>Each term of \((a+b+c+d)^6\) has the form \(a^ib^jc^kd^l\) with \(i+j+k+l=6\). Different exponent lists are different terms, so there are \(\binom{9}{3}=84\) terms before any coefficients are combined.</p>
<h3>Illustration 6: a check by listing</h3>
<p>3 sweets for 2 children: the possibilities are \((0,3),(1,2),(2,1),(3,0)\), which is 4. The formula gives \(\binom{3+2-1}{1}=4\). Matching a case you can list is the quickest way to catch a slip in \(n+k-1\).</p>
<h3>Illustration 7: an upper limit</h3>
<p>How many solutions of \(x+y+z=10\) have every variable at most 5? Start from the 66 unrestricted solutions.</p>
<p>Those with \(x\ge6\): write \(x=6+x'\), so \(x'+y+z=4\) has \(\binom{6}{2}=15\) solutions. The same holds for \(y\) and for \(z\), giving 45 bad solutions. No solution can break the limit twice, since two variables of at least 6 would sum to at least 12. The answer is \(66-45=21\). The Inclusion–exclusion lesson turns this "count everything, then remove the bad ones" step into a general tool.</p>
<h3>Connections</h3>
<p>A row of stars and bars is a word of \(n+k-1\) symbols with \(k-1\) bars, so counting rows is the choosing of positions from the Combinations lesson. It is also a lattice path with \(n\) steps of one kind and \(k-1\) of the other, like the paths in the Binomial lesson. In the Generating functions lesson the same number appears as the coefficient of \(x^n\) in \(1/(1-x)^k\).</p>
<h3>Common mistakes</h3>
<p>Writing \(\binom{n+k}{k}\) or \(\binom{n+k}{k-1}\): the top number is \(n+k-1\), because there are only \(k-1\) bars. Using the formula for different items. Forgetting to subtract the guaranteed amounts before applying it.</p>
<h3>Practice</h3>
<p>Try each problem on your own first. Open the hints one at a time: they move from a nudge to the full setup. The solution explains why the method works.</p>
<p><b>Problem 1</b> <i>(routine)</i>. Eight identical pencils are shared among 3 students, and a student may get none. How many ways are there?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>What are the stars and what are the boxes?</li><li>There are 3 boxes, so how many bars separate them?</li><li>A row has \(8+2=10\) places. Choose which 2 are bars.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Stars: 8 pencils. Boxes: 3 students, so 2 bars. Count the rows of 8 stars and 2 bars: \(\binom{10}{2}=45\). <b>Check:</b> the general formula \(\binom{n+k-1}{k-1}\) with \(n=8,k=3\) gives the same value.</div></details>
<p><b>Problem 2</b> <i>(formulation)</i>. An ice-cream shop has 5 flavours. A box holds 6 scoops, flavours may repeat, and the order of scoops in the box does not matter. How many different boxes are possible?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Decide what plays the role of the boxes. (Not the scoops.)</li><li>Each flavour is a box, and the 6 scoops are the identical items to share out.</li><li>Use \(n=6\) items and \(k=5\) boxes.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The boxes are the 5 flavours and the items are the 6 scoops, so a box of ice cream is a solution of \(x_1+\dots+x_5=6\) in non-negative integers, where \(x_i\) is the number of scoops of flavour \(i\). The count is \(\binom{6+5-1}{5-1}=\binom{10}{4}=210\).</div></details>
<p><b>Problem 3</b> <i>(minimum amounts)</i>. 16 identical books are put on 4 shelves. Shelf A must hold at least 2 books and each other shelf at least 1. How many ways are there?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Which books are already decided?</li><li>Place the required \(2+1+1+1=5\) books first.</li><li>Share the remaining books freely among the 4 shelves.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">After placing the 5 required books, \(16-5=11\) books remain, and they can go on any shelf. The count is \(\binom{11+4-1}{3}=\binom{14}{3}=364\).</div></details>
<p><b>Problem 4</b> <i>(error diagnosis)</i>. A student says: “6 identical balls go into 3 boxes with no box empty, so the answer is \(\binom{6+3-1}{2}=28\).” What is wrong, and what is the right answer?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Read the condition on the boxes again.</li><li>The formula \(\binom{n+k-1}{k-1}\) allows empty boxes.</li><li>Give every box one ball first.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The value 28 counts the ways when empty boxes are <i>allowed</i>. With no empty box, put one ball in each box first, leaving \(6-3=3\) balls to share freely: \(\binom{3+3-1}{2}=\binom52=10\). (Equivalently \(\binom{n-1}{k-1}=\binom52\).) A list confirms it: the box contents are \((1,1,4)\) and its 2 rearrangements, \((1,2,3)\) and its 5 rearrangements, and \((2,2,2)\), a total of \(3+6+1=10\).</div></details>
<p><b>Problem 5</b> <i>(justification)</i>. Explain why the number of solutions of \(x_1+\dots+x_k=n\) in <i>positive</i> integers is \(\binom{n-1}{k-1}\), using a row of stars. Check it for \(n=5\), \(k=3\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Write the \(n\) stars in a row. How many gaps lie <i>between</i> two stars?</li><li>A bar cannot go before the first star or after the last, and two bars cannot share a gap. Why?</li><li>You must choose \(k-1\) of the \(n-1\) gaps.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">In a row of \(n\) stars there are \(n-1\) gaps between neighbouring stars. If every box is non-empty, the first box starts at the first star, the last box ends at the last star, and no two bars are next to each other, so each bar sits in its own gap. A solution therefore corresponds exactly to a choice of \(k-1\) gaps out of \(n-1\), giving \(\binom{n-1}{k-1}\). For \(n=5\), \(k=3\): \(\binom42=6\), and the six solutions are \((1,1,3),(1,3,1),(3,1,1),(1,2,2),(2,1,2),(2,2,1)\).</div></details>`,
quiz: [
[r`How many ways are there to put 12 identical balls into 5 distinct boxes (empty boxes allowed)?`,["792","1820","4368","244140625"],1,r`\(n=12\), \(k=5\): \(\binom{12+5-1}{5-1}=\binom{16}{4}=1820\).`],
[r`How many solutions does \(x_1+x_2+x_3=12\) have in positive integers?`,["66","91","55","220"],2,r`Give each variable 1 first, leaving 9 to share among 3: \(\binom{11}{2}=55\).`],
[r`You choose 8 muffins from 3 kinds and take at least one of each kind. How many different boxes are possible?`,["21","45","28","36"],0,r`Take one of each kind, leaving 5 muffins to share among 3 kinds: \(\binom{5+3-1}{2}=\binom{7}{2}=21\).`]]},

inclusion: { html: r`
<p><b>In this lesson</b> you will learn to count the elements of a union of overlapping sets without counting anything twice, and to count the objects that have <i>none</i> of several unwanted properties.</p>
<h3>1. Counting a union without counting twice</h3>
<p>How many whole numbers from 1 to 30 are multiples of 2 <i>or</i> of 3? There are 15 multiples of 2 and 10 multiples of 3. But adding them counts the numbers that are multiples of both (6, 12, 18, 24, 30) twice. Those are the multiples of 6, and there are 5 of them. Counting each number once gives \(15+10-5=20\).</p>
<p>Some notation. For a finite set \(A\), write \(|A|\) for the number of elements in it. The <b>union</b> \(A\cup B\) is the set of elements in \(A\) or \(B\) (or both). The <b>intersection</b> \(A\cap B\) is the set of elements in both.</p>
<p>The <b>inclusion–exclusion principle</b> for two sets says \[|A\cup B|=|A|+|B|-|A\cap B|.\] Add the sizes, then subtract what was counted twice.</p>
<h3>2. Three sets</h3>
<p>For three sets the overlaps need a second correction. Add the three sizes. Subtract the three pairwise overlaps. Then add back the triple overlap: \[|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|.\]</p>
<p>Check an element that lies in all three sets. It is counted \(3-3+1=1\) time, which is exactly right.</p>
<h3>3. The general rule</h3>
<p>For sets \(A_1,\dots,A_n\): add all single sets, subtract all pairs, add all triples, subtract all quadruples, and continue with alternating signs. In symbols \[\left|\bigcup_{i=1}^{n} A_i\right|=\sum_{k=1}^{n}(-1)^{k+1}\sum_{i_1<\dots<i_k}\left|A_{i_1}\cap\dots\cap A_{i_k}\right|.\]</p>
<h3>4. Why the rule works</h3>
<p>Take an element that lies in exactly \(m\ge1\) of the sets. It appears in \(\binom m1\) of the single sets, \(\binom m2\) of the pairwise intersections, \(\binom m3\) of the triple intersections, and so on. The rule counts it \[\binom m1-\binom m2+\binom m3-\cdots\ \ (\text{up to } \binom mm)\] times. The binomial theorem with \(x=1,\ y=-1\) gives \(0=(1-1)^m=1-\binom m1+\binom m2-\cdots\), so the alternating sum above equals exactly 1. Every element of the union is therefore counted once, and elements outside every set are never counted.</p>
<h3>5. Counting "none of the properties"</h3>
<p>Often the question is the opposite: how many objects have <i>none</i> of several unwanted properties? Count everything, then remove the union of the bad sets: \[\text{none}=\text{total}-\left|A_1\cup\dots\cup A_n\right|.\]</p>
<p>The intersections are usually easy, because forcing several properties at once gives a simple count that depends only on <i>how many</i> properties are forced.</p>
<h3>6. A method</h3>
<p><b>(1)</b> Decide what "bad" means and name the bad sets \(A_1,\dots,A_n\). <b>(2)</b> Find the total and the size of every intersection. <b>(3)</b> Apply the alternating sum. <b>(4)</b> Subtract from the total if you want the objects with no bad property. <b>(5)</b> Check the answer on a case small enough to list.</p>
<h3>7. Limits</h3>
<p>The sets must be finite. With \(n\) sets the sum has \(2^n-1\) terms, so the method is practical when the intersections follow a pattern. Do not multiply set sizes to get an intersection unless the properties really are independent; count the intersection directly.</p>
<h3>Illustration 1: multiples of 2, 3 or 5</h3>
<p>How many of 1 to 100 are multiples of 2, 3 or 5? Singles: \(50+33+20=103\). Pairs (multiples of 6, 10, 15): \(16+10+6=32\). Triple (multiples of 30): 3. So \(103-32+3=74\). The other \(100-74=26\) numbers have no factor 2, 3 or 5.</p>
<h3>Illustration 2: a survey</h3>
<p>Of 40 students, 25 take maths, 20 physics and 15 chemistry. Ten take maths and physics, 8 maths and chemistry, 6 physics and chemistry, and 3 take all three. At least one subject: \(25+20+15-10-8-6+3=39\), so exactly 1 student takes none.</p>
<h3>Illustration 3: Euler's totient</h3>
<p>How many of 1 to 60 share no factor with 60, that is, are not multiples of 2, 3 or 5? \(60-(30+20+12)+(10+6+4)-2=16\). This agrees with the product formula \(60\left(1-\tfrac12\right)\left(1-\tfrac13\right)\left(1-\tfrac15\right)=16\).</p>
<h3>Illustration 4: onto functions</h3>
<p>A function from a set \(X\) to a set \(Y\) is <b>onto</b> if every element of \(Y\) is used. Give 5 different tasks to 3 workers so that every worker gets at least one task. All assignments: \(3^5=243\). Assignments leaving a particular worker idle: \(2^5=32\), and there are 3 workers, so subtract \(3\cdot32=96\). Leaving two particular workers idle: \(1^5=1\), and there are 3 pairs, so add back 3. Total \(243-96+3=150\).</p>
<p>The same method gives 36 onto functions from a 4-set to a 3-set, and \(2^4-2=14\) from a 4-set to a 2-set.</p>
<h3>Illustration 5: derangements (the hat-check problem)</h3>
<p>\(n\) people leave their hats and each takes one at random. A <b>derangement</b> is an outcome where nobody gets their own hat. Let \(A_i\) be "person \(i\) gets their own hat". Fixing \(k\) people leaves \((n-k)!\) arrangements of the rest, and there are \(\binom nk\) ways to choose them, so \[D_n=n!-\binom n1(n-1)!+\binom n2(n-2)!-\dots+(-1)^n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}.\]</p>
<p>For \(n=4\): \(24-24+12-4+1=9\). The values for \(n=1,\dots,6\) are 0, 1, 2, 9, 44, 265.</p>
<p>The chance that nobody gets their own hat is \(D_n/n!\): 0.375 for \(n=4\), 0.3667 for \(n=5\), 0.3681 for \(n=6\). It settles near \(1/e\approx0.3679\), almost regardless of how many people there are.</p>
<h3>Illustration 6: an upper limit on stars and bars</h3>
<p>Solutions of \(x+y+z=10\) in non-negative integers with each variable at most 5. Let the bad set \(A_x\) be \(x\ge6\). Then \(x'+y+z=4\) has \(\binom62=15\) solutions, and the same for \(y\) and \(z\). Two variables both \(\ge6\) is impossible. The total is \(\binom{12}{2}=66\), so the answer is \(66-3\cdot15=21\).</p>
<h3>Illustration 7: multiples of 3, 5 or 7</h3>
<p>Up to 200: singles \(66+40+28=134\); pairs (multiples of 15, 21, 35) \(13+9+5=27\); triple (multiples of 105) 1. Total \(134-27+1=108\).</p>
<h3>Connections</h3>
<p>The proof of the rule uses the binomial theorem. The bounded version of stars and bars is a direct application. In the Generating functions lesson, the same restriction appears as a cap on the exponent of a factor.</p>
<h3>Common mistakes</h3>
<p>Stopping after subtracting the pairs and forgetting to add the triple back. Getting the sign pattern wrong (it is plus, minus, plus, minus, ...). Multiplying set sizes to get an intersection when the properties are not independent. Using the union when the complement (total minus none) is simpler, or the other way round.</p>
<h3>Practice</h3>
<p>Try each problem on your own first. Open the hints one at a time: they move from a nudge to the full setup. The solution explains why the method works.</p>
<p><b>Problem 1</b> <i>(routine)</i>. How many integers from 1 to 120 are divisible by 4, by 5 or by 6?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Name the three sets \(A_4,A_5,A_6\) of multiples. How many elements does each have?</li><li>An integer that is a multiple of both 4 and 6 is a multiple of \(\operatorname{lcm}(4,6)=12\). Find the other overlaps the same way.</li><li>All three: multiples of \(\operatorname{lcm}(4,5,6)=60\). Then add singles, subtract pairs, add the triple.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Singles: \(30+24+20=74\) (multiples of 4, 5, 6). Pairs: multiples of 20, 12 and 30 give \(6+10+4=20\). Triple: multiples of 60 give 2. Total \(74-20+2=56\).</div></details>
<p><b>Problem 2</b> <i>(formulation)</i>. How many strings of length 6 over the letters a, b, c use <i>all three</i> letters at least once?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Let the bad property be “letter x is missing”. What are the bad sets?</li><li>All strings: \(3^6\). Strings missing a given letter: \(2^6\). Missing two given letters: \(1^6\).</li><li>Remove strings missing at least one letter by inclusion–exclusion.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">There are \(3^6=729\) strings. Let \(M_a,M_b,M_c\) be the strings missing a, b or c. Each has \(2^6=64\) strings, each pair of them \(1^6=1\) string, and all three together \(0\). So \(|M_a\cup M_b\cup M_c|=3\cdot64-3\cdot1+0=189\) and the answer is \(729-189=540\). (This is the number of onto functions from 6 positions to 3 letters.)</div></details>
<p><b>Problem 3</b> <i>(error diagnosis)</i>. Club A has 30 members and club B has 25. Eight students belong to both. A student says “55 students are in at least one club”. What is the error, and what is the right count?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Which students did \(30+25\) count twice?</li><li>Use \(|A\cup B|=|A|+|B|-|A\cap B|\).</li><li>Subtract the students counted twice.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The sum \(30+25\) counts each of the 8 students in both clubs twice. Correct count: \(30+25-8=47\). Check: \(22\) students only in A, \(17\) only in B and \(8\) in both give \(22+17+8=47\).</div></details>
<p><b>Problem 4</b> <i>(transfer)</i>. How many solutions has \(x+y+z=12\) in non-negative integers if no variable exceeds 6?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>First count all non-negative solutions with stars and bars.</li><li>A bad solution has some variable \(\ge7\). Count those with \(x\ge7\) by writing \(x=7+x'\).</li><li>Can two variables both be \(\ge7\) when the total is 12?</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">All solutions: \(\binom{14}{2}=91\). With \(x\ge7\): \(x'+y+z=5\) has \(\binom72=21\) solutions, and the same for \(y\) and \(z\), so 63 bad solutions. Two variables \(\ge7\) would need a total of at least 14, so there is no overlap. The answer is \(91-63=28\).</div></details>
<p><b>Problem 5</b> <i>(extension)</i>. Five letters are put at random into five addressed envelopes, one letter per envelope. In how many ways is no letter in its own envelope? In how many ways is <i>exactly one</i> letter in its own envelope?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>The first part is the derangement number \(D_5\). Use \(D_n=n!\sum_{k=0}^n(-1)^k/k!\) or the table in this lesson.</li><li>For exactly one correct letter, first choose which letter is correct.</li><li>The other four letters must all be wrong: \(D_4\) ways.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">No letter correct: \(D_5=44\). Exactly one correct: choose the correct letter in 5 ways, then derange the remaining four in \(D_4=9\) ways, giving \(5\times9=45\). The remaining \(120-44-45=31\) arrangements have two or more letters in their own envelopes.</div></details>`,
quiz: [
[r`How many integers from 1 to 60 are divisible by 4 or by 6?`,["25","20","30","15"],1,r`Multiples of 4: 15. Multiples of 6: 10. Multiples of both are multiples of 12: 5. So \(15+10-5=20\).`],
[r`How many derangements are there of 4 objects (arrangements with no object in its original place)?`,["12","9","15","24"],1,r`\(D_4=24-24+12-4+1=9\).`],
[r`How many functions are there from a 4-element set onto a 2-element set?`,["8","16","14","6"],2,r`There are \(2^4=16\) functions, and 2 of them (the constant ones) miss a target: \(16-2=14\).`]]},

recurrence: { html: r`
<p><b>In this lesson</b> you will learn to turn a counting problem into a recurrence relation by looking at its last step, and to solve the common kinds of recurrence to get a formula.</p>
<h3>1. Counting by building up</h3>
<p>Some counting problems resist a direct formula but become easy once you ask: <i>how does the answer for size \(n\) depend on the answers for smaller sizes?</i></p>
<p>A <b>recurrence relation</b> writes the count \(a_n\) in terms of earlier terms, such as \(a_n=a_{n-1}+a_{n-2}\). It needs a few <b>initial conditions</b>, the first values, to start the process. Without them there are infinitely many sequences that satisfy the same rule.</p>
<h3>2. How to find a recurrence</h3>
<p><b>(1)</b> Define \(a_n\) precisely, in words. <b>(2)</b> Look at the <i>last</i> (or first) decision in a valid object of size \(n\) and split into cases that cover every object and do not overlap. <b>(3)</b> Count each case using smaller sizes. <b>(4)</b> Find the starting values by hand. <b>(5)</b> Compute a few terms and check them against a complete list for a small \(n\) before you trust the relation.</p>
<h3>3. Solving linear recurrences with constant coefficients</h3>
<p>Take a recurrence such as \(a_n=c_1a_{n-1}+c_2a_{n-2}\), where \(c_1,c_2\) are fixed numbers. Try a solution of the form \(a_n=r^n\). Substituting and dividing by \(r^{n-2}\) gives the <b>characteristic equation</b> \[r^2=c_1r+c_2.\]</p>
<p>If it has two different roots \(r_1,r_2\), then \(a_n=A\,r_1^{\,n}+B\,r_2^{\,n}\) for any numbers \(A,B\). The two initial values fix \(A\) and \(B\).</p>
<p>If it has a repeated non-zero root \(r\), then \(a_n=(A+Bn)\,r^n\). The zero-root case is degenerate and should be handled directly: a repeated zero root means \(c_1=c_2=0\), so the recurrence gives \(a_n=0\) for \(n\ge2\), while \(a_0\) and \(a_1\) are the initial values. Do not apply the repeated-root formula by dividing through by a power of zero.</p>
<h3>4. Why the method works</h3>
<p>Each root gives a solution, because \(r^n\) satisfies the recurrence exactly when \(r\) satisfies the characteristic equation. The recurrence is linear, so a sum of solutions, and a multiple of a solution, is again a solution. That is why \(A\,r_1^n+B\,r_2^n\) works for every \(A,B\); two initial values then give two equations that determine them.</p>
<p>For a double root, \(c_1=2r\) and \(c_2=-r^2\). Then \(n\,r^n\) is also a solution: \(c_1(n-1)r^{n-1}+c_2(n-2)r^{n-2}=r^n\bigl(2(n-1)-(n-2)\bigr)=n\,r^n\). This supplies the second solution that the single root cannot.</p>
<h3>5. Limits</h3>
<p>This method covers recurrences that are linear with constant coefficients. Recurrences such as the Catalan one below, where a term depends on a product of earlier terms, need other tools (for example generating functions). A recurrence with an added constant, like \(h_n=2h_{n-1}+1\), is solved by shifting: add the constant to both sides so that the new sequence just doubles.</p>
<h3>Illustration 1: tiling a strip</h3>
<p>In how many ways can a \(1\times n\) strip be covered with squares (length 1) and dominoes (length 2)? Look at the last piece.</p>
<p>If it is a square, the other \(n-1\) cells can be tiled in \(a_{n-1}\) ways. If it is a domino, the other \(n-2\) cells can be tiled in \(a_{n-2}\) ways. So \(a_n=a_{n-1}+a_{n-2}\), with \(a_1=1\) and \(a_2=2\).</p>
<p>The values are 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, so \(a_{10}=89\). For \(n=4\) the five tilings are \(1{+}1{+}1{+}1,\ 1{+}1{+}2,\ 1{+}2{+}1,\ 2{+}1{+}1,\ 2{+}2\).</p>
<h3>Illustration 2: binary strings with no two 1s in a row</h3>
<p>Let \(b_n\) count the binary strings of length \(n\) with no two consecutive 1s. If the string ends in 0, the first \(n-1\) symbols are any valid string: \(b_{n-1}\) ways. If it ends in 1, the symbol before must be 0, and the first \(n-2\) symbols are any valid string: \(b_{n-2}\) ways.</p>
<p>So \(b_n=b_{n-1}+b_{n-2}\) with \(b_1=2\), \(b_2=3\). The values are 2, 3, 5, 8, 13, 21, 34, 55, so \(b_6=21\) and \(b_8=55\). (For \(n=3\) the five strings are 000, 001, 010, 100, 101.) It is the Fibonacci rule again, with different starting values.</p>
<h3>Illustration 3: the Tower of Hanoi</h3>
<p>To move \(n\) disks from one peg to another, first move the top \(n-1\) disks to the spare peg, then move the largest disk, then move the \(n-1\) disks back on top. So \(h_n=2h_{n-1}+1\), with \(h_1=1\).</p>
<p>Add 1 to both sides: \(h_n+1=2(h_{n-1}+1)\). So \(h_n+1\) doubles each step from \(h_1+1=2\), which gives \(h_n+1=2^n\) and \[h_n=2^n-1.\] The values are 1, 3, 7, 15, 31, 63, so 6 disks need 63 moves.</p>
<h3>Illustration 4: regions made by lines</h3>
<p>\(n\) lines in the plane, no two parallel and no three through one point, cut it into \(R_n\) regions. The \(n\)-th line crosses the \(n-1\) earlier lines at \(n-1\) points, which splits it into \(n\) pieces, and each piece splits one old region in two.</p>
<p>So \(R_n=R_{n-1}+n\) with \(R_0=1\). Unrolling, \(R_n=1+(1+2+\dots+n)=1+\dfrac{n(n+1)}2\). The values are 1, 2, 4, 7, 11, 16, 22, so 5 lines make 16 regions.</p>
<h3>Illustration 5: two different roots</h3>
<p>Solve \(a_n=5a_{n-1}-6a_{n-2}\) with \(a_0=1\), \(a_1=4\). The characteristic equation \(r^2-5r+6=0\) has roots 2 and 3, so \(a_n=A2^n+B3^n\).</p>
<p>From \(A+B=1\) and \(2A+3B=4\) we get \(B=2\), \(A=-1\), so \[a_n=2\cdot3^n-2^n.\] Check: the recurrence gives \(a_2=5\cdot4-6\cdot1=14\) and the formula gives \(18-4=14\). The next term is \(a_3=46\) both ways.</p>
<h3>Illustration 6: a repeated root</h3>
<p>Solve \(a_n=4a_{n-1}-4a_{n-2}\) with \(a_0=1\), \(a_1=4\). The equation \(r^2-4r+4=0\) has the double root 2, so \(a_n=(A+Bn)2^n\). Then \(A=1\) and \(2(A+B)=4\), so \(B=1\) and \(a_n=(n+1)2^n\).</p>
<p>Check: \(a_2=4\cdot4-4\cdot1=12=3\cdot4\), and \(a_3=32=4\cdot8\).</p>
<h3>Illustration 7: the Catalan numbers</h3>
<p>Let \(C_n\) be the number of correctly matched strings of \(n\) pairs of brackets. Split a valid string at the bracket that closes the first one: \(\big(\ \text{inside}\ \big)\ \text{rest}\), where the inside has \(i\) pairs and the rest has \(n-1-i\). So \[C_n=\sum_{i=0}^{n-1}C_iC_{n-1-i},\qquad C_0=1.\]</p>
<p>The values are 1, 1, 2, 5, 14, 42, 132, ... For example \(C_3=5\): \(((\,)),\ (()()),\ (())(),\ ()(()),\ ()()()\). There is a closed form, \(C_n=\dfrac1{n+1}\dbinom{2n}{n}\), and the same numbers count many other structures (triangulations of a polygon, paths that stay above a diagonal).</p>
<h3>Connections</h3>
<p>The tiling and string recurrences are the Fibonacci rule. Their closed form comes from the characteristic equation \(r^2=r+1\), and the Generating functions lesson solves the same recurrence in a second way. The shift used for the Tower of Hanoi reappears there as a partial-fractions step.</p>
<h3>Common mistakes</h3>
<p>Writing a recurrence without its initial values. Case splits that overlap or miss a case. Forgetting to check small values by listing. Using \((A+Bn)r^n\) for distinct roots, or \(Ar_1^n+Br_2^n\) for a repeated one. Solving for \(A\) and \(B\) from the wrong pair of initial values (use \(a_0,a_1\) if \(n\) starts at 0).</p>
<h3>Practice</h3>
<p>Try each problem on your own first. Open the hints one at a time: they move from a nudge to the full setup. The solution explains why the method works.</p>
<p><b>Problem 1</b> <i>(formulation)</i>. A \(2\times n\) board is covered with \(2\times1\) dominoes (each domino may lie flat or upright). Let \(f_n\) be the number of coverings. Find a recurrence and compute \(f_8\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Look at the left-most column of the board. What can cover its top cell?</li><li>If a vertical domino covers the left column, what remains? If two horizontal dominoes cover it, what remains?</li><li>The first case leaves a \(2\times(n-1)\) board, the second a \(2\times(n-2)\) board.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">A vertical domino fills the first column and leaves a \(2\times(n-1)\) board: \(f_{n-1}\) ways. Otherwise the top-left cell is covered by a horizontal domino, which forces another horizontal domino below it. That fills two columns and leaves a \(2\times(n-2)\) board: \(f_{n-2}\) ways. So \(f_n=f_{n-1}+f_{n-2}\), with \(f_1=1\), \(f_2=2\). The values are 1, 2, 3, 5, 8, 13, 21, 34, so \(f_8=34\).</div></details>
<p><b>Problem 2</b> <i>(routine)</i>. Solve \(a_n=7a_{n-1}-12a_{n-2}\) with \(a_0=2\) and \(a_1=5\), and compute \(a_3\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Write the characteristic equation \(r^2=7r-12\).</li><li>Factor it to find two different roots, then write \(a_n=Ar_1^n+Br_2^n\).</li><li>Use \(a_0=2\) and \(a_1=5\) to find \(A\) and \(B\).</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">\(r^2-7r+12=(r-3)(r-4)\), so the roots are 3 and 4 and \(a_n=A3^n+B4^n\). From \(A+B=2\) and \(3A+4B=5\) we get \(B=-1\) and \(A=3\), so \(a_n=3^{n+1}-4^n\). <b>Check:</b> the recurrence gives \(a_2=7\cdot5-12\cdot2=11\) and \(a_3=7\cdot11-12\cdot5=17\); the formula gives \(27-16=11\) and \(81-64=17\).</div></details>
<p><b>Problem 3</b> <i>(error diagnosis)</i>. A student argues: “A binary string of length \(n\) with no two consecutive 1s is a valid string of length \(n-1\) followed by 0 or 1, so \(c_n=2c_{n-1}\).” Test this claim with \(n=3\) and say what is wrong.</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>List the valid strings for \(n=2\) and then for \(n=3\).</li><li>There are 3 valid strings of length 2. What does the claim predict for length 3?</li><li>Which strings does the claim wrongly include?</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The valid strings of length 2 are 00, 01, 10, so \(c_2=3\) and the claim predicts \(c_3=6\). The valid strings of length 3 are 000, 001, 010, 100, 101, so \(c_3=5\). The mistake: appending a 1 to a string that already ends in 1 (for example 01 becomes 011) creates the pair 11, which is not allowed. The correct split is on the last symbol: a string ending in 0 follows any valid string of length \(n-1\), and a string ending in 1 must be preceded by 0, giving \(c_n=c_{n-1}+c_{n-2}\).</div></details>
<p><b>Problem 4</b> <i>(transfer)</i>. Let \(t_n\) count the binary strings of length \(n\) that contain no three consecutive 0s. Find a recurrence and compute \(t_5\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Split by how the string ends: with a 1, with 10, or with 100.</li><li>What may come before each of these endings?</li><li>The first \(n-1\), \(n-2\) or \(n-3\) symbols are free to be any valid string.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Every valid string ends in exactly one of: 1, 10 or 100 (it cannot end in 000). After removing that ending, what is left is any valid string of length \(n-1\), \(n-2\) or \(n-3\). So \(t_n=t_{n-1}+t_{n-2}+t_{n-3}\). The starting values are \(t_1=2\), \(t_2=4\), \(t_3=7\) (all 8 strings except 000), so \(t_4=7+4+2=13\) and \(t_5=13+7+4=24\).</div></details>
<p><b>Problem 5</b> <i>(repeated root)</i>. Solve \(a_n=6a_{n-1}-9a_{n-2}\) with \(a_0=1\) and \(a_1=9\), and compute \(a_3\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>The characteristic equation is \(r^2-6r+9=0\). Count its roots.</li><li>For a repeated root \(r\) use \(a_n=(A+Bn)r^n\).</li><li>Use \(a_0=1\) to find \(A\), then \(a_1=9\) to find \(B\).</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">\((r-3)^2=0\), so \(r=3\) is a double root and \(a_n=(A+Bn)3^n\). \(a_0=1\) gives \(A=1\), and \(a_1=9\) gives \(3(1+B)=9\), so \(B=2\). Therefore \(a_n=(1+2n)3^n\). <b>Check:</b> the recurrence gives \(a_2=6\cdot9-9\cdot1=45\) and \(a_3=6\cdot45-9\cdot9=189\), matching \(5\cdot9=45\) and \(7\cdot27=189\).</div></details>`,
quiz: [
[r`How many binary strings of length 6 have no two consecutive 1s?`,["13","21","34","32"],1,r`With \(b_n=b_{n-1}+b_{n-2}\), \(b_1=2\), \(b_2=3\): 2, 3, 5, 8, 13, 21, so \(b_6=21\).`],
[r`A sequence has \(a_0=2\), \(a_1=3\) and \(a_n=3a_{n-1}-2a_{n-2}\). What is \(a_5\)?`,["17","35","33","65"],2,r`The roots of \(r^2-3r+2=0\) are 1 and 2, so \(a_n=A+B2^n\). From \(A+B=2\) and \(A+2B=3\): \(A=B=1\), so \(a_n=1+2^n\) and \(a_5=33\). (Listing: 2, 3, 5, 9, 17, 33.)`],
[r`What is the minimum number of moves to solve the Tower of Hanoi with 6 disks?`,["36","32","63","64"],2,r`\(h_n=2^n-1\), so \(h_6=64-1=63\).`]]},

pigeonhole: { html: r`
<p><b>In this lesson</b> you will learn to prove that some repetition, coincidence or crowded group <i>must</i> exist, by choosing suitable objects and boxes.</p>
<h3>1. The idea</h3>
<p>If you put 5 letters into 4 pigeonholes, some pigeonhole gets at least 2 letters. If it did not, every hole would hold at most 1 letter and the total would be at most 4, not 5.</p>
<p>This obvious fact is the <b>pigeonhole principle</b>, and it is a surprisingly strong tool for proving that something must happen.</p>
<p><b>Pigeonhole principle.</b> If \(n+1\) or more objects are placed into \(n\) boxes, some box contains at least 2 objects.</p>
<h3>2. The general form</h3>
<p>Suppose \(N\) objects go into \(k\) boxes. If every box had fewer than \(N/k\) objects, the total would be less than \(N\). So some box contains at least \(\lceil N/k\rceil\) objects. Here \(\lceil x\rceil\) means \(x\) rounded <i>up</i> to the next whole number; for example \(\lceil 100/12\rceil=\lceil 8.33\rceil=9\).</p>
<p>Turned around: to be <i>sure</i> that some box holds at least \(r\) objects you need \(k(r-1)+1\) objects. With only \(k(r-1)\) objects you can spread them so every box holds exactly \(r-1\).</p>
<h3>3. How to use it</h3>
<p>The principle only says that a crowded box exists. It does not say which one. The real work is choosing the objects and the boxes.</p>
<p>Ask: <i>what do I want two of to coincide?</i> Make the boxes the possible values of that thing (months, remainders, pairs, small regions). Make the objects the items you have. Then check that there are more objects than boxes.</p>
<h3>4. Limits</h3>
<p>The boxes must cover every object and each object must go into one box. The principle proves existence only, so it never tells you <i>which</i> items coincide. And it only works when the boxes really are fewer than the objects: Illustration 3 shows that with 4 numbers the conclusion can fail.</p>
<h3>Illustration 1: birthdays and months</h3>
<p>Among 13 people two share a birth month (13 people, 12 months). Among 100 people at least \(\lceil100/12\rceil=9\) share a birth month. To be sure that 3 share a month you need \(2\cdot12+1=25\) people.</p>
<h3>Illustration 2: drawing in the dark</h3>
<p>A bag holds 8 red, 6 blue and 5 green balls. How many must you draw to be sure of 4 of the same colour? The worst case is 3 of each colour, 9 balls, with no 4 of a kind. The 10th ball must make 4 of one colour, so 10 draws are enough and 9 are not.</p>
<h3>Illustration 3: pairs that add to 9</h3>
<p>Choose any 5 numbers from \(1,2,\dots,8\). Two of them add to 9.</p>
<p>The boxes are the pairs \(\{1,8\},\{2,7\},\{3,6\},\{4,5\}\), four of them. Five numbers must put two into the same pair, and the two numbers of a pair add to 9. With only 4 numbers it can fail: \(1,2,3,4\) contains no such pair.</p>
<h3>Illustration 4: remainders</h3>
<p>Among any \(n+1\) integers, two have a difference divisible by \(n\). The boxes are the remainders \(0,1,\dots,n-1\) on division by \(n\). Two integers in the same box have equal remainders, so their difference is a multiple of \(n\).</p>
<p>For example, among any 11 integers there are two whose difference is a multiple of 10. Ten integers can avoid it (take 0, 1, ..., 9).</p>
<h3>Illustration 5: handshakes</h3>
<p>At a party of \(n\ge2\) people, some people shake hands. Two people must have shaken the same number of hands.</p>
<p>A person shakes between 0 and \(n-1\) hands, which looks like \(n\) boxes for \(n\) people, so the principle does not apply yet. But 0 and \(n-1\) cannot both occur: someone who shook everyone's hand means nobody shook zero. So only \(n-1\) values are possible for \(n\) people, and two people share one.</p>
<h3>Illustration 6: points in a square</h3>
<p>Put any 5 points in a square of side 1. Two of them are within distance \(\tfrac{\sqrt2}{2}\approx0.707\) of each other.</p>
<p>Cut the square into four squares of side \(\tfrac12\). Five points in four small squares put two in the same one. The farthest apart two points of a small square can be is its diagonal, \(\sqrt{\tfrac14+\tfrac14}=\tfrac{\sqrt2}2\).</p>
<h3>Illustration 7: monotone subsequences (Erdős–Szekeres)</h3>
<p>Any list of \(n^2+1\) different numbers contains an increasing subsequence of length \(n+1\) or a decreasing one of length \(n+1\). For \(n=2\): among any 5 different numbers there are 3 in increasing or decreasing order. Four numbers can avoid it, for example \(2,1,4,3\).</p>
<p>The proof gives each term a label \((i,d)\): the length of the longest increasing subsequence ending there, and of the longest decreasing one. If no monotone subsequence were longer than \(n\), every label would have \(i,d\le n\), giving only \(n^2\) possible labels for \(n^2+1\) terms. So two terms share a label.</p>
<p>But for two terms in order, either the later one is larger (then its \(i\) is bigger) or smaller (then its \(d\) is bigger), so their labels differ. That is a contradiction.</p>
<h3>Connections</h3>
<p>Illustration 4 is the idea behind arithmetic with remainders. The general form is a counting argument in disguise: it says that an average of \(N/k\) objects per box forces some box to reach at least the average. Several of the arguments above (the pairs adding to 9, the small squares) work by making the boxes small enough that two objects in one box already have the property you want.</p>
<h3>Common mistakes</h3>
<p>Counting boxes wrongly (in Illustration 3 the boxes are the 4 pairs, not the 8 numbers). Using the basic form when the general form is needed: to guarantee 3 in a box you need \(2k+1\) objects, not \(k+1\). Forgetting that the principle proves existence only. Choosing boxes that overlap or do not cover every object.</p>
<h3>Practice</h3>
<p>Try each problem on your own first. Open the hints one at a time: they move from a nudge to the full setup. The solution explains why the method works.</p>
<p><b>Problem 1</b> <i>(routine)</i>. In a class of 40 students, what is the largest number you can be sure share the same birth month?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Treat the 12 months as boxes and the 40 students as objects.</li><li>Use \(\lceil N/k\rceil\) with \(N=40\) and \(k=12\).</li><li>Check that 12 boxes of at most 3 students cannot hold 40 students.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">If every month had at most 3 students, the class would have at most \(12\cdot3=36\) students, but there are 40. So some month has at least \(\lceil40/12\rceil=4\) students. The guarantee cannot be raised to 5 from this argument alone, since 40 students can be spread as 4 in each of 4 months and 3 in each of the other 8.</div></details>
<p><b>Problem 2</b> <i>(formulation)</i>. Show that among any 6 integers there are two whose difference is divisible by 5.</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>What do two integers with a difference divisible by 5 have in common?</li><li>They leave the same remainder when divided by 5. How many possible remainders are there?</li><li>Make the remainders the boxes.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The boxes are the 5 possible remainders \(0,1,2,3,4\) on division by 5. Six integers go into five boxes, so two of them have the same remainder. If \(a=5p+r\) and \(b=5q+r\), then \(a-b=5(p-q)\) is divisible by 5. Five integers are not enough: \(0,1,2,3,4\) have all different remainders.</div></details>
<p><b>Problem 3</b> <i>(constructing the boxes)</i>. Choose any 7 numbers from \(1,2,\dots,12\). Show that two of them add to 13.</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Which pairs of numbers add to 13?</li><li>List them: \(\{1,12\},\{2,11\},\dots\). How many pairs are there?</li><li>Let each pair be a box.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The numbers \(1,\dots,12\) split into the six pairs \(\{1,12\},\{2,11\},\{3,10\},\{4,9\},\{5,8\},\{6,7\}\), each adding to 13, and every number lies in exactly one pair. Seven chosen numbers go into six pairs, so two lie in the same pair, and those two add to 13. Six numbers are not enough: \(1,\dots,6\) contains no pair that adds to 13.</div></details>
<p><b>Problem 4</b> <i>(error diagnosis)</i>. A drawer contains at least 7 socks in 3 colours. A student says: “Four socks are more than three colours, so four socks guarantee three of the same colour.” What is wrong? What is the minimum number of socks that guarantees three of one colour?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>What does \(N>k\) guarantee in the basic form of the principle?</li><li>To guarantee \(r\) objects in one box you need \(k(r-1)+1\) objects.</li><li>Describe the worst case with 6 socks.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Four objects in three boxes guarantee only that some colour appears <i>twice</i>, not three times. To be sure of 3 of one colour you need \(3\cdot2+1=7\) socks, because 6 socks can be spread as 2 of each colour with no colour appearing 3 times, and a 7th must make one colour reach 3.</div></details>
<p><b>Problem 5</b> <i>(transfer)</i>. Five points are placed anywhere inside or on an equilateral triangle of side 1. Show that two of them are at distance at most \(\tfrac12\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Cut the triangle into smaller triangles by joining the midpoints of its sides.</li><li>How many small triangles do you get, and what is their side length?</li><li>Two points in the same small triangle are at most one side length apart.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Joining the midpoints of the sides cuts the triangle into 4 equilateral triangles of side \(\tfrac12\). Five points in four small triangles put two in the same one (a point on a shared edge can be assigned to either). The largest distance between two points of an equilateral triangle is its side, so those two points are at distance at most \(\tfrac12\).</div></details>`,
quiz: [
[r`What is the smallest number of students that guarantees that at least 3 of them were born in the same month?`,["24","25","36","13"],1,r`Spread 2 students per month: \(2\times12=24\) students with no month holding 3. The 25th student forces 3 in some month, so 25.`],
[r`What is the smallest \(n\) such that among any \(n\) integers there are two whose difference is divisible by 10?`,["10","20","11","9"],2,r`The boxes are the 10 remainders on division by 10, so 11 integers force two in the same box. Ten integers can avoid it (0 to 9).`],
[r`A bag holds 8 red, 6 blue and 5 green balls. What is the least number of balls to draw to be sure of 4 of the same colour?`,["12","9","13","10"],3,r`The worst case is 3 balls of each colour (9 balls) with no 4 of a kind. The 10th ball must complete 4 of one colour.`]]},

generating: { html: r`
<p><b>In this lesson</b> you will learn to encode a counting problem as a polynomial or series, so that multiplying factors does the counting for you, and to read the answer off as a coefficient.</p>
<h3>1. A sequence in a single expression</h3>
<p>A <b>generating function</b> stores a sequence \(a_0,a_1,a_2,\dots\) as the coefficients of a power series \[A(x)=a_0+a_1x+a_2x^2+\cdots.\] Here we use it as a <i>formal power series</i>: the variable \(x\) is a placeholder and the power \(x^n\) marks "size \(n\)". Coefficient extraction is algebraic, so analytic convergence is not required. If a generating function is later evaluated at a numerical value of \(x\), convergence must be considered separately.</p>
<p>To pick out one term, write \([x^n]A(x)\) for the coefficient of \(x^n\). For example \([x^2](1+x)^3=3\).</p>
<h3>2. Why multiplication counts</h3>
<p>Suppose \(A(x)\) counts the ways to make a choice of each size from one group, and \(B(x)\) does the same for another independent group. The coefficient of \(x^n\) in \(A(x)B(x)\) is \(\sum_k a_kb_{n-k}\): choose a size \(k\) from the first group and size \(n-k\) from the second, and add up over all \(k\).</p>
<p>Adding the sizes is exactly what multiplying powers of \(x\) does: \(x^k\cdot x^{n-k}=x^n\). So <b>multiplying series combines independent choices</b>.</p>
<h3>3. The building blocks</h3>
<p>One factor per independent source of choices, where the exponent counts the size.</p>
<p>Take an item or not: \(1+x\). Take at most \(m\) of an item: \(1+x+\dots+x^m\). Take any number of an item (unlimited supply): \(1+x+x^2+\cdots=\dfrac1{1-x}\). An item worth \(s\) each: replace \(x\) by \(x^s\), for example \(\dfrac1{1-x^s}\).</p>
<p>Two expansions you will use constantly: \((1+x)^n=\sum_k\binom nk x^k\), which is the binomial theorem, and \[\frac1{(1-x)^k}=\sum_{n\ge0}\binom{n+k-1}{k-1}x^n,\] which is stars and bars in disguise.</p>
<h3>4. A method</h3>
<p><b>(1)</b> Decide what \(n\) measures (the total, the sum, the length). <b>(2)</b> For each independent source of choices, write its factor. <b>(3)</b> Multiply the factors. <b>(4)</b> Read off \([x^n]\), by expanding, by a known series, or with a computer algebra system. <b>(5)</b> Check a small case by listing.</p>
<h3>5. Solving recurrences</h3>
<p>To solve a recurrence, multiply it by \(x^n\) and add over all \(n\), then express the sums through \(A(x)\). This gives an equation in \(A(x)\) that you solve like ordinary algebra. Then expand the result back into a series, often by splitting into partial fractions.</p>
<h3>6. Limits</h3>
<p>The method works when the choices are independent and the total is the sum of the sizes. Expanding by hand becomes long for large \(n\), so a computer algebra system or a table of known series is usually used. A factor must reflect the real supply: use \(1+x+\dots+x^m\) when only \(m\) are available, and \(\tfrac1{1-x}\) only when the supply is unlimited.</p>
<h3>Illustration 1: two dice</h3>
<p>One die is \(x+x^2+\dots+x^6\). Two dice are \((x+\dots+x^6)^2\), whose coefficients for totals \(2,3,\dots,12\) are 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1. For example there are 6 ways to total 7. This is the same table you would draw, produced by multiplication.</p>
<h3>Illustration 2: three dice</h3>
<p>The coefficients of \((x+\dots+x^6)^3\) for totals \(3,\dots,18\) are 1, 3, 6, 10, 15, 21, 25, 27, 27, 25, 21, 15, 10, 6, 3, 1. So a total of 9 can be made in 25 ways, and a total of 10 in 27 ways.</p>
<h3>Illustration 3: making change</h3>
<p>The number of ways to pay a total of \(n\) using coins of value 1, 2 and 5 (any numbers of each, order ignored) is \([x^n]\dfrac1{(1-x)(1-x^2)(1-x^5)}\). For \(n=10\) this is 10.</p>
<p>Using coins of 1, 3 and 4, the number of ways to make 12 is 11. The classic version, 100 cents from pennies, nickels, dimes and quarters, is \([x^{100}]\dfrac1{(1-x)(1-x^5)(1-x^{10})(1-x^{25})}=242\); adding the half-dollar coin raises it to 292.</p>
<h3>Illustration 4: stars and bars again</h3>
<p>Non-negative solutions of \(x_1+x_2+x_3=6\): each variable contributes \(1+x+x^2+\cdots=\tfrac1{1-x}\), so the answer is \([x^6]\dfrac1{(1-x)^3}=\dbinom{6+3-1}{2}=\dbinom82=28\).</p>
<h3>Illustration 5: partitions</h3>
<p>A <b>partition</b> of \(n\) writes it as a sum of positive integers, order ignored. The part \(k\) may be used any number of times, so the generating function is \(\prod_{k\ge1}\dfrac1{1-x^k}\).</p>
<p>The partitions of 6 are 6; 5+1; 4+2; 4+1+1; 3+3; 3+2+1; 3+1+1+1; 2+2+2; 2+2+1+1; 2+1+1+1+1; 1+1+1+1+1+1, which makes 11.</p>
<p>If each part may be used at most once, the factor is \(1+x^k\), and there are 4 partitions of 6 into <i>distinct</i> parts (6; 5+1; 4+2; 3+2+1). There are also exactly 4 partitions of 6 into <i>odd</i> parts (5+1; 3+3; 3+1+1+1; 1+1+1+1+1+1). This equality holds for every \(n\) (a theorem of Euler), because \(\prod(1+x^k)=\prod\dfrac1{1-x^{2k-1}}\).</p>
<h3>Illustration 6: solving a recurrence</h3>
<p>Solve \(h_n=2h_{n-1}+1\) with \(h_0=0\). Multiply by \(x^n\) and add over \(n\ge1\): \(H(x)=2xH(x)+\dfrac{x}{1-x}\).</p>
<p>Solving, \(H(x)=\dfrac{x}{(1-x)(1-2x)}=\dfrac1{1-2x}-\dfrac1{1-x}\), so \(h_n=2^n-1\). This is the Tower of Hanoi count from the Recurrence relations lesson.</p>
<h3>Illustration 7: Fibonacci</h3>
<p>For \(F_n=F_{n-1}+F_{n-2}\) with \(F_0=0\), \(F_1=1\), the generating function satisfies \(F(x)(1-x-x^2)=x\), so \[F(x)=\frac{x}{1-x-x^2}=x+x^2+2x^3+3x^4+5x^5+8x^6+13x^7+\cdots.\] Partial fractions on the two roots of \(1-x-x^2\) give Binet's closed form for \(F_n\).</p>
<h3>Illustration 8: identities for free</h3>
<p>Compare the coefficient of \(x^r\) on both sides of \((1+x)^m(1+x)^n=(1+x)^{m+n}\). The left side gives \(\sum_k\binom mk\binom n{r-k}\) and the right gives \(\binom{m+n}{r}\).</p>
<p>So \(\sum_k\binom mk\binom n{r-k}=\binom{m+n}r\), known as Vandermonde's identity. With \(m=n=r=3\): \(1+9+9+1=20=\binom63\).</p>
<h3>Connections</h3>
<p>The factor \(\tfrac1{(1-x)^k}\) is the Stars and bars count. The Recurrence relations lesson solves the same recurrences with characteristic equations; here the algebra moves into the series instead. Vandermonde's identity is a statement about the Binomial lesson's coefficients proved in one line.</p>
<h3>Common mistakes</h3>
<p>Forgetting to replace \(x\) by \(x^s\) for an item worth \(s\) (a 5-unit coin contributes \(1+x^5+x^{10}+\cdots\), not \(1+x+x^2+\cdots\)). Using \(\tfrac1{1-x}\) when the supply is limited. Reading the wrong coefficient (the constant term is \(x^0\), so the \(n\)-th term of a list starting at \(a_0\) is the coefficient of \(x^n\)). Treating the series as a number to evaluate.</p>
<h3>Practice</h3>
<p>Try each problem on your own first. Open the hints one at a time: they move from a nudge to the full setup. The solution explains why the method works.</p>
<p><b>Problem 1</b> <i>(routine)</i>. In how many ways can three dice total 12?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>The generating function for one die is \(x+x^2+\dots+x^6\). What is it for three dice?</li><li>You want the coefficient of \(x^{12}\) in \((x+x^2+\dots+x^6)^3\).</li><li>The coefficients for totals 3 to 18 are 1, 3, 6, 10, 15, 21, 25, 27, 27, 25, 21, 15, 10, 6, 3, 1. Which one is for total 12?</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The number of ways is \([x^{12}]\,(x+\dots+x^6)^3\). The totals 3, 4, ..., 18 have 1, 3, 6, 10, 15, 21, 25, 27, 27, 25, ... ways, and total 12 is the tenth entry, 25. The list is symmetric (total 12 matches total 9), since replacing each die value \(v\) by \(7-v\) turns total \(s\) into \(21-s\).</div></details>
<p><b>Problem 2</b> <i>(formulation)</i>. A fruit box holds 10 pieces of fruit, with at most 4 apples, at most 5 bananas and any number of cherries. Order does not matter. How many different boxes are possible?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Write one factor for each kind of fruit, where the exponent counts pieces.</li><li>The factors are \((1+x+\dots+x^4)\), \((1+x+\dots+x^5)\) and \(\dfrac1{1-x}\). The answer is the coefficient of \(x^{10}\) in their product.</li><li>Think directly: once the numbers of apples and bananas are chosen, how many cherries are needed?</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The answer is \([x^{10}]\,(1+x+\dots+x^4)(1+x+\dots+x^5)\dfrac1{1-x}\). Directly: choose apples \(a\in\{0,\dots,4\}\) and bananas \(b\in\{0,\dots,5\}\); the number of cherries \(10-a-b\) is then forced, and it is never negative because \(a+b\le9\). So the count is \(5\times6=30\).</div></details>
<p><b>Problem 3</b> <i>(counting with coins)</i>. In how many ways can 15 be paid using coins of value 1, 5 and 10, with any number of each and order ignored?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Write the generating function \(\dfrac1{(1-x)(1-x^5)(1-x^{10})}\) and look for the coefficient of \(x^{15}\).</li><li>Instead of expanding, count by the number of 10-coins used.</li><li>For each choice of 10-coins, count the choices of 5-coins; the 1-coins fill the rest.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">No 10-coin: the 5-coins can number 0, 1, 2 or 3 (that is 4 ways), and 1-coins make up the rest. One 10-coin: 5 remains, and the 5-coins can number 0 or 1 (2 ways). Two 10-coins would exceed 15. Total \(4+2=6\), which is the coefficient of \(x^{15}\) in the product.</div></details>
<p><b>Problem 4</b> <i>(solving a recurrence)</i>. Use generating functions to solve \(a_n=a_{n-1}+2^n\) with \(a_0=1\).</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>Multiply by \(x^n\) and add over \(n\ge1\). The sum of \(2^nx^n\) is \(\dfrac1{1-2x}-1\).</li><li>You should get \(A(x)(1-x)=\dfrac1{1-2x}\).</li><li>Split \(\dfrac1{(1-x)(1-2x)}\) as \(\dfrac2{1-2x}-\dfrac1{1-x}\) and read off the coefficients.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">Adding the recurrence over \(n\ge1\) gives \(A(x)-1=xA(x)+\left(\dfrac1{1-2x}-1\right)\), so \(A(x)(1-x)=\dfrac1{1-2x}\) and \(A(x)=\dfrac1{(1-x)(1-2x)}=\dfrac2{1-2x}-\dfrac1{1-x}\). Therefore \(a_n=2\cdot2^n-1=2^{n+1}-1\). <b>Check:</b> \(1,3,7,15,31\) follow from \(a_n=a_{n-1}+2^n\).</div></details>
<p><b>Problem 5</b> <i>(error diagnosis)</i>. A student writes the generating function for paying with pennies (value 1) and nickels (value 5) as \(\dfrac1{(1-x)(1-x)}\). What is wrong? What is the number of ways to pay 10?</p>
<details class="learner-disclosure"><summary>Hints</summary><div class="learner-disclosure__body"><ol><li>What does the exponent of \(x\) measure?</li><li>A nickel adds 5 to the total, so its factor must use \(x^5\).</li><li>Count the ways to pay 10 directly by the number of nickels.</li></ol></div></details>
<details class="learner-disclosure"><summary>Solution</summary><div class="learner-disclosure__body">The exponent of \(x\) is the total value. A nickel is worth 5, so the nickels contribute \(1+x^5+x^{10}+\cdots=\dfrac1{1-x^5}\), and the correct generating function is \(\dfrac1{(1-x)(1-x^5)}\). The student's expression would count 1-unit coins of two kinds. To pay 10: use 0, 1 or 2 nickels and fill the rest with pennies, giving 3 ways, the coefficient of \(x^{10}\) in the correct product.</div></details>`,
quiz: [
[r`In how many ways can three dice total 9?`,["21","25","27","28"],1,r`The coefficient of \(x^9\) in \((x+x^2+\dots+x^6)^3\) is 25. (A total of 10 can be made in 27 ways.)`],
[r`What is the coefficient of \(x^6\) in \(\dfrac1{(1-x)^3}\)?`,["15","21","28","36"],2,r`The coefficient of \(x^n\) in \(1/(1-x)^k\) is \(\binom{n+k-1}{k-1}\), so here \(\binom82=28\).`],
[r`In how many ways can a total of 12 be made from coins of value 1, 3 and 4, with any number of each and order ignored?`,["8","13","11","16"],2,r`It is the coefficient of \(x^{12}\) in \(\dfrac1{(1-x)(1-x^3)(1-x^4)}\), which is 11. (Counting by the number of 4-coins used gives the same total.)`]]},
};
