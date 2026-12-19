import assert from "node:assert/strict";
import test from "node:test";
import {Chess} from "chess.js";
import {FIRST_PUZZLE} from "./puzzle.ts";
import {applyMoveIntent,buildValidMovesMap,projectBoard} from "./adapter.ts";

test("legal destinations come from chess.js",()=>{
  const game=new Chess();
  const moves=buildValidMovesMap(game);
  assert.deepEqual(moves.get("e2"),["e3","e4"]);
  assert.equal([...moves.values()].flat().length,20);
  assert.equal(projectBoard(game).turnColor,"white");
});

test("stale move intents are rejected without changing the current position",()=>{
  const game=new Chess();
  applyMoveIntent(game,{from:"e2",to:"e4"});
  const committedFen=game.fen();
  assert.throws(()=>applyMoveIntent(game,{from:"e2",to:"e5"}),/stale or illegal/);
  assert.equal(game.fen(),committedFen);
});

test("all four promotions require and apply the explicit selected piece",()=>{
  const cases=[["queen","q"],["rook","r"],["bishop","b"],["knight","n"]];
  for(const [promotion,expected] of cases){
    const game=new Chess("7k/P7/8/8/8/8/8/7K w - - 0 1");
    assert.ok(buildValidMovesMap(game).get("a7")?.includes("a8"));
    applyMoveIntent(game,{from:"a7",to:"a8",promotion});
    assert.equal(game.get("a8")?.type,expected);
  }
  const game=new Chess("7k/P7/8/8/8/8/8/7K w - - 0 1");
  assert.throws(()=>applyMoveIntent(game,{from:"a7",to:"a8"}),/promotion choice is required/);
});

test("white and black castling remain rules-core decisions",()=>{
  const game=new Chess("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1");
  const whiteMoves=buildValidMovesMap(game).get("e1");
  assert.ok(whiteMoves?.includes("g1"));
  assert.ok(whiteMoves?.includes("c1"));
  applyMoveIntent(game,{from:"e1",to:"g1"});
  assert.equal(game.get("f1")?.type,"r");
  assert.equal(game.get("g1")?.type,"k");
  const blackMoves=buildValidMovesMap(game).get("e8");
  assert.ok(blackMoves?.includes("g8"));
  assert.ok(blackMoves?.includes("c8"));
  applyMoveIntent(game,{from:"e8",to:"c8"});
  assert.equal(game.get("d8")?.type,"r");
  assert.equal(game.get("c8")?.type,"k");
});

test("en passant is validated and executed by chess.js",()=>{
  const game=new Chess("rnbqkbnr/1pp1pppp/p7/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3");
  const move=applyMoveIntent(game,{from:"e5",to:"d6"});
  assert.equal(move.isEnPassant(),true);
  assert.equal(game.get("d6")?.type,"p");
  assert.equal(game.get("d5"),undefined);
});

test("the first puzzle is a verified mate and board projection reports checkmate",()=>{
  const game=new Chess(FIRST_PUZZLE.fen);
  const move=applyMoveIntent(game,FIRST_PUZZLE.solution.move);
  assert.equal(move.san,FIRST_PUZZLE.solution.san);
  assert.equal(game.isCheck(),true);
  assert.equal(game.isCheckmate(),true);
  const projection=projectBoard(game);
  assert.equal(projection.turnColor,"black");
  assert.equal(projection.check,"h8");
  assert.deepEqual(projection.gameEndOverlay,{type:"checkmate",winner:"white"});
});

test("check and stalemate are derived from chess.js",()=>{
  const checked=new Chess("7k/6pp/5KQ1/8/8/8/8/8 b - - 0 1");
  assert.equal(checked.isCheck(),true);
  assert.equal(projectBoard(checked).check,"h8");
  const stalemate=new Chess("7k/5K2/6Q1/8/8/8/8/8 b - - 0 1");
  assert.equal(stalemate.isCheck(),false);
  assert.equal(stalemate.isStalemate(),true);
  assert.deepEqual(projectBoard(stalemate).gameEndOverlay,{type:"stalemate"});
});

test("FEN, PGN and undo history preserve the authoritative game",()=>{
  const game=new Chess();
  const initialFen=game.fen();
  applyMoveIntent(game,{from:"e2",to:"e4"});
  const afterOneMove=game.fen();
  applyMoveIntent(game,{from:"e7",to:"e5"});
  const pgn=game.pgn();
  const restored=new Chess();
  restored.loadPgn(pgn);
  assert.equal(restored.fen(),game.fen());
  assert.deepEqual(restored.history(),game.history());
  assert.ok(restored.undo());
  assert.equal(restored.fen(),afterOneMove);
  assert.ok(restored.undo());
  assert.equal(restored.fen(),initialFen);
});
