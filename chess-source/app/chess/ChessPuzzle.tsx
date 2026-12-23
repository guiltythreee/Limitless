"use client";
import {useRef,useState} from "react";
import {Chess} from "chess.js";
import {ChessBoard,Color,PieceType,type BoardMove,type ChessBoardStyle,type Piece} from "react-shahmat";
import {applyMoveIntent,projectBoard} from "./adapter";
import {CHESS_PUZZLES} from "./puzzle";

const WHITE_PIECES:Record<PieceType,string>={
  [PieceType.Pawn]:"♙",[PieceType.Rook]:"♖",[PieceType.Knight]:"♘",
  [PieceType.Bishop]:"♗",[PieceType.Queen]:"♕",[PieceType.King]:"♔"
};
const BLACK_PIECES:Record<PieceType,string>={
  [PieceType.Pawn]:"♟",[PieceType.Rook]:"♜",[PieceType.Knight]:"♞",
  [PieceType.Bishop]:"♝",[PieceType.Queen]:"♛",[PieceType.King]:"♚"
};

function renderLimitlessPiece(piece:Piece,size:number){
  const white=piece.color===Color.White;
  return <span aria-hidden="true"
    className={white?"chess-piece chess-piece--white":"chess-piece chess-piece--black"}
    style={{fontSize:size*.84}}>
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

export default function ChessPuzzle(){
  const [puzzleIndex,setPuzzleIndex]=useState(0);
  const puzzle=CHESS_PUZZLES[puzzleIndex];
  const gameRef=useRef<Chess|null>(null);
  if(!gameRef.current)gameRef.current=new Chess(puzzle.fen);
  const game=gameRef.current;
  const [,setRevision]=useState(0);
  const [attempts,setAttempts]=useState(0);
  const [solved,setSolved]=useState(false);
  const [failed,setFailed]=useState(false);
  const [hintVisible,setHintVisible]=useState(false);
  const [solutionVisible,setSolutionVisible]=useState(false);
  const [feedback,setFeedback]=useState<string>(puzzle.instruction);
  const projection=projectBoard(game);
  const history=game.history();
  const solvedCount=puzzleIndex+(solved?1:0);
  const isLastPuzzle=puzzleIndex===CHESS_PUZZLES.length-1;

  function handleMove(intent:BoardMove){
    if(solved||failed)return;
    try{
      const move=applyMoveIntent(game,intent);
      setAttempts(value=>value+1);
      const isSolution=move.from===puzzle.solution.move.from
        &&move.to===puzzle.solution.move.to
        &&move.san===puzzle.solution.san
        &&game.isCheckmate();
      if(isSolution){
        setSolved(true);
        setFeedback("Puzzle solved — "+move.san+" is checkmate.");
      }else{
        setFailed(true);
        setFeedback("Not solved. The position is locked; reset the puzzle to try again.");
      }
      setRevision(value=>value+1);
    }catch{
      setFeedback("Move rejected. The current chess.js position no longer permits that move.");
    }
  }

  function clearPuzzleState(instruction:string){
    setAttempts(0);
    setSolved(false);
    setFailed(false);
    setHintVisible(false);
    setSolutionVisible(false);
    setFeedback(instruction);
    setRevision(value=>value+1);
  }

  function resetPuzzle(){
    gameRef.current=new Chess(puzzle.fen);
    clearPuzzleState(puzzle.instruction);
  }

  function nextPuzzle(){
    if(!solved||isLastPuzzle)return;
    const nextIndex=puzzleIndex+1;
    gameRef.current=new Chess(CHESS_PUZZLES[nextIndex].fen);
    setPuzzleIndex(nextIndex);
    clearPuzzleState(CHESS_PUZZLES[nextIndex].instruction);
  }

  function restartSession(){
    gameRef.current=new Chess(CHESS_PUZZLES[0].fen);
    setPuzzleIndex(0);
    clearPuzzleState(CHESS_PUZZLES[0].instruction);
  }

  return <main className="chess-page">
    <div className="chess-shell">
      <header className="chess-header">
        <a className="chess-brand" href="/">LIMITLESS <span>CHESS</span></a>
        <div className="chess-header-meta"><span className="chess-live-dot" aria-hidden="true"/><span>TACTICAL TRAINING</span></div>
      </header>
      <section className="puzzle-heading" aria-labelledby="puzzle-title">
        <div className="puzzle-eyebrow">PUZZLE {String(puzzleIndex+1).padStart(3,"0")} <span>·</span> {puzzle.theme.toUpperCase()}</div>
        <h1 id="puzzle-title">{puzzle.title}</h1>
        <p>{puzzle.instruction}</p>
      </section>
      <div className="chess-workspace">
        <section className="board-card" aria-label="Chess puzzle board" aria-describedby="chess-board-instructions">
          <div className="board-topline">
            <span>WHITE TO MOVE</span>
            <span className="board-turn">{solved?"CHECKMATE":failed?"RESET TO RETRY":projection.turnColor==="white"?"YOUR MOVE":"POSITION LOCKED"}</span>
          </div>
          <div className="board-frame">
            <div className="board-rank-labels" aria-hidden="true">
              {[8,7,6,5,4,3,2,1].map(rank=><span key={rank}>{rank}</span>)}
            </div>
            <div className="board-surface">
              <ChessBoard
                key={puzzle.id}
                position={projection.position}
                validMoves={projection.validMoves}
                turnColor={projection.turnColor}
                lastMove={projection.lastMove}
                check={projection.check}
                gameEndOverlay={projection.gameEndOverlay}
                onMove={handleMove}
                orientation="white"
                whiteMovable={projection.turnColor==="white"&&!solved&&!failed}
                blackMovable={false}
                enablePremoves={false}
                enableAnimations
                showCoordinates={false}
                renderPiece={renderLimitlessPiece}
                style={BOARD_STYLE}
                className="limitless-chess-board"
              />
            </div>
            <div className="board-file-labels" aria-hidden="true">
              {["a","b","c","d","e","f","g","h"].map(file=><span key={file}>{file}</span>)}
            </div>
          </div>
          <p id="chess-board-instructions" className="board-instruction">Select a piece, then a destination. Dragging and keyboard navigation are supported.</p>
        </section>
        <aside className="puzzle-sidebar" aria-label="Puzzle controls and feedback">
          <section className="side-card puzzle-action-card">
            <div className="side-card-eyebrow">YOUR TASK</div>
            <h2>Find the forcing move</h2>
            <p>Look for a move that leaves the opposing king with no legal escape.</p>
            <div className="attempt-row"><span>Attempts</span><strong>{attempts}</strong></div>
            <div className="attempt-row"><span>Session solved</span><strong>{solvedCount}/{CHESS_PUZZLES.length}</strong></div>
            <div className={solved?"puzzle-feedback puzzle-feedback--success":"puzzle-feedback"} role="status" aria-live="polite" aria-atomic="true">{feedback}</div>
            <button className="primary-action" type="button" onClick={resetPuzzle}>Reset puzzle</button>
            {solved&&<button className="primary-action next-puzzle-action" type="button" onClick={isLastPuzzle?restartSession:nextPuzzle}>{isLastPuzzle?"Restart session":"Next puzzle"}</button>}
            <div className="secondary-actions">
              <button type="button" onClick={()=>setHintVisible(value=>!value)} aria-expanded={hintVisible} aria-controls="chess-hint-panel">{hintVisible?"Hide hint":"Hint"}</button>
              <button type="button" onClick={()=>setSolutionVisible(value=>!value)} aria-expanded={solutionVisible} aria-controls="chess-solution-panel">{solutionVisible?"Hide solution":"Show solution"}</button>
            </div>
            <p id="chess-hint-panel" className="hint-panel" hidden={!hintVisible}>{puzzle.hint}</p>
            <p id="chess-solution-panel" className="solution-panel" hidden={!solutionVisible}>{puzzle.solution.san} — {puzzle.solution.explanation}</p>
          </section>
          <section className="side-card history-card">
            <div className="side-card-eyebrow">MOVE HISTORY</div>
            {history.length===0?<p className="empty-history">Your moves will appear here.</p>:
              <ol className="move-history">{history.map((san,index)=><li key={String(index)+"-"+san}>
                <span>{Math.floor(index/2)+1}{index%2===0?".":"..."}</span><strong>{san}</strong>
              </li>)}</ol>}
          </section>
          <p className="rules-note">Legal moves, check state and game history are computed by chess.js. The board displays the position and collects move input.</p>
        </aside>
      </div>
    </div>
  </main>;
}
