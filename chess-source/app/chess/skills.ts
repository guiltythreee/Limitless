export const CHESS_SKILL_IDS=[
  "mate-in-one",
  "king-safety",
  "queen-coordination",
  "mating-pattern-recognition",
  "tactical-pattern-recognition",
  "candidate-move-generation",
  "forcing-move-identification",
  "calculation",
  "defensive-awareness",
  "pawn-promotion",
  "endgame-technique",
  "opening-knowledge",
  "strategic-planning",
  "positional-judgement",
  "pawn-structure",
  "piece-activity",
  "piece-coordination"
] as const;

export type ChessSkillId=typeof CHESS_SKILL_IDS[number];
export const LICHESS_THEME_MAP_VERSION="lichess-theme-map-v1";

const THEME_SKILLS:Readonly<Record<string,readonly ChessSkillId[]>>={
  mateIn1:["mate-in-one","mating-pattern-recognition","forcing-move-identification"],
  mateIn2:["mating-pattern-recognition","forcing-move-identification","calculation"],
  mateIn3:["mating-pattern-recognition","forcing-move-identification","calculation"],
  mateIn4:["mating-pattern-recognition","forcing-move-identification","calculation"],
  mateIn5:["mating-pattern-recognition","forcing-move-identification","calculation"],
  mate:["mating-pattern-recognition","forcing-move-identification"],
  backRankMate:["mating-pattern-recognition","king-safety"],
  anastasiaMate:["mating-pattern-recognition","king-safety"],
  arabianMate:["mating-pattern-recognition","king-safety"],
  balestraMate:["mating-pattern-recognition","piece-coordination"],
  blindSwineMate:["mating-pattern-recognition","piece-coordination"],
  bodenMate:["mating-pattern-recognition","piece-coordination"],
  cornerMate:["mating-pattern-recognition","king-safety"],
  doubleBishopMate:["mating-pattern-recognition","piece-coordination"],
  dovetailMate:["mating-pattern-recognition","king-safety"],
  epauletteMate:["mating-pattern-recognition","king-safety"],
  hookMate:["mating-pattern-recognition","king-safety"],
  killBoxMate:["mating-pattern-recognition","king-safety"],
  pillsburysMate:["mating-pattern-recognition","piece-coordination"],
  morphysMate:["mating-pattern-recognition","piece-coordination"],
  swallowstailMate:["mating-pattern-recognition","king-safety"],
  triangleMate:["mating-pattern-recognition","piece-coordination"],
  vukovicMate:["mating-pattern-recognition","piece-coordination"],
  operaMate:["mating-pattern-recognition","piece-coordination"],
  smotheredMate:["mating-pattern-recognition","king-safety"],
  fork:["tactical-pattern-recognition","forcing-move-identification"],
  pin:["tactical-pattern-recognition","forcing-move-identification"],
  skewer:["tactical-pattern-recognition","forcing-move-identification"],
  discoveredAttack:["tactical-pattern-recognition","forcing-move-identification"],
  enPassant:["tactical-pattern-recognition","candidate-move-generation"],
  discoveredCheck:["tactical-pattern-recognition","forcing-move-identification"],
  doubleCheck:["tactical-pattern-recognition","forcing-move-identification"],
  xRayAttack:["tactical-pattern-recognition","candidate-move-generation"],
  collinearMove:["tactical-pattern-recognition","candidate-move-generation"],
  hangingPiece:["tactical-pattern-recognition","candidate-move-generation"],
  trappedPiece:["tactical-pattern-recognition","candidate-move-generation"],
  capturingDefender:["tactical-pattern-recognition","calculation"],
  attraction:["calculation","forcing-move-identification"],
  clearance:["calculation","forcing-move-identification"],
  deflection:["calculation","forcing-move-identification"],
  interference:["calculation","forcing-move-identification"],
  intermezzo:["calculation","candidate-move-generation"],
  quietMove:["calculation","candidate-move-generation"],
  sacrifice:["calculation","forcing-move-identification"],
  defensiveMove:["defensive-awareness","candidate-move-generation"],
  exposedKing:["king-safety","tactical-pattern-recognition"],
  kingsideAttack:["king-safety","tactical-pattern-recognition"],
  queensideAttack:["king-safety","tactical-pattern-recognition"],
  attackingF2F7:["king-safety","tactical-pattern-recognition"],
  advancedPawn:["pawn-promotion","pawn-structure"],
  promotion:["pawn-promotion","endgame-technique"],
  underPromotion:["pawn-promotion","calculation"],
  castling:["king-safety"],
  zugzwang:["calculation","endgame-technique"],
  rookEndgame:["endgame-technique","piece-activity"],
  bishopEndgame:["endgame-technique","piece-activity"],
  pawnEndgame:["endgame-technique","pawn-structure"],
  knightEndgame:["endgame-technique","piece-activity"],
  queenEndgame:["endgame-technique","piece-activity"],
  queenRookEndgame:["endgame-technique","piece-activity"]
};

const CONTEXT_ONLY_THEMES=new Set([
  "opening","middlegame","endgame",
  "advantage","crushing","equality",
  "oneMove","short","long","veryLong",
  "master","masterVsMaster","superGM","mix","playerGames"
]);

/**
 * Map Lichess source tags to stable Limitless skill IDs. Phase, result,
 * length and provenance tags are kept as context, never treated as skills.
 * Unknown source tags are returned for review rather than silently discarded.
 */
export function mapLichessThemes(themes:readonly string[]){
  const skills=new Set<ChessSkillId>();
  const context=new Set<string>();
  const unmapped=new Set<string>();
  for(const theme of themes){
    const mapped=Object.prototype.hasOwnProperty.call(THEME_SKILLS,theme)?THEME_SKILLS[theme]:undefined;
    if(mapped){
      for(const skill of mapped)skills.add(skill);
    }else if(CONTEXT_ONLY_THEMES.has(theme)){
      context.add(theme);
    }else{
      unmapped.add(theme);
    }
  }
  return {
    version:LICHESS_THEME_MAP_VERSION,
    skillIds:[...skills].sort(),
    contextTags:[...context].sort(),
    unmappedThemes:[...unmapped].sort()
  };
}

export const LICHESS_THEME_MAPPINGS=THEME_SKILLS;
