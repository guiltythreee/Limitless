"use client";

import {useMemo,useState} from "react";
import {Chess, type Square} from "chess.js";
import {ChessBoard,Color,PieceType,type ChessBoardStyle,type Piece} from "react-shahmat";
import {projectBoard} from "./adapter";
import {MAX_PGN_CHARACTERS,parsePgnGame,type ChessPgnGame} from "./pgn";

const WHITE_PIECES:Record<PieceType,string>={
  [PieceType.Pawn]:"♙",[PieceType.Rook]:"♖",[PieceType.Knight]:"♘",
  [PieceType.Bishop]:"♗",[PieceType.Queen]:"♕",[PieceType.King]:"♔"
};
const BLACK_PIECES:Record<PieceType,string>={
  [PieceType.Pawn]:"♟",[PieceType.Rook]:"♜",[PieceType.Knight]:"♞",
  [PieceType.Bishop]:"♝",[PieceType.Queen]:"♛",[PieceType.King]:"♚"
};
function renderPiece(piece:Piece,size:number){
  const white=piece.color===Color.White;
  return <span aria-hidden="true" className={white?"chess-piece chess-piece--white":"chess-piece chess-piece--black"} style={{fontSize:size*.84}}>
    {(white?WHITE_PIECES:BLACK_PIECES)[piece.type]}
  </span>;
}
const BOARD_STYLE:ChessBoardStyle={
  "--light-square":"#e8dcc1","--dark-square":"#718096",
  "--selected-light":"#f0d87a","--selected-dark":"#b2c56d",
  "--highlight-light":"#c4d9a8","--highlight-dark":"#8ca86d",
  "--check-light":"#e9a0a0","--check-dark":"#c56b76",
  "--coord-light-text":"#526174","--coord-dark-text":"#f7f1e3",
  "--focus-cursor":"#f8dd87"
};

const SAMPLE_PGN=`[Event "Limitless replay example"]
[White "White"]
[Black "Black"]
[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 *
`;

export default function PgnReplay(){
  const [source,setSource]=useState("");
  const [parsed,setParsed]=useState<ChessPgnGame|null>(null);
  const [ply,setPly]=useState(0);
  const [error,setError]=useState("");
  const [announcement,setAnnouncement]=useState("Paste a PGN or choose a .pgn file to replay it.");

  function loadPgn(value=source){
    try{
      const next=parsePgnGame(value);
      setParsed(next);
      setPly(0);
      setError("");
      const white=next.headers.White||"White";
      const black=next.headers.Black||"Black";
      setAnnouncement("Loaded "+white+" versus "+black+". "+next.plyCount+" half-moves available.");
    }catch(reason){
      setParsed(null);
      setPly(0);
      setError(reason instanceof Error?reason.message:"The PGN could not be imported.");
      setAnnouncement("PGN import failed.");
    }
  }

  async function loadFile(file:File|undefined){
    if(!file)return;
    if(file.size>MAX_PGN_CHARACTERS){
      setError("This PGN is too large to import (maximum 1 MB of text).");
      return;
    }
    try{
      const text=await file.text();
      setSource(text);
      loadPgn(text);
    }catch{
      setError("The selected file could not be read.");
    }
  }

  const replay=useMemo(()=>{
    if(!parsed)return null;
    const game=new Chess(parsed.initialFen);
    for(const move of parsed.moves.slice(0,ply)){
      game.move({
        from:move.from as Square,
        to:move.to as Square,
        ...(move.promotion?{promotion:move.promotion as "q"|"r"|"b"|"n"}:{})
      });
    }
    return game;
  },[parsed,ply]);
  const projection=replay?projectBoard(replay):null;
  const currentMove=parsed&&ply>0?parsed.moves[ply-1]:null;
  const white=parsed?.headers.White||"White";
  const black=parsed?.headers.Black||"Black";
  const result=parsed?.result||"*";

  return <section className="pgn-replay" aria-labelledby="pgn-replay-title">
    <div className="pgn-replay-heading">
      <div><div className="side-card-eyebrow">GAME REVIEW</div><h1 id="pgn-replay-title">Replay a chess game</h1>
        <p>Import one standard-chess PGN. Step through every legal position without changing the source game.</p></div>
    </div>
    {!parsed&&<section className="side-card pgn-import-card" aria-label="Import PGN">
      <label htmlFor="pgn-source">Paste a PGN game</label>
      <textarea id="pgn-source" value={source} onChange={event=>setSource(event.target.value)} rows={8} maxLength={MAX_PGN_CHARACTERS} placeholder={'[Event "Casual game"]\n[White "Player 1"]\n[Black "Player 2"]\n[Result "*"]\n\n1. e4 e5 2. Nf3 Nc6 *'} spellCheck={false}/>
      <div className="pgn-import-actions">
        <button className="primary-action" type="button" disabled={!source.trim()} onClick={()=>loadPgn()}>Load game</button>
        <button type="button" onClick={()=>{setSource(SAMPLE_PGN);loadPgn(SAMPLE_PGN);}}>Load example</button>
        <input id="pgn-file" type="file" accept=".pgn,.txt,text/plain" onChange={event=>void loadFile(event.currentTarget.files?.[0])}/>
        <label className="pgn-file-label" htmlFor="pgn-file">Choose PGN file</label>
      </div>
      {error&&<p className="pgn-error" role="alert">{error}</p>}
      <p className="rules-note">One game per import · standard chess only · maximum 1 MB and 2,000 half-moves · processed locally in this browser.</p>
    </section>}
    {parsed&&replay&&projection&&<div className="pgn-review-grid">
      <section className="board-card pgn-board-card" aria-label="PGN replay board">
        <div className="board-topline"><span>{white} vs {black}</span><span className="board-turn">{replay.isCheckmate()?"CHECKMATE":replay.isCheck()?"CHECK":replay.turn()==="w"?"WHITE TO MOVE":"BLACK TO MOVE"}</span></div>
        <div className="board-frame">
          <div className="board-rank-labels" aria-hidden="true">{[8,7,6,5,4,3,2,1].map(rank=><span key={rank}>{rank}</span>)}</div>
          <div className="board-surface"><ChessBoard
            key={parsed.initialFen}
            position={projection.position}
            validMoves={projection.validMoves}
            turnColor={projection.turnColor}
            lastMove={projection.lastMove}
            check={projection.check}
            gameEndOverlay={projection.gameEndOverlay}
            onMove={()=>{}}
            orientation="white"
            whiteMovable={false}
            blackMovable={false}
            enablePremoves={false}
            enableAnimations={false}
            showCoordinates={false}
            renderPiece={renderPiece}
            style={BOARD_STYLE}
            className="limitless-chess-board"
          /></div>
          <div className="board-file-labels" aria-hidden="true">{["a","b","c","d","e","f","g","h"].map(file=><span key={file}>{file}</span>)}</div>
        </div>
        <p className="board-instruction">Read-only replay · position {ply} of {parsed.plyCount}</p>
        <div className="pgn-navigation" aria-label="Replay controls">
          <button type="button" onClick={()=>setPly(0)} disabled={ply===0} aria-label="Go to start">|◀</button>
          <button type="button" onClick={()=>setPly(value=>Math.max(0,value-1))} disabled={ply===0} aria-label="Previous move">◀</button>
          <span>{currentMove?Math.ceil(ply/2)+(currentMove.color==="w"?".":"...")+" "+currentMove.san:"Starting position"}</span>
          <button type="button" onClick={()=>setPly(value=>Math.min(parsed.plyCount,value+1))} disabled={ply===parsed.plyCount} aria-label="Next move">▶</button>
          <button type="button" onClick={()=>setPly(parsed.plyCount)} disabled={ply===parsed.plyCount} aria-label="Go to end">▶|</button>
        </div>
        <input className="pgn-ply-slider" aria-label="Replay move" type="range" min={0} max={parsed.plyCount} value={ply} onChange={event=>setPly(Number(event.target.value))}/>
        <p className="pgn-announcement" role="status" aria-live="polite" aria-atomic="true">{currentMove?announcement+" Current move: "+currentMove.san+".":"Starting position. "+parsed.plyCount+" half-moves available."}</p>
      </section>
      <aside className="pgn-details">
        <section className="side-card">
          <div className="side-card-eyebrow">GAME</div>
          <h2>{white} – {black}</h2>
          <div className="attempt-row"><span>Result</span><strong>{result}</strong></div>
          {parsed.headers.Event&&<div className="attempt-row"><span>Event</span><strong>{parsed.headers.Event}</strong></div>}
          {parsed.headers.Date&&<div className="attempt-row"><span>Date</span><strong>{parsed.headers.Date}</strong></div>}
          <div className="attempt-row"><span>Moves</span><strong>{parsed.moveCount}</strong></div>
          <div className="attempt-row"><span>Final position</span><strong>{parsed.finalStatus}</strong></div>
          <button className="secondary-history-action" type="button" onClick={()=>{setParsed(null);setPly(0);setError("");setAnnouncement("Import another game.");}}>Import another game</button>
        </section>
        <section className="side-card pgn-move-card">
          <div className="side-card-eyebrow">MOVE LIST</div>
          <h2>Game notation</h2>
          <div className="pgn-move-list" aria-label="Game moves">
            <button type="button" className={ply===0?"is-current":""} aria-current={ply===0?"step":undefined} onClick={()=>setPly(0)}>Start</button>
            {parsed.moves.map(move=><button type="button" key={move.ply} className={ply===move.ply?"is-current":""} onClick={()=>setPly(move.ply)} aria-label={"Go to move "+move.ply} aria-current={ply===move.ply?"step":undefined}>
              <span>{Math.ceil(move.ply/2)}{move.color==="w"?".":"..."}</span>{move.san}
            </button>)}
          </div>
        </section>
      </aside>
    </div>}
  </section>;
}
