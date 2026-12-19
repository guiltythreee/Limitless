import type {BoardMove} from "react-shahmat";
export const FIRST_PUZZLE={
 id:"king-protection-mate-in-one",
 title:"Mate in one",
 fen:"7k/6pp/5KQ1/8/8/8/8/8 w - - 0 1",
 instruction:"White to move. Find the checkmate in one move.",
 theme:"King safety",
 solution:{move:{from:"g6",to:"g7"} satisfies BoardMove,san:"Qxg7#"}
} as const;
