"use client";
import {useEffect,useRef,useState} from "react";
import {Chess} from "chess.js";
import {ChessBoard,Color,PieceType,type BoardMove,type ChessBoardStyle,type Piece} from "react-shahmat";
import {applyMoveIntent,projectBoard} from "./adapter";
import {CHESS_PUZZLES,CHESS_PUZZLE_SET_VERSION} from "./puzzle";
import {buildChessAnalytics,createChessEventStore,summariseChessSession,type ChessAttemptEvent,type ChessEventStore,type ChessEventStoreStatus,type ChessTrainingEvent} from "./events";
import PgnReplay from "./PgnReplay";
import LichessPuzzleTraining, {type LichessAttemptPayload} from "./LichessPuzzleTraining";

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
  const [viewMode,setViewMode]=useState<"train"|"replay"|"lichess">("train");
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
  const [events,setEvents]=useState<ChessTrainingEvent[]>(()=>{
    const occurredAt=Date.now();
    return [
      {type:"session-started",occurredAt,elapsedMs:0},
      {type:"puzzle-started",puzzleId:CHESS_PUZZLES[0].id,occurredAt,elapsedMs:0}
    ];
  });
  const sessionStartedAt=useRef(performance.now());
  const puzzleStartedAt=useRef(performance.now());
  const [sessionComplete,setSessionComplete]=useState(false);
  const sessionSummary=summariseChessSession(events);
  const [storedEvents,setStoredEvents]=useState<ChessAttemptEvent[]>([]);
  const [storageStatus,setStorageStatus]=useState<ChessEventStoreStatus>("unloaded");
  const [storagePending,setStoragePending]=useState(false);
  const eventStoreRef=useRef<ChessEventStore|null>(null);
  const sessionIdRef=useRef("");
  const puzzleStartedAtEpoch=useRef(Date.now());
  const attemptNumbersRef=useRef<Record<string,number>>({});
  const hintsUsedRef=useRef<Record<string,number>>({});
  const solutionShownRef=useRef<Record<string,boolean>>({});
  const unsavedAttemptsRef=useRef<ChessAttemptEvent[]>([]);
  const analytics=buildChessAnalytics(storedEvents);
  function rebuildAttemptNumbers(saved:readonly ChessAttemptEvent[],unsaved:readonly ChessAttemptEvent[]=unsavedAttemptsRef.current){
    const sessionId=ensureSessionId();
    const counts:Record<string,number>={};
    for(const event of [...saved,...unsaved]){
      if(event.sessionId!==sessionId)continue;
      counts[event.puzzleId]=Math.max(counts[event.puzzleId]??0,event.attemptNumber);
    }
    attemptNumbersRef.current=counts;
  }
  function ensureEventStore(){
    if(!eventStoreRef.current)eventStoreRef.current=createChessEventStore(window.localStorage);
    const store=eventStoreRef.current;
    const snapshot=store.snapshot().status==="unloaded"?store.load():store.snapshot();
    setStoredEvents(snapshot.events);
    setStorageStatus(snapshot.status);
    setStoragePending(snapshot.pending||unsavedAttemptsRef.current.length>0);
    rebuildAttemptNumbers(snapshot.events);
    return store;
  }
  useEffect(()=>{
    try{
      ensureEventStore();
    }catch{
      setStorageStatus("read-failed");
    }
  },[]);
  function ensureSessionId(){
    if(!sessionIdRef.current){
      sessionIdRef.current=window.crypto?.randomUUID?.()
        ??("session-"+Date.now()+"-"+Math.random().toString(36).slice(2));
    }
    return sessionIdRef.current;
  }
  function saveAttempt(event:ChessAttemptEvent){
    try{
      const store=ensureEventStore();
      const snapshot=store.append(event);
      if(!snapshot.events.some((item)=>item.id===event.id)
        &&!unsavedAttemptsRef.current.some((item)=>item.id===event.id)){
        unsavedAttemptsRef.current=[...unsavedAttemptsRef.current,event];
      }
      setStoredEvents(snapshot.events);
      setStorageStatus(snapshot.status);
      setStoragePending(snapshot.pending||unsavedAttemptsRef.current.length>0);
      rebuildAttemptNumbers(snapshot.events);
    }catch{
      if(!unsavedAttemptsRef.current.some((item)=>item.id===event.id)){
        unsavedAttemptsRef.current=[...unsavedAttemptsRef.current,event];
      }
      setStorageStatus("read-failed");
      setStoragePending(true);
      rebuildAttemptNumbers(storedEvents);
    }
  }
  function saveLichessAttempt(input:LichessAttemptPayload){
    if(input.skillIds.length===0)return;
    const attemptNumber=(attemptNumbersRef.current[input.puzzleId]??0)+1;
    attemptNumbersRef.current[input.puzzleId]=attemptNumber;
    const sessionId=ensureSessionId();
    saveAttempt({
      schemaVersion:1,
      id:sessionId+":"+input.puzzleId+":"+attemptNumber,
      sessionId,
      puzzleId:input.puzzleId,
      puzzleSetVersion:input.puzzleSetVersion,
      source:"lichess",
      fen:input.fen,
      skillIds:[...input.skillIds],
      attemptNumber,
      moveUci:input.moveUci,
      san:input.san,
      candidateMoves:[...input.candidateMoves],
      correct:input.correct,
      startedAt:input.startedAt,
      occurredAt:input.occurredAt,
      elapsedMs:input.elapsedMs,
      hintsUsed:input.hintsUsed,
      solutionShown:input.solutionShown,
      mode:"practice"
    });
    recordEvent({
      type:"move-attempted",puzzleId:input.puzzleId,
      from:input.from,to:input.to,san:input.san,correct:input.correct,
      occurredAt:input.occurredAt,elapsedMs:input.elapsedMs
    });
  }

  function retryAttemptSave(){
    try{
      const store=eventStoreRef.current??createChessEventStore(window.localStorage);
      eventStoreRef.current=store;
      let snapshot=store.snapshot();
      if(snapshot.status==="unloaded"||snapshot.status==="read-failed")snapshot=store.load();
      if(snapshot.status==="write-failed"){
        store.retry();
        snapshot=store.snapshot();
      }
      if(snapshot.status==="available"&&unsavedAttemptsRef.current.length){
        const remaining:ChessAttemptEvent[]=[];
        for(let index=0;index<unsavedAttemptsRef.current.length;index++){
          const event=unsavedAttemptsRef.current[index];
          snapshot=store.append(event);
          const accepted=snapshot.events.some((item)=>item.id===event.id);
          if(!accepted){
            remaining.push(...unsavedAttemptsRef.current.slice(index));
            break;
          }
          if(snapshot.status==="conflict"||snapshot.status==="invalid"||snapshot.status==="unsupported"
            ||snapshot.status==="read-failed"||snapshot.status==="limit-reached"){
            remaining.push(...unsavedAttemptsRef.current.slice(index+1));
            break;
          }
        }
        unsavedAttemptsRef.current=remaining;
      }
      setStoredEvents(snapshot.events);
      setStorageStatus(snapshot.status);
      setStoragePending(snapshot.pending||unsavedAttemptsRef.current.length>0);
      rebuildAttemptNumbers(snapshot.events);
    }catch{
      setStorageStatus("read-failed");
      setStoragePending(true);
    }
  }
  function clearAttemptHistory(){
    if(!window.confirm("Clear all Chess attempt history from this browser, including unsaved attempts? Export a copy first if you need to keep it."))return;
    try{
      if(!eventStoreRef.current){
        eventStoreRef.current=createChessEventStore(window.localStorage);
        eventStoreRef.current.load();
      }
      const snapshot=eventStoreRef.current.clear();
      setStoredEvents(snapshot.events);
      setStorageStatus(snapshot.status);
      setStoragePending(snapshot.pending);
      if(snapshot.status==="available"&&!snapshot.pending){
        unsavedAttemptsRef.current=[];
        attemptNumbersRef.current={};
      }
    }catch{
      setStorageStatus("read-failed");
      setStoragePending(true);
    }
  }
  function exportAttemptHistory(){
    try{
      const data=eventStoreRef.current?.export()
        ??JSON.stringify({schemaVersion:1,events:storedEvents},null,2);
      let exportData=data;
      if(unsavedAttemptsRef.current.length){
        try{
          const parsed=JSON.parse(data) as {schemaVersion?:number;events?:ChessAttemptEvent[]};
          if(parsed.schemaVersion===1&&Array.isArray(parsed.events)){
            exportData=JSON.stringify({
              ...parsed,
              schemaVersion:1,
              events:[...parsed.events,...unsavedAttemptsRef.current]
            },null,2);
          }else{
            exportData=JSON.stringify({
              schemaVersion:1,
              events:unsavedAttemptsRef.current,
              preservedRecord:data
            },null,2);
          }
        }catch{
          exportData=JSON.stringify({
            schemaVersion:1,
            events:unsavedAttemptsRef.current,
            preservedRecord:data
          },null,2);
        }
      }
      const url=URL.createObjectURL(new Blob([exportData],{type:"application/json"}));
      const anchor=document.createElement("a");
      anchor.href=url;
      anchor.download="limitless-chess-attempt-history.json";
      anchor.click();
      window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch{
      setStorageStatus("read-failed");
    }
  }
  function recordEvent(event:ChessTrainingEvent){
    setEvents(current=>[...current,event]);
  }
  function elapsedSince(startedAt:number){
    return Math.max(0,Math.round(performance.now()-startedAt));
  }
  const projection=projectBoard(game);
  const history=game.history();
  const solvedCount=puzzleIndex+(solved?1:0);
  const isLastPuzzle=puzzleIndex===CHESS_PUZZLES.length-1;

  function handleMove(intent:BoardMove){
    if(solved||failed)return;
    try{
      try{ensureEventStore();}catch{setStorageStatus("read-failed");}
      const candidateMoves=game.moves({verbose:true})
        .map(candidate=>candidate.from+candidate.to+(candidate.promotion??""))
        .sort();
      const move=applyMoveIntent(game,intent);
      setAttempts(value=>value+1);
      const isSolution=move.from===puzzle.solution.move.from
        &&move.to===puzzle.solution.move.to
        &&move.san===puzzle.solution.san
        &&game.isCheckmate();
      const occurredAt=Date.now();
      const elapsedMs=elapsedSince(puzzleStartedAt.current);
      recordEvent({
        type:"move-attempted",puzzleId:puzzle.id,from:move.from,to:move.to,
        san:move.san,correct:isSolution,occurredAt,elapsedMs
      });
      const attemptNumber=(attemptNumbersRef.current[puzzle.id]??0)+1;
      attemptNumbersRef.current[puzzle.id]=attemptNumber;
      saveAttempt({
        schemaVersion:1,
        id:ensureSessionId()+":"+puzzle.id+":"+attemptNumber,
        sessionId:ensureSessionId(),
        puzzleId:puzzle.id,
        puzzleSetVersion:CHESS_PUZZLE_SET_VERSION,
        source:"curated",
        fen:puzzle.fen,
        skillIds:[...puzzle.skillIds],
        attemptNumber,
        moveUci:move.from+move.to+(move.promotion??""),
        san:move.san,
        candidateMoves,
        correct:isSolution,
        startedAt:puzzleStartedAtEpoch.current,
        occurredAt,
        elapsedMs,
        hintsUsed:hintsUsedRef.current[puzzle.id]??0,
        solutionShown:solutionShownRef.current[puzzle.id]??false,
        mode:"practice"
      });
      if(isSolution){
        setSolved(true);
        setFeedback("Puzzle solved — "+move.san+" is checkmate.");
        if(isLastPuzzle){
          recordEvent({
            type:"session-completed",occurredAt:Date.now(),
            elapsedMs:elapsedSince(sessionStartedAt.current)
          });
          setSessionComplete(true);
        }
      }else{
        setFailed(true);
        setFeedback("Not solved. The position is locked; reset the puzzle to try again.");
      }
      setRevision(value=>value+1);
    }catch{
      recordEvent({
        type:"move-rejected",puzzleId:puzzle.id,from:intent.from,to:intent.to,
        occurredAt:Date.now(),elapsedMs:elapsedSince(puzzleStartedAt.current)
      });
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
    recordEvent({
      type:"puzzle-reset",puzzleId:puzzle.id,occurredAt:Date.now(),
      elapsedMs:elapsedSince(puzzleStartedAt.current)
    });
    puzzleStartedAt.current=performance.now();
    puzzleStartedAtEpoch.current=Date.now();
    hintsUsedRef.current[puzzle.id]=0;
    solutionShownRef.current[puzzle.id]=false;
    setSessionComplete(false);
    gameRef.current=new Chess(puzzle.fen);
    clearPuzzleState(puzzle.instruction);
  }

  function nextPuzzle(){
    if(!solved||isLastPuzzle)return;
    const nextIndex=puzzleIndex+1;
    gameRef.current=new Chess(CHESS_PUZZLES[nextIndex].fen);
    puzzleStartedAt.current=performance.now();
    puzzleStartedAtEpoch.current=Date.now();
    hintsUsedRef.current[CHESS_PUZZLES[nextIndex].id]=0;
    solutionShownRef.current[CHESS_PUZZLES[nextIndex].id]=false;
    recordEvent({
      type:"puzzle-started",puzzleId:CHESS_PUZZLES[nextIndex].id,
      occurredAt:Date.now(),elapsedMs:elapsedSince(sessionStartedAt.current)
    });
    setPuzzleIndex(nextIndex);
    clearPuzzleState(CHESS_PUZZLES[nextIndex].instruction);
  }

  function restartSession(){
    const occurredAt=Date.now();
    sessionStartedAt.current=performance.now();
    puzzleStartedAt.current=sessionStartedAt.current;
    puzzleStartedAtEpoch.current=occurredAt;
    sessionIdRef.current="";
    hintsUsedRef.current={};
    solutionShownRef.current={};
    setEvents([
      {type:"session-started",occurredAt,elapsedMs:0},
      {type:"puzzle-started",puzzleId:CHESS_PUZZLES[0].id,occurredAt,elapsedMs:0}
    ]);
    setSessionComplete(false);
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
      <nav className="chess-mode-switch" aria-label="Chess activities">
        <button type="button" className={viewMode==="train"?"is-active":""} aria-pressed={viewMode==="train"} onClick={()=>setViewMode("train")}>Puzzle training</button>
        <button type="button" className={viewMode==="replay"?"is-active":""} aria-pressed={viewMode==="replay"} onClick={()=>setViewMode("replay")}>Replay a game</button>
        <button type="button" className={viewMode==="lichess"?"is-active":""} aria-pressed={viewMode==="lichess"} onClick={()=>setViewMode("lichess")}>Lichess puzzles</button>
      </nav>
      {viewMode==="replay"?<PgnReplay/>:viewMode==="lichess"?<LichessPuzzleTraining onAttempt={saveLichessAttempt} savedAttempts={storedEvents.length} storageStatus={storageStatus} storagePending={storagePending}/>:<>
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
              <button type="button" onClick={()=>{
                if(!hintVisible){
                  hintsUsedRef.current[puzzle.id]=(hintsUsedRef.current[puzzle.id]??0)+1;
                  recordEvent({type:"hint-revealed",puzzleId:puzzle.id,occurredAt:Date.now(),elapsedMs:elapsedSince(puzzleStartedAt.current)});
                }
                setHintVisible(!hintVisible);
              }} aria-expanded={hintVisible} aria-controls="chess-hint-panel">{hintVisible?"Hide hint":"Hint"}</button>
              <button type="button" onClick={()=>{
                if(!solutionVisible){
                  solutionShownRef.current[puzzle.id]=true;
                  recordEvent({type:"solution-revealed",puzzleId:puzzle.id,occurredAt:Date.now(),elapsedMs:elapsedSince(puzzleStartedAt.current)});
                }
                setSolutionVisible(!solutionVisible);
              }} aria-expanded={solutionVisible} aria-controls="chess-solution-panel">{solutionVisible?"Hide solution":"Show solution"}</button>
            </div>
            <p id="chess-hint-panel" className="hint-panel" hidden={!hintVisible}>{puzzle.hint}</p>
            <p id="chess-solution-panel" className="solution-panel" hidden={!solutionVisible}>{puzzle.solution.san} — {puzzle.solution.explanation}</p>
          </section>
          {sessionComplete&&sessionSummary.completed&&<section className="side-card session-recap" aria-labelledby="session-recap-title" aria-live="polite">
            <div className="side-card-eyebrow">SESSION RECAP</div>
            <h2 id="session-recap-title">Three puzzles completed</h2>
            <div className="attempt-row"><span>Legal moves attempted</span><strong>{sessionSummary.legalMoveAttempts}</strong></div>
            <div className="attempt-row"><span>Hints revealed</span><strong>{sessionSummary.hintsRevealed}</strong></div>
            <div className="attempt-row"><span>Solutions revealed</span><strong>{sessionSummary.solutionsRevealed}</strong></div>
            <div className="attempt-row"><span>Time</span><strong>{Math.floor(sessionSummary.elapsedMs/60000)}m {Math.floor(sessionSummary.elapsedMs%60000/1000)}s</strong></div>
            <ol className="move-history">{sessionSummary.puzzles.map((item,index)=><li key={item.puzzleId}>
              <span>Puzzle {index+1}</span><strong>{item.firstAttemptSolved?"Solved first try":item.solved?item.attempts+" attempts":"Not solved"}</strong>
            </li>)}</ol>
            <div className="attempt-row"><span>Saved attempts (all sessions)</span><strong>{analytics.totalAttempts}</strong></div>
            <div className="attempt-row"><span>Historical accuracy</span><strong>{analytics.totalAttempts?analytics.accuracyPercent+"%":"—"}</strong></div>
            <div className="attempt-row"><span>Review due</span><strong>{analytics.revisionQueue.length}</strong></div>
            <div className="attempt-row"><span>Skill evidence</span><strong>{analytics.mastery.length?analytics.mastery.filter(item=>item.status==="insufficient-data").length+" awaiting data":"Not assessed"}</strong></div>
            {storedEvents.slice(-5).reverse().map(event=><div className="attempt-row" key={event.id}>
              <span>{CHESS_PUZZLES.find(item=>item.id===event.puzzleId)?.title??event.puzzleId}</span>
              <strong>{event.correct?"Solved":"Missed"} · {event.san} · {(event.elapsedMs/1000).toFixed(1)}s</strong>
            </div>)}
            <p className="rules-note">The recap is session-scoped. Local history is available in the separate Attempt history panel.</p>
          </section>}
          <section className="side-card history-card">
            <div className="side-card-eyebrow">MOVE HISTORY</div>
            {history.length===0?<p className="empty-history">Your moves will appear here.</p>:
              <ol className="move-history">{history.map((san,index)=><li key={String(index)+"-"+san}>
                <span>{Math.floor(index/2)+1}{index%2===0?".":"..."}</span><strong>{san}</strong>
              </li>)}</ol>}
          </section>
          <section className="side-card local-history-card" aria-labelledby="local-history-title">
            <div className="side-card-eyebrow">LOCAL HISTORY</div>
            <h2 id="local-history-title">Attempt history</h2>
            <div className="attempt-row"><span>Saved attempts</span><strong>{storedEvents.length}</strong></div>
            <div className="attempt-row"><span>Historical accuracy</span><strong>{analytics.totalAttempts?analytics.accuracyPercent+"%":"—"}</strong></div>
            <div className="attempt-row"><span>Review due</span><strong>{analytics.revisionQueue.length}</strong></div>
            <div className="attempt-row"><span>Skill evidence</span><strong>{analytics.mastery.length?(analytics.mastery.some(item=>item.status==="insufficient-data")?"Insufficient evidence":"Assessment needed"):"Not assessed"}</strong></div>
            {storedEvents.slice(-5).reverse().map(event=><div className="attempt-row" key={event.id}>
              <span>{CHESS_PUZZLES.find(item=>item.id===event.puzzleId)?.title??event.puzzleId}</span>
              <strong>{event.correct?"Solved":"Missed"} · {event.san} · {(event.elapsedMs/1000).toFixed(1)}s</strong>
            </div>)}
            <p className="rules-note">Skill signals require five distinct puzzles per motif; this is not an Elo estimate.</p>
            <p className="rules-note">{storageStatus==="available"&&!storagePending?"Saved in this browser only. Nothing is uploaded or synced.":storageStatus==="limit-reached"?"Local history reached its safe storage limit. Export it, then clear it to resume saving.":storageStatus==="write-failed"||storageStatus==="conflict"||storagePending?"Some attempts are pending or conflicted. Export the history before closing this tab.":storageStatus==="invalid"||storageStatus==="unsupported"?"The existing record is protected and was not overwritten. Export it for recovery.":storageStatus==="read-failed"?"Browser storage could not be read. Attempts from this session remain available for export.":"Loading local attempt history."}</p>
            <div className="secondary-actions">
              <button type="button" onClick={exportAttemptHistory}>Export</button>
              <button type="button" disabled={storageStatus==="limit-reached"?false:storagePending||storageStatus!=="available"} onClick={clearAttemptHistory}>Clear history</button>
            </div>
            {(storageStatus==="write-failed"||(storageStatus==="read-failed"&&unsavedAttemptsRef.current.length>0))&&<button className="secondary-history-action" type="button" onClick={retryAttemptSave}>Retry save</button>}
          </section>
          <p className="rules-note">Legal moves, check state and game history are computed by chess.js. The board displays the position and collects move input.</p>
        </aside>
      </div>
      </>}
    </div>
  </main>;
}
