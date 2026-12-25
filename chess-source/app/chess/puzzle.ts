import type {BoardMove} from "react-shahmat";
import type {ChessSkillId} from "./skills";
export type {ChessSkillId} from "./skills";
export const CHESS_PUZZLE_SET_VERSION = "starter-v1";

export interface ChessPuzzleDefinition {
  readonly id:string;
  readonly skillIds:readonly ChessSkillId[];
  readonly title:string;
  readonly fen:string;
  readonly instruction:string;
  readonly theme:string;
  readonly hint:string;
  readonly solution:{
    readonly move:BoardMove;
    readonly san:string;
    readonly explanation:string;
  };
}

/**
 * Every position and keyed solution is checked through chess.js in the
 * controller suite. This is a small deterministic starter set, not a rating
 * estimate or an adaptive difficulty model.
 */
export const CHESS_PUZZLES=[
  {
    id:"king-protection-mate-in-one",
    skillIds:["mate-in-one","king-safety"],
    title:"Mate in one",
    fen:"7k/6pp/5KQ1/8/8/8/8/8 w - - 0 1",
    instruction:"White to move. Find the checkmate in one move.",
    theme:"King protection",
    hint:"The white king on f6 protects g7. Find the queen capture that uses that protection.",
    solution:{
      move:{from:"g6",to:"g7"} satisfies BoardMove,
      san:"Qxg7#",
      explanation:"The queen captures on g7. The white king on f6 protects the queen, leaving the black king with no legal escape."
    }
  },
  {
    id:"protected-queen-mate-in-one",
    skillIds:["mate-in-one","queen-coordination"],
    title:"Mate in one: protected queen",
    fen:"k7/2K5/1Q6/8/8/8/8/8 w - - 0 1",
    instruction:"White to move. Use the king's protection to deliver mate.",
    theme:"Protected checking square",
    hint:"Look for a checking square next to the black king that your king already protects.",
    solution:{
      move:{from:"b6",to:"b8"} satisfies BoardMove,
      san:"Qb8#",
      explanation:"Qb8 checks along the eighth rank. The king on c7 protects the queen, and the queen controls the escape squares."
    }
  },
  {
    id:"queen-king-coordination-mate-in-one",
    skillIds:["mate-in-one","king-safety","queen-coordination"],
    title:"Mate in one: queen and king coordination",
    fen:"7k/8/5K2/6Q1/8/8/8/8 w - - 0 1",
    instruction:"White to move. Coordinate the queen with the king to finish the attack.",
    theme:"Queen and king coordination",
    hint:"The queen can give check next to the black king, but only if the white king protects that square.",
    solution:{
      move:{from:"g5",to:"g7"} satisfies BoardMove,
      san:"Qg7#",
      explanation:"Qg7 gives diagonal check. The white king on f6 protects g7, while the queen covers the black king's remaining escape squares."
    }
  }
] as const satisfies readonly ChessPuzzleDefinition[];

export const FIRST_PUZZLE=CHESS_PUZZLES[0];
