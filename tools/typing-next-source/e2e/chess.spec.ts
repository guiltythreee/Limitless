import {expect,test} from "@playwright/test";
test("the learner can solve the first puzzle with pointer input",async({page})=>{
  await page.goto("/chess/");
  await expect(page).toHaveTitle(/Limitless Chess/);
  await expect(page.getByRole("heading",{name:"Mate in one"})).toBeVisible();
  const board=page.getByRole("group",{name:"Chess board"});
  const squares=board.getByRole("button",{name:/^[a-h][1-8](,|$)/});
  await expect(squares).toHaveCount(64);
  const accessibleSquareNames=await squares.evaluateAll(elements=>elements.map(element=>element.getAttribute("aria-label")));
  expect(new Set(accessibleSquareNames).size).toBe(64);
  await expect(board.getByRole("button",{name:"g6, white queen"})).toBeVisible();
  await expect(page.locator(".board-rank-labels")).toHaveAttribute("aria-hidden","true");
  await expect(page.locator(".board-rank-labels span")).toHaveText(["8","7","6","5","4","3","2","1"]);
  await expect(page.locator(".board-file-labels")).toHaveAttribute("aria-hidden","true");
  await expect(page.locator(".board-file-labels span")).toHaveText(["a","b","c","d","e","f","g","h"]);
  const feedback=page.getByRole("status");
  await expect(feedback).toHaveAttribute("aria-live","polite");
  await expect(feedback).toHaveAttribute("aria-atomic","true");
  const hintButton=page.locator('button[aria-controls="chess-hint-panel"]');
  await expect(hintButton).toHaveAttribute("aria-expanded","false");
  await expect(page.locator("#chess-hint-panel")).toBeHidden();
  await hintButton.click();
  await expect(hintButton).toHaveAttribute("aria-expanded","true");
  await expect(page.locator("#chess-hint-panel")).toBeVisible();
  await hintButton.click();
  const solutionButton=page.locator('button[aria-controls="chess-solution-panel"]');
  await solutionButton.click();
  await expect(solutionButton).toHaveAttribute("aria-expanded","true");
  await expect(page.locator("#chess-solution-panel")).toBeVisible();
  await solutionButton.click();
  await expect(board.getByRole("button",{name:"g7, black pawn"})).toBeVisible();
  await board.getByRole("button",{name:"g6, white queen"}).click();
  await board.getByRole("button",{name:"g7, black pawn"}).click();
  await expect(page.getByRole("status")).toContainText("Puzzle solved");
  const moveAnnouncement=board.locator('[aria-live="polite"]');
  await expect(moveAnnouncement).toHaveCount(1);
  await expect(moveAnnouncement).toContainText("from g6 to g7");
  await expect(page.getByText("Qxg7#",{exact:true})).toBeVisible();
});

test("keyboard navigation completes the first controlled puzzle",async({page})=>{
  await page.goto("/chess/");
  const board=page.getByRole("group",{name:"Chess board"});
  await board.focus();
  await page.keyboard.press("ArrowUp");
  const activeId=await board.getAttribute("aria-activedescendant");
  expect(activeId).toBeTruthy();
  const activeDescendant=board.locator("#"+activeId);
  await expect(activeDescendant).toHaveAttribute("role","button");
  const activeSquare=await activeDescendant.getAttribute("aria-label");
  expect(activeSquare).toMatch(/^[a-h][1-8]/);
  const file=activeSquare![0];
  const rank=Number(activeSquare![1]);
  const fileDelta="g".charCodeAt(0)-file.charCodeAt(0);
  const rankDelta=6-rank;
  for(let i=0;i<Math.abs(fileDelta);i+=1)await page.keyboard.press(fileDelta>0?"ArrowRight":"ArrowLeft");
  for(let i=0;i<Math.abs(rankDelta);i+=1)await page.keyboard.press(rankDelta>0?"ArrowUp":"ArrowDown");
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toContainText("Puzzle solved");
  const moveAnnouncement=board.locator('[aria-live="polite"]');
  await expect(moveAnnouncement).toContainText("from g6 to g7");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button",{name:"Reset puzzle"})).toBeFocused();
});

test("mobile touch input can solve the first controlled puzzle",async({browser})=>{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
    const page=await context.newPage();
    await page.goto("/chess/");
    const board=page.getByRole("group",{name:"Chess board"});
    await board.getByRole("button",{name:"g6, white queen"}).tap();
    await board.getByRole("button",{name:"g7, black pawn"}).tap();
    await expect(page.getByRole("status")).toContainText("Puzzle solved");
  }finally{await context.close();}
});

test("the learner can complete the full three-puzzle training set",async({page})=>{
  await page.goto("/chess/");
  const board=page.getByRole("group",{name:"Chess board"});
  const move=async(from:string,to:string)=>{
    await board.getByRole("button",{name:new RegExp("^"+from+",")}).click();
    await board.getByRole("button",{name:new RegExp("^"+to+"(,|$)")}).click();
    await expect(page.getByRole("status")).toContainText("Puzzle solved");
  };
  await move("g6","g7");
  await expect(page.locator(".attempt-row").nth(1)).toContainText("1/3");
  await page.getByRole("button",{name:"Next puzzle"}).click();
  await expect(page.getByRole("heading",{name:"Mate in one: protected queen"})).toBeVisible();
  await page.getByRole("button",{name:"Hint"}).click();
  await expect(page.locator("#chess-hint-panel")).toBeVisible();
  await page.getByRole("button",{name:"Hide hint"}).click();
  await move("b6","b8");
  await page.getByRole("button",{name:"Next puzzle"}).click();
  await expect(page.getByRole("heading",{name:"Mate in one: queen and king coordination"})).toBeVisible();
  await page.getByRole("button",{name:"Show solution"}).click();
  await expect(page.locator("#chess-solution-panel")).toBeVisible();
  await page.getByRole("button",{name:"Hide solution"}).click();
  await move("g5","g7");
  await expect(page.locator(".attempt-row").nth(1)).toContainText("3/3");
  await expect(page.getByRole("heading",{name:"Three puzzles completed"})).toBeVisible();
  const recap=page.locator(".session-recap");
  await expect(recap).toContainText("Legal moves attempted");
  await expect(recap).toContainText("Hints revealed");
  await expect(recap).toContainText("Solutions revealed");
  await expect(recap).toContainText("Solved first try");
  await page.getByRole("button",{name:"Reset puzzle"}).click();
  await expect(page.getByRole("heading",{name:"Three puzzles completed"})).toBeHidden();
  await board.getByRole("button",{name:"g5, white queen"}).click();
  await board.getByRole("button",{name:"g7"}).click();
  await expect(page.getByRole("heading",{name:"Three puzzles completed"})).toBeVisible();
  await expect(recap).toContainText("4");
  await page.getByRole("button",{name:"Restart session"}).click();
  await expect(page.getByRole("heading",{name:"Mate in one"})).toBeVisible();
  await expect(page.locator(".attempt-row").nth(1)).toContainText("0/3");
});

test("reset restores the current puzzle and clears its attempts",async({page})=>{
  await page.goto("/chess/");
  const board=page.getByRole("group",{name:"Chess board"});
  await board.getByRole("button",{name:"g6, white queen"}).click();
  await board.getByRole("button",{name:"g7, black pawn"}).click();
  await expect(page.getByRole("status")).toContainText("Puzzle solved");
  await page.getByRole("button",{name:"Reset puzzle"}).click();
  await expect(page.getByRole("status")).toContainText("White to move. Find the checkmate in one move.");
  await expect(page.locator(".attempt-row").first().locator("strong")).toHaveText("0");
  await expect(board.getByRole("button",{name:"g6, white queen"})).toBeVisible();
});

test("an incorrect legal move locks the puzzle until reset",async({page})=>{
  await page.goto("/chess/");
  const board=page.getByRole("group",{name:"Chess board"});
  // White is in check from the g7 pawn, so queen g6-f5 is illegal.
  // Use the legal king escape f6-e5 to exercise the failed-attempt lock.
  await board.getByRole("button",{name:"f6, white king"}).click();
  await board.getByRole("button",{name:"e5"}).click();
  await expect(page.getByRole("status")).toContainText("position is locked");
  await expect(page.locator(".board-turn")).toHaveText("RESET TO RETRY");
  await expect(board.getByRole("button",{name:"e5, white king"})).toBeVisible();

  // The board may still expose its squares for navigation, but it must not
  // accept another move until the learner explicitly resets the position.
  await board.getByRole("button",{name:"e5, white king"}).click();
  await board.getByRole("button",{name:"f6"}).click();
  await expect(board.getByRole("button",{name:"e5, white king"})).toBeVisible();
  await expect(board.getByRole("button",{name:/^f6(,|$)/})).toBeVisible();

  await page.getByRole("button",{name:"Reset puzzle"}).click();
  await expect(page.getByRole("status")).toContainText("White to move. Find the checkmate in one move.");
  await expect(board.getByRole("button",{name:"g6, white queen"})).toBeVisible();
  await expect(board.getByRole("button",{name:"f6, white king"})).toBeVisible();
  await expect(page.locator(".attempt-row").first().locator("strong")).toHaveText("0");
});

test("attempt history persists locally, exports and can be cleared",async({page})=>{
  await page.goto("/chess/");
  const board=page.getByRole("group",{name:"Chess board"});
  await board.getByRole("button",{name:"g6, white queen"}).click();
  await board.getByRole("button",{name:"g7, black pawn"}).click();
  const localHistory=page.locator(".local-history-card");
  await expect(localHistory.locator(".attempt-row").first().locator("strong")).toHaveText("1");

  await page.reload();
  await expect(localHistory.locator(".attempt-row").first().locator("strong")).toHaveText("1");
  await expect(localHistory).toContainText("Historical accuracy");
  await board.getByRole("button",{name:"g6, white queen"}).click();
  await board.getByRole("button",{name:"g7, black pawn"}).click();
  await expect(localHistory.locator(".attempt-row").first().locator("strong")).toHaveText("2");
  const persisted=await page.evaluate(()=>JSON.parse(localStorage.getItem("limitless.chess.events.v1")||"{}").events);
  expect(persisted.map((event:{attemptNumber:number})=>event.attemptNumber)).toEqual([1,1]);
  expect(new Set(persisted.map((event:{sessionId:string})=>event.sessionId)).size).toBe(2);
  const downloadPromise=page.waitForEvent("download");
  await localHistory.getByRole("button",{name:"Export"}).click();
  const download=await downloadPromise;
  expect(download.suggestedFilename()).toBe("limitless-chess-attempt-history.json");

  page.once("dialog",dialog=>dialog.accept());
  await localHistory.getByRole("button",{name:"Clear history"}).click();
  await expect(localHistory.locator(".attempt-row").first().locator("strong")).toHaveText("0");
});


test("the learner can import and navigate a local PGN replay",async({page})=>{
  await page.goto("/chess/");
  await page.getByRole("button",{name:"Replay a game"}).click();
  const source=page.getByRole("textbox",{name:"Paste a PGN game"});
  await page.getByRole("button",{name:"Load example"}).focus();
  await page.keyboard.press("Tab");
  await expect(page.locator("#pgn-file")).toBeFocused();
  await expect(page.locator(".pgn-file-label")).toHaveCSS("outline-style","solid");
  await source.fill(`[Event "Replay acceptance"]
[White "Ada"]
[Black "Turing"]
[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 *
`);
  await page.getByRole("button",{name:"Load game"}).click();
  await expect(page.getByRole("heading",{name:"Replay a chess game"})).toBeVisible();
  await expect(page.getByText("Ada – Turing",{exact:true})).toBeVisible();
  await expect(page.getByText("position 0 of 6")).toBeVisible();
  const board=page.getByRole("group",{name:"Chess board"});
  await expect(board.getByRole("button")).toHaveCount(64);
  await page.getByRole("button",{name:"Next move"}).click();
  await expect(page.getByText("position 1 of 6")).toBeVisible();
  await expect(page.getByText("1. e4",{exact:true})).toBeVisible();
  await expect(page.locator(".pgn-announcement")).toHaveAttribute("aria-live","polite");
  await expect(page.locator(".pgn-announcement")).toContainText("Current move: e4");
  await page.getByRole("button",{name:"Go to move 4"}).click();
  await expect(page.getByText("position 4 of 6")).toBeVisible();
  await expect(page.locator(".pgn-announcement")).toContainText("Current move: Nc6");
  await expect(page.getByRole("button",{name:"Go to move 4"})).toHaveClass(/is-current/);
  await expect(page.getByRole("button",{name:"Go to move 4"})).toHaveAttribute("aria-current","step");
  await page.getByRole("button",{name:"Go to end"}).click();
  await expect(page.getByText("position 6 of 6")).toBeVisible();
  await expect(page.getByRole("button",{name:"Next move"})).toBeDisabled();
  await page.getByRole("button",{name:"Import another game"}).click();
  await expect(page.getByRole("textbox",{name:"Paste a PGN game"})).toBeVisible();
});

test("PGN replay reports malformed input and supports local file import",async({page})=>{
  await page.goto("/chess/");
  await page.getByRole("button",{name:"Replay a game"}).click();
  const source=page.getByRole("textbox",{name:"Paste a PGN game"});
  await source.fill("1. e4 e5 2. NotAMove *");
  await page.getByRole("button",{name:"Load game"}).click();
  await expect(page.locator(".pgn-error")).toContainText("could not be replayed");
  await page.locator("#pgn-file").setInputFiles({
    name:"local-game.pgn",
    mimeType:"text/plain",
        buffer:Buffer.from(`[Event "File import"]
[White "Player A"]
[Black "Player B"]
[Result "*"]

1. d4 d5 *`)
  });
  await expect(page.getByText("Player A – Player B",{exact:true})).toBeVisible();
  await expect(page.getByText("position 0 of 2")).toBeVisible();
});


test("Lichess practice plays the full multi-move line and saves each learner move locally",async({page})=>{
  await page.goto("/chess/");
  await page.getByRole("button",{name:"Lichess puzzles"}).click();
  await expect(page.getByRole("heading",{name:"Tactical training"})).toBeVisible();
  await expect(page.locator(".board-topline")).toContainText("LICHESS PUZZLE gG41r");

  const board=page.locator(".board-surface").getByRole("group",{name:"Chess board"});
  await expect(board.getByRole("button",{name:"d7, black rook"})).toBeVisible();
  await expect(board.getByRole("button",{name:"b4, white bishop"})).toBeVisible();

  await board.getByRole("button",{name:"d7, black rook"}).click();
  await board.getByRole("button",{name:/^d1(,|$)/}).click();
  // The recorded white reply is applied automatically, without learner input.
  await expect(board.getByRole("button",{name:"d1, black rook"})).toBeVisible();
  await expect(board.getByRole("button",{name:"e1, white bishop"})).toBeVisible();
  await expect(page.locator(".move-history")).toContainText("Rd1+");
  await expect(page.locator(".move-history")).toContainText("Be1");

  await board.getByRole("button",{name:"d1, black rook"}).click();
  await board.getByRole("button",{name:/^e1, white bishop$/}).click();
  await expect(page.getByRole("status")).toContainText("Solved. The full recorded continuation is complete.");
  await expect(board.getByRole("button",{name:"e1, black rook"})).toBeVisible();
  await expect(page.locator(".move-history")).toContainText("Rxe1#");
  await expect(page.locator(".local-history-card")).toContainText("Saved Lichess moves");
  await expect(page.locator(".local-history-card .attempt-row").filter({hasText:"Saved Lichess moves"}).locator("strong")).toHaveText("2");

  const attempts=await page.evaluate(()=>JSON.parse(localStorage.getItem("limitless.chess.events.v1")||"{}").events);
  expect(attempts).toHaveLength(2);
  expect(attempts.map((event:{source:string})=>event.source)).toEqual(["lichess","lichess"]);
  expect(attempts.map((event:{moveUci:string})=>event.moveUci)).toEqual(["d7d1","d1e1"]);
  expect(attempts.map((event:{correct:boolean})=>event.correct)).toEqual([true,true]);
  expect(attempts.every((event:{skillIds:string[]})=>event.skillIds.length>0)).toBe(true);
  expect(attempts.every((event:{candidateMoves:string[]})=>event.candidateMoves.length>0)).toBe(true);
  expect(attempts[0].puzzleSetVersion).toContain("lichess-puzzles-2026-12-01-sample-v1");
});
