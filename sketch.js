// Side Quest 3 (Dispatch) — Multi-level single-file version
// Levels = multiple calls: call1 -> call2 -> call3 -> ending (win/lose)
// Branching: each call has a choice, changing trust and narrative.
// Bonus: trust stat persists across levels and determines final ending.

let currentScreen = "start";
// Possible states: "start", "instr", "call1", "call2", "call3", "win", "lose"

let trust = 0;

// Track the last decision for story continuity
let lastChoice = ""; // "A" or "B"
let lastOutcomeNote = ""; // one-line consequence summary

function setup() {
  createCanvas(800, 700);
  textFont("sans-serif");
}

function draw() {
  if (currentScreen === "start") drawStart();
  else if (currentScreen === "instr") drawInstructions();
  else if (currentScreen === "call1") drawCall1();
  else if (currentScreen === "call2") drawCall2();
  else if (currentScreen === "call3") drawCall3();
  else if (currentScreen === "win") drawWin();
  else if (currentScreen === "lose") drawLose();
}

function mousePressed() {
  if (currentScreen === "start") startMousePressed();
  else if (currentScreen === "instr") instrMousePressed();
  else if (currentScreen === "call1") call1MousePressed();
  else if (currentScreen === "call2") call2MousePressed();
  else if (currentScreen === "call3") call3MousePressed();
  else if (currentScreen === "win") winMousePressed();
  else if (currentScreen === "lose") loseMousePressed();
}

function keyPressed() {
  if (currentScreen === "start") startKeyPressed();
  else if (currentScreen === "instr") instrKeyPressed();
  else if (currentScreen === "call1") call1KeyPressed();
  else if (currentScreen === "call2") call2KeyPressed();
  else if (currentScreen === "call3") call3KeyPressed();
  else if (currentScreen === "win") winKeyPressed();
  else if (currentScreen === "lose") loseKeyPressed();
}

// -------------------------
// Shared UI helpers
// -------------------------
function drawTopBar(title) {
  noStroke();
  fill(10, 12, 20);
  rect(0, 0, width, 70);

  fill(220);
  textAlign(LEFT, CENTER);
  textSize(18);
  text(title, 24, 35);

  // Trust HUD
  textAlign(RIGHT, CENTER);
  textSize(14);
  fill(170);
  text("Trust: " + trust, width - 24, 35);
}

function isHover(btn) {
  return (
    mouseX > btn.x - btn.w / 2 &&
    mouseX < btn.x + btn.w / 2 &&
    mouseY > btn.y - btn.h / 2 &&
    mouseY < btn.y + btn.h / 2
  );
}

function drawButton(btn, label) {
  const over = isHover(btn);
  rectMode(CENTER);
  noStroke();
  fill(over ? 80 : 50);
  rect(btn.x, btn.y, btn.w, btn.h, 14);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(16);
  text(label, btn.x, btn.y);
}

function drawPanel() {
  noStroke();
  fill(22, 28, 42);
  rect(40, 100, width - 80, 380, 18);
}

function resetGame() {
  trust = 0;
  lastChoice = "";
  lastOutcomeNote = "";
  currentScreen = "start";
}

function goToFinalOutcome() {
  // Simple rule: trust >= 1 => "win", else "lose"
  currentScreen = trust >= 1 ? "win" : "lose";
}

// -------------------------
// START SCREEN
// -------------------------
function drawStart() {
  background(15, 20, 30);
  drawTopBar("Dispatch Console");

  fill(240);
  textAlign(CENTER, CENTER);
  textSize(44);
  text("DISPATCH SHIFT", width / 2, 220);

  textSize(16);
  fill(190);
  text("Three calls. Your choices branch the story.", width / 2, 280);

  const startBtn = { x: width / 2, y: 420, w: 420, h: 70 };
  const instrBtn = { x: width / 2, y: 510, w: 420, h: 70 };

  drawButton(startBtn, "BEGIN SHIFT");
  drawButton(instrBtn, "BRIEFING");

  cursor(isHover(startBtn) || isHover(instrBtn) ? HAND : ARROW);
}

function startMousePressed() {
  const startBtn = { x: width / 2, y: 420, w: 420, h: 70 };
  const instrBtn = { x: width / 2, y: 510, w: 420, h: 70 };

  if (isHover(startBtn)) {
    trust = 0;
    lastChoice = "";
    lastOutcomeNote = "";
    currentScreen = "call1";
  } else if (isHover(instrBtn)) {
    currentScreen = "instr";
  }
}

function startKeyPressed() {
  if (key === " " || keyCode === ENTER) {
    trust = 0;
    lastChoice = "";
    lastOutcomeNote = "";
    currentScreen = "call1";
  }
}

// -------------------------
// BRIEFING
// -------------------------
function drawInstructions() {
  background(15, 20, 30);
  drawTopBar("Briefing");

  fill(240);
  textAlign(LEFT, TOP);

  textSize(22);
  text("Your role:", 60, 110);

  textSize(16);
  fill(210);
  text(
    "You are a dispatcher handling multiple calls.\n\n" +
      "Each call gives you limited information.\n" +
      "Your decisions change trust and affect outcomes.\n\n" +
      "Controls:\n" +
      "• Click a decision button\n" +
      "• Optional: press 1 or 2 to choose quickly\n\n" +
      "Press B or click BACK to return.",
    60,
    150,
  );

  const backBtn = { x: width / 2, y: 610, w: 360, h: 70 };
  drawButton(backBtn, "BACK");
  cursor(isHover(backBtn) ? HAND : ARROW);
}

function instrMousePressed() {
  const backBtn = { x: width / 2, y: 610, w: 360, h: 70 };
  if (isHover(backBtn)) currentScreen = "start";
}

function instrKeyPressed() {
  if (key === "b" || key === "B" || keyCode === ESCAPE) currentScreen = "start";
}

// -------------------------
// LEVEL 1 — CALL 1
// -------------------------
function drawCall1() {
  background(15, 20, 30);
  drawTopBar("Call 1 of 3 — Incoming Call");
  drawPanel();

  fill(240);
  textAlign(LEFT, TOP);
  textSize(22);
  text("Caller:", 70, 140);

  textSize(16);
  fill(215);
  text(
    "“Hi— I smell smoke… I think it’s coming from my neighbor’s unit.\n" +
      "They were coughing earlier. I knocked but nobody answered.”\n\n" +
      "You hear a faint alarm in the background.\n\n" +
      "What do you do?",
    70,
    180,
  );

  const aBtn = { x: width / 2, y: 540, w: 560, h: 70 };
  const bBtn = { x: width / 2, y: 620, w: 560, h: 70 };

  drawButton(aBtn, "Send Fire Unit immediately");
  drawButton(bBtn, "Ask for address + confirm details first");

  cursor(isHover(aBtn) || isHover(bBtn) ? HAND : ARROW);
}

function call1ChooseA() {
  lastChoice = "A";
  trust += 1;
  lastOutcomeNote = "You acted fast. Units were dispatched without delay.";
  currentScreen = "call2";
}

function call1ChooseB() {
  lastChoice = "B";
  trust -= 1;
  lastOutcomeNote =
    "You gathered details, but the caller stalled under stress.";
  currentScreen = "call2";
}

function call1MousePressed() {
  const aBtn = { x: width / 2, y: 540, w: 560, h: 70 };
  const bBtn = { x: width / 2, y: 620, w: 560, h: 70 };
  if (isHover(aBtn)) call1ChooseA();
  else if (isHover(bBtn)) call1ChooseB();
}

function call1KeyPressed() {
  if (key === "1") call1ChooseA();
  if (key === "2") call1ChooseB();
}

// -------------------------
// LEVEL 2 — CALL 2
// -------------------------
function drawCall2() {
  background(15, 20, 30);
  drawTopBar("Call 2 of 3 — Incoming Call");
  drawPanel();

  fill(240);
  textAlign(LEFT, TOP);

  textSize(14);
  fill(170);
  text("Last note: " + lastOutcomeNote, 70, 120);

  textSize(22);
  fill(240);
  text("Caller:", 70, 150);

  textSize(16);
  fill(215);
  text(
    "“My friend texted something weird. They said ‘I can’t do this anymore.’\n" +
      "They won’t answer my calls now.”\n\n" +
      "You don’t know if this is an emergency… but it might be.\n\n" +
      "What do you do?",
    70,
    190,
  );

  const aBtn = { x: width / 2, y: 540, w: 560, h: 70 };
  const bBtn = { x: width / 2, y: 620, w: 560, h: 70 };

  drawButton(aBtn, "Send a welfare check now");
  drawButton(bBtn, "Tell caller to wait + try again first");

  cursor(isHover(aBtn) || isHover(bBtn) ? HAND : ARROW);
}

function call2ChooseA() {
  lastChoice = "A";
  trust += 1;
  lastOutcomeNote = "You treated it seriously and escalated quickly.";
  currentScreen = "call3";
}

function call2ChooseB() {
  lastChoice = "B";
  trust -= 1;
  lastOutcomeNote = "You delayed action to avoid a false alarm.";
  currentScreen = "call3";
}

function call2MousePressed() {
  const aBtn = { x: width / 2, y: 540, w: 560, h: 70 };
  const bBtn = { x: width / 2, y: 620, w: 560, h: 70 };
  if (isHover(aBtn)) call2ChooseA();
  else if (isHover(bBtn)) call2ChooseB();
}

function call2KeyPressed() {
  if (key === "1") call2ChooseA();
  if (key === "2") call2ChooseB();
}

// -------------------------
// LEVEL 3 — CALL 3
// -------------------------
function drawCall3() {
  background(15, 20, 30);
  drawTopBar("Call 3 of 3 — Incoming Call");
  drawPanel();

  fill(240);
  textAlign(LEFT, TOP);

  textSize(14);
  fill(170);
  text("Last note: " + lastOutcomeNote, 70, 120);

  textSize(22);
  fill(240);
  text("Caller:", 70, 150);

  textSize(16);
  fill(215);
  text(
    "“There’s been a crash. Two cars. People are shouting.\n" +
      "I think someone is bleeding but I’m not sure.”\n\n" +
      "Traffic is loud. The caller is panicking.\n\n" +
      "What do you do?",
    70,
    190,
  );

  const aBtn = { x: width / 2, y: 540, w: 560, h: 70 };
  const bBtn = { x: width / 2, y: 620, w: 560, h: 70 };

  drawButton(aBtn, "Send EMS + police immediately");
  drawButton(bBtn, "Ask the caller to assess injuries first");

  cursor(isHover(aBtn) || isHover(bBtn) ? HAND : ARROW);
}

function call3ChooseA() {
  lastChoice = "A";
  trust += 1;
  lastOutcomeNote = "You prioritized response time over perfect info.";
  goToFinalOutcome();
}

function call3ChooseB() {
  lastChoice = "B";
  trust -= 1;
  lastOutcomeNote = "You tried to reduce uncertainty, but lost time.";
  goToFinalOutcome();
}

function call3MousePressed() {
  const aBtn = { x: width / 2, y: 540, w: 560, h: 70 };
  const bBtn = { x: width / 2, y: 620, w: 560, h: 70 };
  if (isHover(aBtn)) call3ChooseA();
  else if (isHover(bBtn)) call3ChooseB();
}

function call3KeyPressed() {
  if (key === "1") call3ChooseA();
  if (key === "2") call3ChooseB();
}

// -------------------------
// FINAL OUTCOMES
// -------------------------
function drawWin() {
  background(12, 30, 22);
  drawTopBar("Final Outcome");

  fill(240);
  textAlign(CENTER, CENTER);

  textSize(38);
  text("SHIFT RESULT: STRONG", width / 2, 200);

  textSize(18);
  fill(220);
  text(
    "Across multiple calls, you acted with urgency and care.\n" +
      "Your decisions kept situations from escalating.\n\n" +
      "Supervisor: “Good instincts under pressure.”",
    width / 2,
    320,
  );

  textSize(14);
  fill(170);
  text(
    "Final trust: " + trust + "  •  Last note: " + lastOutcomeNote,
    width / 2,
    460,
  );

  const againBtn = { x: width / 2, y: 580, w: 420, h: 70 };
  drawButton(againBtn, "RESTART");
  cursor(isHover(againBtn) ? HAND : ARROW);
}

function winMousePressed() {
  const againBtn = { x: width / 2, y: 580, w: 420, h: 70 };
  if (isHover(againBtn)) resetGame();
}

function winKeyPressed() {
  if (key === "r" || key === "R") resetGame();
}

function drawLose() {
  background(35, 14, 14);
  drawTopBar("Final Outcome");

  fill(240);
  textAlign(CENTER, CENTER);

  textSize(38);
  text("SHIFT RESULT: SHAKY", width / 2, 200);

  textSize(18);
  fill(220);
  text(
    "Across multiple calls, hesitation added risk.\n" +
      "Not every situation gave you time to be certain.\n\n" +
      "Supervisor: “Timing matters — act sooner with warning signs.”",
    width / 2,
    320,
  );

  textSize(14);
  fill(170);
  text(
    "Final trust: " + trust + "  •  Last note: " + lastOutcomeNote,
    width / 2,
    460,
  );

  const againBtn = { x: width / 2, y: 580, w: 420, h: 70 };
  drawButton(againBtn, "RESTART");
  cursor(isHover(againBtn) ? HAND : ARROW);
}

function loseMousePressed() {
  const againBtn = { x: width / 2, y: 580, w: 420, h: 70 };
  if (isHover(againBtn)) resetGame();
}

function loseKeyPressed() {
  if (key === "r" || key === "R") resetGame();
}
