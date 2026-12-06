import type { Lesson } from "./types";

/** Sequence 02 · Theoretician — games, strategy and backward induction. */
export const rank02: Lesson[] = [
  {
    id: "winning-positions", rank: 2, title: "Winning & Losing Positions", minutes: 16,
    description: "Classify game positions by working backwards from the end.",
    objective: "Label positions as winning or losing for the player to move, solve subtraction games, and find the first-player strategy.",
    body: [
      "Consider a two-player game with perfect information and no chance, where the player who cannot move loses (normal play). Every position is either a P-position, where the Previous player (the one who just moved) wins, or an N-position, where the Next player (the one to move) wins.",
      "Classify positions backwards from the end. A position with no moves is a P-position, because the player to move loses. A position is N if at least one move leads to a P-position. A position is P if every move leads to an N-position.",
      "In the subtraction game a pile of n counters is reduced by 1, 2 or 3 counters per turn, and the player who takes the last counter wins. Position 0 is P. Positions 1, 2 and 3 are N, since taking everything wins. Position 4 is P, because every move leaves 1, 2 or 3. Continuing, the P-positions are exactly the multiples of 4.",
      "The strategy follows from the labels. In an N-position, move to a P-position. In a P-position, every move hands your opponent a winning reply. In the 1–3 game, always answer so that the two of you together remove 4 counters per round.",
      "When the allowed moves change, the pattern changes. Always recompute from 0 upward with the new move set rather than assuming the multiples-of-4 pattern."
    ],
    formulas: [
      { label: "P-position", text: "every move leads to an N-position (the previous player wins)" },
      { label: "N-position", text: "some move leads to a P-position (the next player wins)" },
      { label: "Take 1 to 3 (last wins)", text: "P-positions are the multiples of 4" },
      { label: "Take 1 to k (last wins)", text: "P-positions are the multiples of k + 1" }
    ],
    examples: [
      { title: "Take 1 to 3 from 21", problem: "A pile has 21 counters. Players alternately take 1, 2 or 3, and taking the last counter wins. Who wins with best play?", steps: [
        "The P-positions are the multiples of 4, and 21 = 4 × 5 + 1, so 21 is an N-position: the first player wins.",
        "The first player takes 1, leaving 20.",
        "After each opponent move of x counters, the first player takes 4 − x, keeping the pile a multiple of 4 until it reaches 0."
      ] },
      { title: "A different move set", problem: "Moves: remove 2 or 3 counters, and the player who makes the last move wins. Find the P-positions among 0 to 11.", steps: [
        "0 is P, and so is 1, since a player facing 1 counter has no legal move.",
        "2 and 3 are N (move to 0), 4 is N (take 3 to reach 1), 5 is P (moves lead to 3 and 2, both N), 6 is P (moves lead to 4 and 3, both N).",
        "7, 8 and 9 are N (they can reach 5 or 6), 10 and 11 are P. The P-positions are 0, 1, 5, 6, 10, 11."
      ] },
      { title: "A losing start", problem: "In the take 1 to 3 game with 16 counters you move first. Can you force a win?", steps: [
        "16 is a multiple of 4, so it is a P-position for the player to move.",
        "Whatever you take (1, 2 or 3), your opponent takes 3, 2 or 1 so that 4 are removed per round.",
        "So with best play from your opponent you lose."
      ] }
    ],
    quiz: [
      { question: "In a normal-play game, the player who cannot move…", options: ["wins", "loses", "draws", "passes"], answer: 1, difficulty: "easy", explanation: "Normal play means the player unable to move loses." },
      { question: "Players take 1, 2 or 3 counters and the last counter wins. For which pile size is the player to move losing?", options: ["10", "11", "12", "13"], answer: 2, difficulty: "easy", explanation: "The P-positions are the multiples of 4, and 12 is the only multiple of 4 listed." },
      { question: "A pile has 30 counters, with moves 1 to 3 and the last counter winning. You move first. How many should you take?", options: ["1", "2", "3", "You cannot win"], answer: 1, difficulty: "medium", explanation: "30 = 4 × 7 + 2, so take 2 to leave 28, a multiple of 4." },
      { question: "Players take 1 to 4 counters and the last counter wins. The pile has 37. How many should the first player take?", options: ["1", "2", "3", "4"], answer: 1, difficulty: "medium", explanation: "The P-positions are multiples of 5, and 37 = 5 × 7 + 2, so take 2 to leave 35." },
      { question: "Moves: remove 1 or 3 counters, and the last mover wins. Which positions from 0 to 7 are P-positions?", options: ["0 and 4", "0, 2, 4 and 6", "0, 3 and 6", "0, 1 and 5"], answer: 1, difficulty: "hard", explanation: "Working upward: 0 is P, 1 is N (to 0), 2 is P (only move leads to 1), 3 is N (to 0), 4 is P (moves lead to 3 and 1), 5 is N (to 4), 6 is P (moves lead to 5 and 3), 7 is N (to 6). The P-positions are the even numbers." },
      { question: "Moves: remove 2 or 3 counters, and the last mover wins. The pile has 12. Who wins?", options: ["The first player, by taking 2", "The first player, by taking 3", "The second player", "Neither: the game is drawn"], answer: 0, difficulty: "hard", explanation: "The P-positions are 0, 1, 5, 6, 10, 11, so 12 is an N-position. Taking 2 leaves 10, a P-position. Taking 3 would leave 9, which is an N-position." }
    ]
  },
  {
    id: "strategy-symmetry", rank: 2, title: "Symmetry Strategies & Backward Induction", minutes: 16,
    description: "Win games by mirroring, and solve sequential decisions from the end.",
    objective: "Recognise when a symmetry strategy wins, use the strategy-stealing idea, and solve small sequential games by backward induction.",
    body: [
      "A symmetry strategy lets the second player copy the first player’s move through a symmetry of the board, so that after each round the position is symmetric. If the first player can always move, the mirror reply is always available, so the second player never runs out of moves first.",
      "A classic case: two players alternately place identical coins on a round table with no overlaps, each coin lying entirely on the table, and the player who cannot place a coin loses. The first player wins by placing a coin at the exact centre and then mirroring each opponent move through the centre.",
      "Strategy stealing proves that the first player wins (or at least draws) in some symmetric games without giving the strategy. If the second player had a winning strategy, the first player could make an arbitrary first move and then follow that strategy as if second, because an extra move never hurts. That contradicts the second player winning.",
      "Backward induction solves a finite sequential game from the last decision to the first. At each decision the player picks the option that is best for them given the already-solved later play. Replace each last decision by its outcome, then move one step earlier and repeat.",
      "Always check what the mirror must preserve. A mirror strategy fails if the opponent can play a move that is its own mirror image, such as a move on the axis of symmetry. That is why the centre is claimed first in the round-table game."
    ],
    formulas: [
      { label: "Mirror reply", text: "if the opponent plays x, play σ(x) for a symmetry σ that has no self-mirrored moves" },
      { label: "Round-table game", text: "take the centre first, then mirror through the centre" },
      { label: "Strategy stealing", text: "a winning second player would give a winning first player, a contradiction" },
      { label: "Backward induction", text: "solve the last decision first and work toward the start" }
    ],
    examples: [
      { title: "Two equal piles", problem: "Two piles each have n counters. Players alternately remove any positive number of counters from one pile, and the player who removes the last counter wins. Who wins?", steps: [
        "The second player wins by mirroring: if the first player removes x counters from one pile, the second removes x from the other.",
        "After each reply the two piles are equal again.",
        "So the second player can always move, and takes the very last counter."
      ] },
      { title: "The round table", problem: "Identical coins are placed alternately on a round table with no overlaps, and the player who cannot place a coin loses. Who wins?", steps: [
        "The first player places a coin at the exact centre.",
        "Whenever the opponent places a coin, the first player places one at the point symmetric through the centre. That spot is free because the centre coin lies between the two positions.",
        "The first player always has a reply, so the opponent runs out of moves first and the first player wins."
      ] },
      { title: "Backward induction", problem: "Ann chooses Left or Right. After Left, Ben chooses between the payoffs (Ann 2, Ben 1) and (Ann 0, Ben 3). After Right, the payoffs are (Ann 1, Ben 1). What happens?", steps: [
        "Solve Ben’s decision first: Ben prefers 3 to 1, so after Left he chooses the payoffs (0, 3).",
        "Ann now compares Left, which gives her 0, with Right, which gives her 1.",
        "Ann chooses Right, and the outcome is (1, 1)."
      ] }
    ],
    quiz: [
      { question: "In a symmetry strategy, the second player…", options: ["plays randomly", "copies each move through a symmetry of the board", "always takes the centre", "always moves first"], answer: 1, difficulty: "easy", explanation: "The mirror reply keeps the position symmetric after every round." },
      { question: "Backward induction starts from…", options: ["the first decision", "the last decision", "the middle of the game", "a random position"], answer: 1, difficulty: "easy", explanation: "The last decisions have no later play to consider, so they are solved first." },
      { question: "Two equal piles of 7 counters, any positive number removed from one pile per turn, last counter wins. You move second. What is your strategy?", options: ["Take a whole pile", "Take the same number from the other pile as your opponent took", "Always leave an odd number", "Mirror only on the first move"], answer: 1, difficulty: "medium", explanation: "Copying the opponent’s move on the other pile keeps the piles equal, so you can always reply and finally take the last counter." },
      { question: "In the round-table coin game, why must the first player place the first coin at the centre?", options: ["The centre is the largest space", "So that the mirror image of every later move is a different, free spot", "Coins at the centre cannot be moved", "It forces a draw"], answer: 1, difficulty: "medium", explanation: "A move at the centre would be its own mirror image. Taking the centre first leaves no self-mirrored move for the opponent." },
      { question: "Ann chooses A or B. After A, Ben chooses between the payoffs (3, 2) and moving on, after which Ann chooses between (1, 1) and (4, 0). After B the payoffs are (2, 2). Payoffs are listed as (Ann, Ben). What is the outcome?", options: ["(3, 2)", "(2, 2)", "(4, 0)", "(1, 1)"], answer: 0, difficulty: "hard", explanation: "If Ben moves on, Ann picks (4, 0). Ben compares (3, 2) with (4, 0) and prefers (3, 2). Ann then compares A, which gives her 3, with B, which gives her 2, and chooses A. The outcome is (3, 2)." },
      { question: "A strategy-stealing argument shows that in a suitable symmetric game…", options: ["the second player wins", "the first player cannot lose", "the game never ends", "both players always have the same moves"], answer: 1, difficulty: "hard", explanation: "If an extra move never hurts, a winning second player would let the first player steal that strategy. So the first player wins or draws." }
    ]
  },
  {
    id: "nim-xor", rank: 2, title: "Nim & the XOR Rule", minutes: 17,
    description: "Solve Nim with the XOR (binary) rule.",
    objective: "Compute nim-sums, decide whether a Nim position is winning, and find a winning move.",
    body: [
      "In Nim there are several piles of counters. A move removes any positive number of counters from a single pile, and the player who takes the last counter wins. With one pile the first player wins by taking it all.",
      "The nim-sum of the pile sizes is their bitwise XOR: write each size in binary and add each column modulo 2. For example 3 ⊕ 5 = 011 ⊕ 101 = 110 = 6.",
      "Bouton’s theorem says that a position is a P-position (the player to move loses with best play) exactly when its nim-sum is 0. Every move from a nim-sum 0 position produces a non-zero nim-sum, and from a non-zero nim-sum there is always a move back to nim-sum 0.",
      "To find a winning move from a position with nim-sum s ≠ 0, find a pile of size p with p ⊕ s < p and reduce that pile to p ⊕ s. The new nim-sum is then 0.",
      "Two equal piles have nim-sum 0, which matches the mirror strategy from the symmetry lesson: the second player copies each move on the other pile."
    ],
    formulas: [
      { label: "Nim-sum", text: "s = a₁ ⊕ a₂ ⊕ … ⊕ aₙ" },
      { label: "Bouton’s theorem", text: "P-position ⟺ nim-sum = 0" },
      { label: "Winning move", text: "reduce a pile p to p ⊕ s, where p ⊕ s < p" },
      { label: "XOR table", text: "0 ⊕ 0 = 0, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1" }
    ],
    examples: [
      { title: "Find the winning move", problem: "The piles are 3, 4 and 5. Who wins, and with what move?", steps: [
        "The nim-sum is 3 ⊕ 4 ⊕ 5 = 7 ⊕ 5 = 2, which is not 0, so the first player wins.",
        "Look for a pile p with p ⊕ 2 < p: 3 ⊕ 2 = 1 < 3 works (4 ⊕ 2 = 6 and 5 ⊕ 2 = 7 are larger).",
        "Reduce the pile of 3 to 1, that is remove 2 counters. The piles 1, 4, 5 have nim-sum 0."
      ] },
      { title: "A losing position", problem: "The piles are 1, 2 and 3. Is it good to move first?", steps: [
        "The nim-sum is 1 ⊕ 2 ⊕ 3 = 3 ⊕ 3 = 0.",
        "A nim-sum of 0 is a P-position for the player to move.",
        "So the player to move loses with best play: it is not good to move first."
      ] },
      { title: "Equal piles", problem: "The piles are 6 and 6. What happens with best play?", steps: [
        "The nim-sum is 6 ⊕ 6 = 0, so the player to move loses.",
        "The second player mirrors every move on the other pile.",
        "That keeps the piles equal until the second player takes the last counter."
      ] }
    ],
    quiz: [
      { question: "What is 5 ⊕ 3 (bitwise XOR)?", options: ["2", "6", "7", "8"], answer: 1, difficulty: "easy", explanation: "In binary 101 ⊕ 011 = 110, which is 6." },
      { question: "A Nim position has nim-sum 0. The player to move…", options: ["wins with best play", "loses with best play", "can force a draw", "always has a winning move"], answer: 1, difficulty: "easy", explanation: "Positions with nim-sum 0 are exactly the P-positions: the player to move loses with best play." },
      { question: "What is the nim-sum of piles 2, 4 and 6?", options: ["0", "2", "4", "12"], answer: 0, difficulty: "medium", explanation: "2 ⊕ 4 = 6, and 6 ⊕ 6 = 0." },
      { question: "The piles are 7 and 4. What is a winning move?", options: ["Remove 3 from the pile of 7", "Remove 1 from the pile of 4", "Remove 4 from the pile of 7", "Remove 3 from the pile of 4"], answer: 0, difficulty: "medium", explanation: "The nim-sum is 7 ⊕ 4 = 3. Reducing 7 to 7 ⊕ 3 = 4 leaves two equal piles of 4 with nim-sum 0." },
      { question: "The piles are 4, 6 and 7. Which move leaves nim-sum 0?", options: ["Remove 3 from the pile of 4", "Remove 1 from the pile of 6", "Remove 2 from the pile of 7", "Remove 1 from the pile of 4"], answer: 0, difficulty: "hard", explanation: "The nim-sum is 4 ⊕ 6 ⊕ 7 = 5. Reducing 4 to 4 ⊕ 5 = 1 gives 1 ⊕ 6 ⊕ 7 = 0. The other moves leave nim-sums 6, 7 and 2." },
      { question: "How many winning first moves exist from the piles 1, 2 and 4?", options: ["0", "1", "2", "3"], answer: 1, difficulty: "hard", explanation: "The nim-sum is 7. A pile p gives a winning move only if p ⊕ 7 < p. That holds for 4 (4 ⊕ 7 = 3) but not for 1 (6) or 2 (5), so exactly one winning move exists." }
    ]
  }
];
