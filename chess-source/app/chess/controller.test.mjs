import assert from "node:assert/strict";
import test from "node:test";
import {Chess} from "chess.js";
import {CHESS_PUZZLES,FIRST_PUZZLE} from "./puzzle.ts";
import {applyMoveIntent,buildValidMovesMap,projectBoard} from "./adapter.ts";
import {summariseChessSession} from "./events.ts";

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
  const whiteGame=new Chess("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1");
  const whiteMoves=buildValidMovesMap(whiteGame).get("e1");
  assert.ok(whiteMoves?.includes("g1"));
  assert.ok(whiteMoves?.includes("c1"));
  applyMoveIntent(whiteGame,{from:"e1",to:"g1"});
  assert.equal(whiteGame.get("f1")?.type,"r");
  assert.equal(whiteGame.get("g1")?.type,"k");

  const blackGame=new Chess("r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1");
  const blackMoves=buildValidMovesMap(blackGame).get("e8");
  assert.ok(blackMoves?.includes("g8"));
  assert.ok(blackMoves?.includes("c8"));
  applyMoveIntent(blackGame,{from:"e8",to:"c8"});
  assert.equal(blackGame.get("d8")?.type,"r");
  assert.equal(blackGame.get("c8")?.type,"k");
});

test("en passant is validated and executed by chess.js",()=>{
  const game=new Chess("rnbqkbnr/1pp1pppp/p7/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3");
  const move=applyMoveIntent(game,{from:"e5",to:"d6"});
  assert.equal(move.isEnPassant(),true);
  assert.equal(game.get("d6")?.type,"p");
  assert.equal(game.get("d5"),undefined);
});

test("every published training puzzle is a legal, verified mate in one",()=>{
  assert.equal(new Set(CHESS_PUZZLES.map(puzzle=>puzzle.id)).size,CHESS_PUZZLES.length);
  assert.equal(CHESS_PUZZLES.length,3);
  for(const puzzle of CHESS_PUZZLES){
    const game=new Chess(puzzle.fen);
    assert.equal(game.turn(),"w",puzzle.id+" must start with White to move");
    assert.ok(game.moves().length>0,puzzle.id+" must have a legal move available");
    const move=applyMoveIntent(game,puzzle.solution.move);
    assert.equal(move.san,puzzle.solution.san,puzzle.id+" SAN mismatch");
    assert.equal(game.isCheckmate(),true,puzzle.id+" solution must be checkmate");
    assert.equal(game.history().length,1,puzzle.id+" must be a one-move exercise");
  }
});

test("the first puzzle remains the original verified mate and projects checkmate",()=>{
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
  const checked=new Chess("7k/6Q1/5K2/8/8/8/8/8 b - - 0 1");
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


test("chess session projection preserves attempts, assistance and first-try evidence",()=>{
  const events=[
    {type:"session-started",occurredAt:1000,elapsedMs:0},
    {type:"puzzle-started",puzzleId:"p1",occurredAt:1000,elapsedMs:0},
    {type:"move-attempted",puzzleId:"p1",from:"g6",to:"g7",san:"Qxg7#",correct:true,occurredAt:2000,elapsedMs:1000},
    {type:"puzzle-started",puzzleId:"p2",occurredAt:2100,elapsedMs:1100},
    {type:"hint-revealed",puzzleId:"p2",occurredAt:2200,elapsedMs:100},
    {type:"move-attempted",puzzleId:"p2",from:"b6",to:"a6",san:"Qa6+",correct:false,occurredAt:3000,elapsedMs:900},
    {type:"puzzle-reset",puzzleId:"p2",occurredAt:3100,elapsedMs:1000},
    {type:"move-attempted",puzzleId:"p2",from:"b6",to:"b8",san:"Qb8#",correct:true,occurredAt:4500,elapsedMs:1400},
    {type:"puzzle-started",puzzleId:"p3",occurredAt:4600,elapsedMs:3600},
    {type:"solution-revealed",puzzleId:"p3",occurredAt:4700,elapsedMs:100},
    {type:"move-rejected",puzzleId:"p3",from:"g5",to:"g8",occurredAt:4800,elapsedMs:200},
    {type:"move-attempted",puzzleId:"p3",from:"g5",to:"g7",san:"Qg7#",correct:true,occurredAt:6000,elapsedMs:1400},
    {type:"session-completed",occurredAt:6100,elapsedMs:5100},
  ];
  const summary=summariseChessSession(events);
  assert.equal(summary.completed,true);
  assert.equal(summary.puzzleCount,3);
  assert.equal(summary.solvedCount,3);
  assert.equal(summary.legalMoveAttempts,4);
  assert.equal(summary.rejectedMoveInputs,1);
  assert.equal(summary.hintsRevealed,1);
  assert.equal(summary.solutionsRevealed,1);
  assert.equal(summary.elapsedMs,5100);
  assert.deepEqual(summary.puzzles.map(p=>({
    id:p.puzzleId,attempts:p.attempts,solved:p.solved,first:p.firstAttemptSolved,
    hints:p.hintsRevealed,solutions:p.solutionsRevealed,resets:p.resets
  })),[
    {id:"p1",attempts:1,solved:true,first:true,hints:0,solutions:0,resets:0},
    {id:"p2",attempts:2,solved:true,first:false,hints:1,solutions:0,resets:1},
    {id:"p3",attempts:1,solved:true,first:true,hints:0,solutions:1,resets:0},
  ]);
});

test("reset after completion clears current solved status without deleting evidence",()=>{
  const events=[
    {type:"session-started",occurredAt:1,elapsedMs:0},
    {type:"puzzle-started",puzzleId:"p1",occurredAt:1,elapsedMs:0},
    {type:"move-attempted",puzzleId:"p1",from:"g6",to:"g7",san:"Qxg7#",correct:true,occurredAt:2,elapsedMs:1},
    {type:"session-completed",occurredAt:3,elapsedMs:2},
    {type:"puzzle-reset",puzzleId:"p1",occurredAt:4,elapsedMs:3},
  ];
  const summary=summariseChessSession(events);
  assert.equal(summary.completed,false);
  assert.equal(summary.solvedCount,0);
  assert.equal(summary.legalMoveAttempts,1);
  assert.equal(summary.puzzles[0].resets,1);
});

import {prepareLichessPuzzle,playLichessPuzzleMove} from "./lichess-puzzle-line.ts";

test("Lichess puzzle lines auto-play opponent responses and advance to the next learner move",()=>{
  const puzzle={
    id:"line-test",
    positionFen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    solverColor:"w",
    solutionMoves:["e2e4","e7e5","g1f3","b8c6"]
  };
  const prepared=prepareLichessPuzzle(puzzle);
  assert.equal(prepared.nextPly,0);
  const first=playLichessPuzzleMove(prepared.game,puzzle,0,{from:"e2",to:"e4"});
  assert.equal(first.status,"correct");
  assert.equal(first.userMoveSan,"e4");
  assert.equal(first.opponentMoveSan,"e5");
  assert.equal(first.nextPly,2);
  assert.equal(first.solved,false);
  assert.deepEqual(first.game.history(),["e4","e5"]);
  const second=playLichessPuzzleMove(first.game,puzzle,first.nextPly,{from:"g1",to:"f3"});
  assert.equal(second.status,"correct");
  assert.equal(second.opponentMoveSan,"Nc6");
  assert.equal(second.solved,true);
  assert.deepEqual(second.game.history(),["e4","e5","Nf3","Nc6"]);
});

test("a legal but incorrect Lichess move is rejected without mutating the prior game",()=>{
  const puzzle={
    id:"line-wrong",
    positionFen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    solverColor:"w",
    solutionMoves:["e2e4","e7e5"]
  };
  const prepared=prepareLichessPuzzle(puzzle);
  const wrong=playLichessPuzzleMove(prepared.game,puzzle,0,{from:"d2",to:"d4"});
  assert.equal(wrong.status,"incorrect");
  assert.equal(wrong.nextPly,0);
  assert.equal(wrong.solved,false);
  assert.deepEqual(wrong.game.history(),["d4"]);
  assert.deepEqual(prepared.game.history(),[]);
  assert.throws(()=>playLichessPuzzleMove(wrong.game,puzzle,wrong.nextPly,{from:"e2",to:"e4"}),/expected solution-line ply/);
});

test("Lichess puzzle validation rejects wrong solver colour and illegal recorded responses",()=>{
  const base={
    id:"invalid-line",
    positionFen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    solverColor:"b",
    solutionMoves:["e2e4"]
  };
  assert.throws(()=>prepareLichessPuzzle(base),/solver colour/);
  assert.throws(()=>prepareLichessPuzzle({...base,solverColor:"w",solutionMoves:["e2e4","e7e4"]}),/illegal chess move/);
});

test("Lichess puzzle line can finish with a mating opponent response without special-casing mate",()=>{
  const puzzle={
    id:"fools-mate-line",
    positionFen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    solverColor:"w",
    solutionMoves:["f2f3","e7e5","g2g4","d8h4"]
  };
  const prepared=prepareLichessPuzzle(puzzle);
  const first=playLichessPuzzleMove(prepared.game,puzzle,0,{from:"f2",to:"f3"});
  const final=playLichessPuzzleMove(first.game,puzzle,first.nextPly,{from:"g2",to:"g4"});
  assert.equal(final.solved,true);
  assert.equal(final.opponentMoveSan,"Qh4#");
  assert.equal(final.game.isCheckmate(),true);
});

import {mapLichessThemes,LICHESS_THEME_MAP_VERSION,CHESS_SKILL_IDS} from "./skills.ts";

test("Lichess theme mapping uses stable skills and preserves non-skill context",()=>{
  const mapped=mapLichessThemes(["fork","mateIn2","middlegame","master","futureTheme","constructor","toString","fork"]);
  assert.equal(mapped.version,LICHESS_THEME_MAP_VERSION);
  assert.ok(mapped.skillIds.includes("tactical-pattern-recognition"));
  assert.ok(mapped.skillIds.includes("mating-pattern-recognition"));
  assert.ok(mapped.skillIds.includes("calculation"));
  assert.deepEqual(mapped.contextTags,["master","middlegame"]);
  assert.deepEqual(mapped.unmappedThemes,["constructor","futureTheme","toString"]);
  assert.equal(mapped.skillIds.filter(id=>id==="tactical-pattern-recognition").length,1);
});

test("all mapped Lichess skill IDs belong to the canonical stable skill set",()=>{
  const known=new Set(CHESS_SKILL_IDS);
  for(const themes of [
    ["fork","pin","skewer","discoveredAttack","doubleCheck","xRayAttack"],
    ["mateIn1","mateIn5","backRankMate","smotheredMate"],
    ["promotion","underPromotion","advancedPawn","pawnEndgame"],
    ["defensiveMove","exposedKing","queensideAttack","zugzwang"]
  ]){
    for(const id of mapLichessThemes(themes).skillIds)assert.ok(known.has(id),id+" must be canonical");
  }
});


test("Lichess puzzle lines support Black as solver after the setup move",()=>{
  const puzzle={
    id:"black-solver",
    positionFen:"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
    solverColor:"b",
    solutionMoves:["e7e5","g1f3"]
  };
  const prepared=prepareLichessPuzzle(puzzle);
  const result=playLichessPuzzleMove(prepared.game,puzzle,0,{from:"e7",to:"e5"});
  assert.equal(result.status,"correct");
  assert.equal(result.opponentMoveSan,"Nf3");
  assert.equal(result.solved,true);
  assert.equal(result.game.turn(),"b");
});

test("Lichess puzzle lines validate explicit underpromotion UCI",()=>{
  const puzzle={
    id:"underpromotion",
    positionFen:"7k/P7/8/8/8/8/8/7K w - - 0 1",
    solverColor:"w",
    solutionMoves:["a7a8n"]
  };
  const prepared=prepareLichessPuzzle(puzzle);
  const result=playLichessPuzzleMove(prepared.game,puzzle,0,{from:"a7",to:"a8",promotion:"knight"});
  assert.equal(result.status,"correct");
  assert.equal(result.userMoveUci,"a7a8n");
  assert.equal(result.game.get("a8")?.type,"n");
  assert.equal(result.solved,true);
});

test("the pinned Lichess puzzle-theme vocabulary is fully mapped or classified as context",()=>{
  const sourceTags=[
    "advancedPawn","advantage","anastasiaMate","arabianMate","attackingF2F7","attraction",
    "backRankMate","balestraMate","blindSwineMate","bishopEndgame","bodenMate","castling",
    "capturingDefender","collinearMove","cornerMate","crushing","discoveredCheck",
    "doubleBishopMate","dovetailMate","equality","kingsideAttack","clearance",
    "defensiveMove","deflection","discoveredAttack","doubleCheck","enPassant","endgame","epauletteMate",
    "exposedKing","fork","hangingPiece","hookMate","interference","intermezzo","killBoxMate",
    "pillsburysMate","morphysMate","swallowstailMate","triangleMate","vukovicMate",
    "knightEndgame","long","master","masterVsMaster","mate","mateIn1","mateIn2","mateIn3",
    "mateIn4","mateIn5","middlegame","oneMove","opening","operaMate","pawnEndgame","pin",
    "promotion","queenEndgame","queenRookEndgame","queensideAttack","quietMove","rookEndgame",
    "sacrifice","short","skewer","smotheredMate","superGM","trappedPiece","underPromotion",
    "veryLong","xRayAttack","zugzwang","mix","playerGames"
  ];
  const result=mapLichessThemes(sourceTags);
  assert.deepEqual(result.unmappedThemes,[]);
  assert.ok(result.skillIds.length>0);
  assert.ok(result.contextTags.includes("opening"));
  assert.ok(result.contextTags.includes("superGM"));
});
