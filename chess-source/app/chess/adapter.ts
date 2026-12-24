import type {Chess,Square as ChessSquare} from "chess.js";
import type {BoardMove,GameEndOverlay,PlayerColor,ValidMovesMap} from "react-shahmat";

const PROMOTION_TO_CHESS={queen:"q",rook:"r",bishop:"b",knight:"n"} as const;
export interface BoardProjection {
  position:string;
  turnColor:PlayerColor;
  validMoves:ValidMovesMap;
  lastMove?:BoardMove;
  check?:string;
  gameEndOverlay?:GameEndOverlay;
}

/** Legal destinations are derived only from chess.js. */
export function buildValidMovesMap(game:Chess):ValidMovesMap {
  const moves=game.moves({verbose:true});
  const result:ValidMovesMap=new Map();
  for(const move of moves){
    const destinations=result.get(move.from)??[];
    if(!destinations.includes(move.to))destinations.push(move.to);
    result.set(move.from,destinations);
  }
  return result;
}

/** Revalidate intents against the current rules state; rendered maps may be stale. */
export function applyMoveIntent(game:Chess,intent:BoardMove) {
  const candidates=game.moves({verbose:true}).filter(
    move=>move.from===intent.from&&move.to===intent.to
  );
  if(candidates.length===0)throw new Error("Rejected a stale or illegal chess move.");
  const promotionRequired=candidates.some(move=>move.isPromotion());
  if(promotionRequired&&!intent.promotion)throw new Error("A promotion choice is required.");
  if(!promotionRequired&&intent.promotion)throw new Error("A promotion piece was supplied for a non-promotion move.");
  return game.move({
    from:intent.from as ChessSquare,
    to:intent.to as ChessSquare,
    ...(intent.promotion?{promotion:PROMOTION_TO_CHESS[intent.promotion]}:{})
  });
}

function promotionFromChess(symbol:string):BoardMove["promotion"] {
  switch(symbol){
    case "q":return "queen";
    case "r":return "rook";
    case "b":return "bishop";
    case "n":return "knight";
    default:return undefined;
  }
}

export function projectBoard(game:Chess):BoardProjection {
  const history=game.history({verbose:true});
  const last=history.at(-1);
  const checkedKing=game.isCheck()
    ?game.board().flat().find(piece=>piece?.type==="k"&&piece.color===game.turn())
    :undefined;
  let gameEndOverlay:GameEndOverlay|undefined;
  if(game.isCheckmate()){
    gameEndOverlay={type:"checkmate",winner:game.turn()==="w"?"black":"white"};
  }else if(game.isStalemate()){
    gameEndOverlay={type:"stalemate"};
  }else if(game.isDraw()){
    gameEndOverlay={type:"draw"};
  }
  const lastMove:BoardMove|undefined=last?{
    from:last.from,
    to:last.to,
    ...(last.promotion?{promotion:promotionFromChess(last.promotion)}:{})
  }:undefined;
  return {
    position:game.fen(),
    turnColor:game.turn()==="w"?"white":"black",
    validMoves:buildValidMovesMap(game),
    ...(lastMove?{lastMove}:{}),
    ...(checkedKing?.square?{check:checkedKing.square}:{}),
    ...(gameEndOverlay?{gameEndOverlay}:{})
  };
}
