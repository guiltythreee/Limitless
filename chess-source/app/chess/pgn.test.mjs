import assert from "node:assert/strict";
import test from "node:test";
import { Chess } from "chess.js";
import {
  MAX_PGN_CHARACTERS,
  PgnImportError,
  parsePgnGame,
  positionAtPly,
} from "./pgn.ts";

const simplePgn=`[Event "Replay contract"]
[Site "Limitless"]
[Date "2026.12.23"]
[Round "1"]
[White "Alice"]
[Black "Bob"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 1-0
`;

test("parses a single PGN and builds a deterministic position for every ply",()=>{
  const parsed=parsePgnGame(simplePgn);
  assert.equal(parsed.headers.Event,"Replay contract");
  assert.equal(parsed.headers.White,"Alice");
  assert.equal(parsed.result,"1-0");
  assert.equal(parsed.moveCount,2);
  assert.equal(parsed.plyCount,4);
  assert.equal(parsed.moves[0].uci,"e2e4");
  assert.equal(parsed.moves[0].san,"e4");
  assert.equal(parsed.positions.length,5);
  assert.equal(parsed.positions[0].fen,new Chess().fen());
  const replay=new Chess();
  replay.loadPgn(simplePgn,{strict:true});
  assert.equal(parsed.finalFen,replay.fen());
  assert.equal(positionAtPly(parsed,2).lastMove?.san,"e5");
  assert.equal(positionAtPly(parsed,4).fen,parsed.finalFen);
});

test("replays a PGN that starts from a non-standard FEN and promotes",()=>{
  const pgn=`[Event "Promotion"]
[SetUp "1"]
[FEN "4k3/P7/8/8/8/8/8/4K3 w - - 0 1"]
[Result "*"]

1. a8=Q+ Kf7 *
`;
  const parsed=parsePgnGame(pgn);
  assert.equal(parsed.initialFen,"4k3/P7/8/8/8/8/8/4K3 w - - 0 1");
  assert.equal(parsed.moves[0].promotion,"q");
  assert.equal(parsed.moves[0].uci,"a7a8q");
  assert.equal(parsed.positions.length,3);
});

test("preserves castling and en-passant move semantics",()=>{
  const castle=parsePgnGame(`[Event "Black castle"]
[SetUp "1"]
[FEN "r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1"]
[Result "*"]

1... O-O *
`);
  assert.equal(castle.moves[0].san,"O-O");
  assert.equal(castle.moves[0].flags.includes("k"),true);

  const enPassant=parsePgnGame(`[Event "En passant"]
[SetUp "1"]
[FEN "8/8/8/3pP3/8/8/8/4K2k w - d6 0 1"]
[Result "*"]

1. exd6 *
`);
  assert.equal(enPassant.moves[0].san,"exd6");
  assert.equal(enPassant.moves[0].captured,"p");
  assert.equal(enPassant.moves[0].flags.includes("e"),true);
});

test("rejects empty, malformed, multi-game and unsupported-variant PGNs",()=>{
  assert.throws(()=>parsePgnGame("  "),{name:"PgnImportError",code:"empty"});
  assert.throws(()=>parsePgnGame("1. e4 e5 2. ThisIsNotAMove *"),{name:"PgnImportError",code:"invalid-pgn"});
  assert.throws(()=>parsePgnGame(simplePgn+"\n"+simplePgn),{name:"PgnImportError",code:"multiple-games"});
  assert.throws(()=>parsePgnGame(`[Event "960"]
[Variant "Chess960"]
[Result "*"]

1. e4 *
`),{name:"PgnImportError",code:"unsupported-variant"});
});

test("enforces the PGN size limit and replay cursor bounds",()=>{
  assert.throws(()=>parsePgnGame("x".repeat(MAX_PGN_CHARACTERS+1)),{name:"PgnImportError",code:"too-large"});
  const parsed=parsePgnGame(simplePgn);
  assert.throws(()=>positionAtPly(parsed,-1),RangeError);
  assert.throws(()=>positionAtPly(parsed,parsed.positions.length),RangeError);
});

test("returns defensive position copies without changing the replay",()=>{
  const parsed=parsePgnGame(simplePgn);
  const position=positionAtPly(parsed,1);
  position.fen="corrupted";
  assert.notEqual(positionAtPly(parsed,1).fen,"corrupted");
  assert.equal(positionAtPly(parsed,1).fen,parsed.positions[1].fen);
});


test("classifies checkmate and drawn final positions from the replayed rules state",()=>{
  const mate=parsePgnGame(`[Event "Fool's mate"]
[Result "0-1"]

1. f3 e5 2. g4 Qh4# 0-1
`);
  assert.equal(mate.finalStatus,"checkmate");
  assert.equal(mate.result,"0-1");

  const draw=parsePgnGame(`[Event "Insufficient material"]
[SetUp "1"]
[FEN "4k3/8/8/8/8/8/8/4K3 w - - 0 1"]
[Result "1/2-1/2"]

1/2-1/2
`);
  assert.equal(draw.finalStatus,"draw");
  assert.equal(draw.plyCount,0);
});
