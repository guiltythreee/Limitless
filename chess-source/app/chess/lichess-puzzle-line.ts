import {Chess} from "chess.js";
import type {BoardMove} from "react-shahmat";
import {applyMoveIntent} from "./adapter.ts";

export interface LichessPuzzleLine {
  readonly id:string;
  readonly positionFen:string;
  readonly solverColor:"w"|"b";
  /** Alternating solver move, opponent response, solver move, ... */
  readonly solutionMoves:readonly string[];
}

export interface PreparedLichessPuzzle {
  readonly game:Chess;
  readonly nextPly:number;
}

export interface LichessMoveResult {
  readonly status:"correct"|"incorrect";
  readonly game:Chess;
  readonly nextPly:number;
  readonly userMoveUci:string;
  readonly userMoveSan:string;
  readonly opponentMoveUci?:string;
  readonly opponentMoveSan?:string;
  readonly solved:boolean;
}

function parseUci(value:string):BoardMove {
  const match=/^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(value);
  if(!match)throw new Error("Puzzle line contains an invalid UCI move.");
  const promotion=match[3]==="q"?"queen":match[3]==="r"?"rook":match[3]==="b"?"bishop":match[3]==="n"?"knight":undefined;
  return {from:match[1],to:match[2],...(promotion?{promotion}:{})};
}

function toUci(move:{from:string;to:string;promotion?:string}){
  return move.from+move.to+(move.promotion??"");
}

/** Validate the complete alternating line before making a puzzle available. */
export function prepareLichessPuzzle(puzzle:LichessPuzzleLine):PreparedLichessPuzzle {
  if(!puzzle.id||!Array.isArray(puzzle.solutionMoves)||puzzle.solutionMoves.length===0){
    throw new Error("Puzzle must have an ID and a non-empty solution line.");
  }
  const game=new Chess(puzzle.positionFen);
  if(game.turn()!==puzzle.solverColor)throw new Error("Puzzle solver colour does not match the starting position.");
  for(const token of puzzle.solutionMoves){
    if(game.isGameOver())throw new Error("Puzzle line continues after the game has ended.");
    const applied=applyMoveIntent(game,parseUci(token));
    if(toUci(applied)!==token)throw new Error("Puzzle line contains a non-canonical UCI move.");
  }
  return {game:new Chess(puzzle.positionFen),nextPly:0};
}

/**
 * Apply one learner move, compare it with the keyed line, then automatically
 * play the opponent's recorded response. The learner never controls the
 * opponent's pieces and chess.js remains the only legality authority.
 */
export function playLichessPuzzleMove(
  game:Chess,
  puzzle:LichessPuzzleLine,
  ply:number,
  intent:BoardMove
):LichessMoveResult {
  if(!Number.isInteger(ply)||ply<0||ply>=puzzle.solutionMoves.length||ply%2!==0){
    throw new Error("Puzzle is not waiting for a learner move.");
  }
  if(game.history().length!==ply)throw new Error("Puzzle position does not match the expected solution-line ply.");
  if(game.turn()!==puzzle.solverColor)throw new Error("Puzzle solver turn is inconsistent.");
  // Replay from the start: a FEN copy would drop the history that the ply check relies on.
  const nextGame=new Chess(puzzle.positionFen);
  for(const {from,to,promotion} of game.history({verbose:true}))nextGame.move({from,to,promotion});
  const userMove=applyMoveIntent(nextGame,intent);
  const userMoveUci=toUci(userMove);
  const expected=puzzle.solutionMoves[ply];
  if(userMoveUci!==expected){
    return {status:"incorrect",game:nextGame,nextPly:ply,userMoveUci,userMoveSan:userMove.san,solved:false};
  }

  let opponentMoveUci:string|undefined;
  let opponentMoveSan:string|undefined;
  if(ply+1<puzzle.solutionMoves.length){
    if(nextGame.isGameOver())throw new Error("Puzzle line expects an opponent move after the game ended.");
    const response=applyMoveIntent(nextGame,parseUci(puzzle.solutionMoves[ply+1]));
    opponentMoveUci=toUci(response);
    opponentMoveSan=response.san;
  }
  const nextPly=ply+2;
  return {
    status:"correct",
    game:nextGame,
    nextPly,
    userMoveUci,
    userMoveSan:userMove.san,
    ...(opponentMoveUci?{opponentMoveUci,opponentMoveSan}:{}),
    solved:nextPly>=puzzle.solutionMoves.length
  };
}
