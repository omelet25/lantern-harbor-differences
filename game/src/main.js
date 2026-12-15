// Lantern Harbor — Twin Postcards.
// Six painted postcards, each printed twice with a handful of quiet
// changes. Click either twin where they differ; the brass finder does
// the same job from the keyboard.

import { SCENES, TOTAL_DIFFERENCES, sceneByIndex } from "./scenes-data.js";
import { paintScene, alteredSetFor } from "./scene-painters.js";
import { PANEL_W, PANEL_H, fillRound, disc, ellipse, line, paperLantern, starField, roundedRect } from "./paint-helpers.js";
import { createRun, guessAt, useHint, tickRun, remainingCount, starRating, formatClock } from "./game-state.js";
import { SoundSynth } from "./sound-synth.js";
import { attachInput, moveFinder } from "./input-controls.js";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const sound = new SoundSynth();

const PANEL_Y = 118;
const LEFT_X = 16;
const RIGHT_X = 656;
const FONT = "Georgia, 'Times New Roman', serif";

const game = {
  screen: "title", // title | playing | paused | clear | timeup | complete
  run: createRun(0),
  completed: new Map(), // sceneIndex -> stars
  totalScore: 0,
  finder: { x: 304, y: 280, visible: false },
  particles: [],
  popups: [],
  buttons: [],
  message: "Two postcards, printed twice. Something quietly changed.",
  frozenForShot: false,
  startedAt: performance.now(),
};

function nowMs() {
  return game.frozenForShot ? 1200 : performance.now() - game.startedAt;
}

function startScene(index) {
  game.run = createRun(index);
  game.screen = "playing";
  game.particles = [];
  game.popups = [];
  game.finder = { x: 304, y: 280, visible: false };
  const scene = game.run.scene;
  game.message = `${scene.title}: find ${scene.differences.length} differences before the light fades.`;
}

function panelGuess(panelX, panelY) {
  const run = game.run;
  const result = guessAt(run, panelX, panelY, nowMs());
  if (result.kind === "found") {
    sound.found(run.combo);
    burstAt(result.entry.x, result.entry.y);
    game.popups.push({ x: result.entry.x, y: result.entry.y - 34, text: `+${result.points}`, born: nowMs() });
    game.message = `Found — ${result.entry.label}. ${remainingCount(run)} to go.`;
    if (run.finished && run.won) onSceneWon();
  } else if (result.kind === "wrong") {
    sound.wrong();
    game.message = "Not there. Five seconds of light, gone.";
    if (run.finished && !run.won) onTimeUp();
  } else if (result.kind === "already") {
    game.message = "Already circled in brass and pink.";
  }
  return result;
}

function burstAt(x, y) {
  const colours = ["#ffd23f", "#ff2e88", "#ffffff", "#7bf1d3"];
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2;
    const speed = 40 + (i % 5) * 22;
    game.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 34,
      born: nowMs(),
      life: 750 + (i % 4) * 130,
      colour: colours[i % colours.length],
      size: 3 + (i % 3) * 1.6,
    });
  }
}

function onSceneWon() {
  const run = game.run;
  const stars = starRating(run);
  const previous = game.completed.get(run.sceneIndex) || 0;
  game.completed.set(run.sceneIndex, Math.max(previous, stars));
  game.totalScore += run.score;
  game.screen = "clear";
  sound.clear();
  game.message = `${run.scene.title} complete.`;
}

function onTimeUp() {
  game.screen = "timeup";
  sound.timeUp();
  game.message = "The light faded with differences still hiding.";
}

function spendHint() {
  if (game.screen !== "playing") return;
  const target = useHint(game.run, nowMs());
  if (target) {
    sound.hint();
    game.message = `A lantern glows near ${target.label}.`;
  } else {
    game.message = "No hints left in the lantern.";
  }
}

function togglePause() {
  if (game.screen === "playing") game.screen = "paused";
  else if (game.screen === "paused") game.screen = "playing";
}

// ---------- drawing ----------

function drawBackdrop() {
  const grad = ctx.createLinearGradient(0, 0, 0, 800);
  grad.addColorStop(0, "#16213f");
  grad.addColorStop(0.6, "#1d2a4d");
  grad.addColorStop(1, "#121a33");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 800);
  starField(ctx, 1234, 60, 800, "rgba(255,246,216,0.5)");
}

function drawButton(x, y, w, h, label, action, accent = false) {
  game.buttons.push({ x, y, w, h, action });
  fillRound(ctx, x, y, w, h, 14, accent ? "#e8a13a" : "#2b3a63");
  ctx.strokeStyle = accent ? "#ffd977" : "rgba(255,220,160,0.55)";
  ctx.lineWidth = 2;
  roundedRect(ctx, x, y, w, h, 14);
  ctx.stroke();
  ctx.fillStyle = accent ? "#2c1c08" : "#fff3e0";
  ctx.font = `bold 21px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
}

function drawHud() {
  const run = game.run;
  const scene = run.scene;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffd977";
  ctx.font = `bold 27px ${FONT}`;
  ctx.fillText("Lantern Harbor", 22, 30);
  ctx.fillStyle = "#e8eeff";
  ctx.font = `bold 24px ${FONT}`;
  ctx.fillText(`Scene ${run.sceneIndex + 1}/6 · ${scene.title}`, 22, 66);
  ctx.fillStyle = "#aebadd";
  ctx.font = `italic 18px ${FONT}`;
  ctx.fillText(`${scene.difficulty} · ${scene.subtitle}`, 22, 92);

  // The remaining counter: the biggest thing on the stage.
  const remaining = remainingCount(run);
  fillRound(ctx, 512, 8, 256, 92, 20, "#fff3e0");
  ctx.strokeStyle = "#e8a13a";
  ctx.lineWidth = 4;
  roundedRect(ctx, 512, 8, 256, 92, 20);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#8c2f45";
  ctx.font = `bold 62px ${FONT}`;
  ctx.fillText(String(remaining), 600, 50);
  ctx.fillStyle = "#5d4037";
  ctx.font = `bold 25px ${FONT}`;
  ctx.fillText(remaining === 1 ? "LEFT" : "LEFT", 688, 40);
  ctx.font = `18px ${FONT}`;
  ctx.fillText(`of ${scene.differences.length}`, 688, 68);
  // Progress dots under the counter.
  scene.differences.forEach((entry, i) => {
    const dx = 640 + (i - (scene.differences.length - 1) / 2) * 24;
    disc(ctx, dx, 88, 7, run.found.has(entry.id) ? "#ff2e88" : "#cbbfa8");
    if (run.found.has(entry.id)) disc(ctx, dx, 88, 3, "#ffffff");
  });

  ctx.textAlign = "right";
  ctx.fillStyle = run.timeLeft <= 30 && game.screen === "playing" ? "#ff8a7a" : "#fff3e0";
  ctx.font = `bold 44px ${FONT}`;
  ctx.fillText(formatClock(run.timeLeft), 1258, 38);
  ctx.fillStyle = "#e8eeff";
  ctx.font = `bold 21px ${FONT}`;
  ctx.fillText(`Score ${run.score}`, 1258, 74);
  ctx.fillStyle = "#aebadd";
  ctx.font = `19px ${FONT}`;
  const comboText = run.combo >= 2 ? ` · Combo ×${run.combo}` : "";
  ctx.fillText(`Misses ${run.misses}${comboText}`, 1258, 96);
  // Hint lanterns.
  for (let i = 0; i < scene.hints; i++) {
    paperLantern(ctx, 812 + i * 44, 38, 15, i < run.hintsLeft ? "#ffd977" : "#54617f", i < run.hintsLeft);
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#aebadd";
  ctx.font = `17px ${FONT}`;
  ctx.fillText("hints", 856, 92);

  // Timer bar.
  const fraction = Math.max(0, run.timeLeft / scene.timeLimit);
  fillRound(ctx, 16, 106, 1248, 7, 3, "rgba(255,255,255,0.16)");
  fillRound(ctx, 16, 106, 1248 * fraction, 7, 3, fraction < 0.18 ? "#ff5d5d" : fraction < 0.4 ? "#f4b942" : "#57cc99");
}

function drawFoundMarker(x, y, radius) {
  const ring = Math.max(30, Math.min(46, radius * 0.78));
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(x, y, ring, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#ff2e88";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, ring, 0, Math.PI * 2);
  ctx.stroke();
  disc(ctx, x + ring * 0.72, y - ring * 0.72, 13, "#ff2e88");
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + ring * 0.72 - 6, y - ring * 0.72);
  ctx.lineTo(x + ring * 0.72 - 1.5, y - ring * 0.72 + 5);
  ctx.lineTo(x + ring * 0.72 + 7, y - ring * 0.72 - 5);
  ctx.stroke();
}

function drawPanel(panelX, altered) {
  const run = game.run;
  ctx.save();
  roundedRect(ctx, panelX - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 16);
  ctx.fillStyle = "#f3e5c8";
  ctx.fill();
  ctx.strokeStyle = "#e8a13a";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  roundedRect(ctx, panelX, PANEL_Y, PANEL_W, PANEL_H, 12);
  ctx.clip();
  ctx.translate(panelX, PANEL_Y);
  paintScene(ctx, run.scene.id, altered ? alteredSetFor(run.scene) : new Set());

  // Hint glow.
  if (run.hintTarget && nowMs() < run.hintUntil) {
    const pulse = 0.5 + 0.5 * Math.sin(nowMs() / 180);
    const target = run.hintTarget;
    const grad = ctx.createRadialGradient(target.x, target.y, 4, target.x, target.y, 74);
    grad.addColorStop(0, "rgba(255,240,180,0.75)");
    grad.addColorStop(1, "rgba(255,240,180,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(target.x, target.y, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffd23f";
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(target.x, target.y, 44 + pulse * 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  for (const entry of run.scene.differences) {
    if (run.found.has(entry.id)) drawFoundMarker(entry.x, entry.y, entry.radius);
  }

  // Wrong-guess cross.
  const last = run.lastGuess;
  if (last && last.kind === "wrong" && nowMs() - last.at < 900) {
    const fade = 1 - (nowMs() - last.at) / 900;
    ctx.strokeStyle = `rgba(255,60,60,${fade})`;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(last.x - 18, last.y - 18);
    ctx.lineTo(last.x + 18, last.y + 18);
    ctx.moveTo(last.x + 18, last.y - 18);
    ctx.lineTo(last.x - 18, last.y + 18);
    ctx.stroke();
  }

  // Particles and score popups ride on both twins.
  for (const particle of game.particles) {
    const age = (nowMs() - particle.born) / 1000;
    if (age * 1000 > particle.life) continue;
    const px = particle.x + particle.vx * age;
    const py = particle.y + particle.vy * age + 130 * age * age;
    disc(ctx, px, py, particle.size, particle.colour);
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const popup of game.popups) {
    const age = nowMs() - popup.born;
    if (age > 1300) continue;
    ctx.font = `bold 34px ${FONT}`;
    ctx.strokeStyle = "rgba(40,20,40,0.85)";
    ctx.lineWidth = 6;
    const py = popup.y - age * 0.035;
    ctx.strokeText(popup.text, popup.x, py);
    ctx.fillStyle = "#ffd23f";
    ctx.fillText(popup.text, popup.x, py);
  }

  // Brass finder (keyboard crosshair).
  if (game.finder.visible && (game.screen === "playing" || game.screen === "paused")) {
    const { x, y } = game.finder;
    ctx.strokeStyle = altered ? "rgba(255,217,119,0.55)" : "#ffd977";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = altered ? "rgba(255,255,255,0.5)" : "#ffffff";
    ctx.lineWidth = 2.5;
    for (const [dx, dy] of [[-44, 0], [44, 0], [0, -44], [0, 44]]) {
      line(ctx, x + dx * 0.72, y + dy * 0.72, x + dx, y + dy, ctx.strokeStyle, 3);
    }
    disc(ctx, x, y, 4, "#ff2e88");
  }
  ctx.restore();
}

function drawFooter() {
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff3e0";
  ctx.font = `italic 21px ${FONT}`;
  ctx.fillText(game.message, 22, 712);
  ctx.fillStyle = "#93a5cf";
  ctx.font = `17px ${FONT}`;
  ctx.fillText("Click either picture · Arrows + Enter: brass finder · H hint · P pause · R restart · M sound", 22, 744);
  drawButton(852, 694, 118, 48, `Hint (H)`, () => spendHint(), game.run.hintsLeft > 0);
  drawButton(982, 694, 118, 48, game.screen === "paused" ? "Resume" : "Pause", () => togglePause());
  drawButton(1112, 694, 146, 48, "Postcards", () => { game.screen = "title"; });
  drawButton(852, 750, 118, 40, "Restart", () => startScene(game.run.sceneIndex));
  drawButton(982, 750, 118, 40, sound.muted ? "Sound off" : "Sound on", () => sound.toggleMute());
  ctx.textAlign = "right";
  ctx.fillStyle = "#93a5cf";
  ctx.font = `17px ${FONT}`;
  ctx.fillText(`Total score ${game.totalScore}`, 1258, 770);
}

function drawTitleScreen() {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  paperLantern(ctx, 120, 92, 30, "#e63946", true);
  paperLantern(ctx, 1160, 92, 30, "#1fb6a6", true);
  paperLantern(ctx, 206, 58, 19, "#f4b942", true);
  paperLantern(ctx, 1074, 58, 19, "#f2a7d8", true);
  ctx.fillStyle = "#ffd977";
  ctx.font = `bold 68px ${FONT}`;
  ctx.fillText("Lantern Harbor", 640, 66);
  ctx.fillStyle = "#e8eeff";
  ctx.font = `italic 27px ${FONT}`;
  ctx.fillText(`Twin Postcards — six scenes, ${TOTAL_DIFFERENCES} quiet changes to find`, 640, 116);
  ctx.fillStyle = "#aebadd";
  ctx.font = `20px ${FONT}`;
  ctx.fillText("Each postcard is printed twice. Click either twin where they differ, or steer the brass finder with the arrow keys.", 640, 148);

  SCENES.forEach((scene, index) => {
    const cardX = 40 + (index % 3) * 412;
    const cardY = 178 + Math.floor(index / 3) * 252;
    const cardW = 388;
    const cardH = 232;
    game.buttons.push({ x: cardX, y: cardY, w: cardW, h: cardH, action: () => startScene(index) });
    fillRound(ctx, cardX, cardY, cardW, cardH, 16, "#f3e5c8");
    ctx.save();
    ctx.beginPath();
    roundedRect(ctx, cardX + 8, cardY + 8, cardW - 16, 146, 10);
    ctx.clip();
    ctx.translate(cardX + 8, cardY + 8 - 118);
    ctx.scale((cardW - 16) / PANEL_W, (cardW - 16) / PANEL_W);
    paintScene(ctx, scene.id, new Set());
    ctx.restore();
    ctx.textAlign = "left";
    ctx.fillStyle = "#2c2340";
    ctx.font = `bold 26px ${FONT}`;
    ctx.fillText(`${index + 1}. ${scene.title}`, cardX + 18, cardY + 182);
    ctx.fillStyle = "#6d5a4a";
    ctx.font = `19px ${FONT}`;
    ctx.fillText(`${scene.difficulty} · ${scene.differences.length} differences · ${formatClock(scene.timeLimit)}`, cardX + 18, cardY + 210);
    const stars = game.completed.get(index);
    if (stars) {
      ctx.textAlign = "right";
      ctx.fillStyle = "#e8a13a";
      ctx.font = `bold 28px ${FONT}`;
      ctx.fillText("★".repeat(stars) + "☆".repeat(3 - stars), cardX + cardW - 16, cardY + 182);
    }
  });

  const nextIndex = SCENES.findIndex((scene, index) => !game.completed.has(index));
  drawButton(500, 700, 280, 58, nextIndex === -1 ? "Play again" : `Play scene ${nextIndex + 1}`, () => startScene(nextIndex === -1 ? 0 : nextIndex), true);
  ctx.textAlign = "center";
  ctx.fillStyle = "#93a5cf";
  ctx.font = `18px ${FONT}`;
  ctx.fillText("Wrong clicks cost 5 seconds · Hints glow but cost score · Combos pay extra", 640, 782);
}

function drawOverlayPanel(title, lines, buttons) {
  ctx.fillStyle = "rgba(10,14,30,0.62)";
  ctx.fillRect(0, 0, 1280, 800);
  fillRound(ctx, 390, 196, 500, 408, 24, "#fff6e3");
  ctx.strokeStyle = "#e8a13a";
  ctx.lineWidth = 4;
  roundedRect(ctx, 390, 196, 500, 408, 24);
  ctx.stroke();
  paperLantern(ctx, 428, 258, 16, "#e63946", true);
  paperLantern(ctx, 852, 258, 16, "#1fb6a6", true);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#8c2f45";
  ctx.font = `bold 46px ${FONT}`;
  ctx.fillText(title, 640, 262);
  ctx.fillStyle = "#4a3a30";
  ctx.font = `23px ${FONT}`;
  lines.forEach((text, i) => ctx.fillText(text, 640, 326 + i * 38));
  buttons.forEach((button, i) => {
    drawButton(640 - 150, 478 + i * 62, 300, 52, button.label, button.action, i === 0);
  });
}

function drawClearOverlay() {
  const run = game.run;
  const stars = starRating(run);
  const isLast = run.sceneIndex === SCENES.length - 1;
  drawOverlayPanel("Postcard complete!", [
    "★".repeat(stars) + "☆".repeat(3 - stars),
    `${run.scene.title} · all ${run.scene.differences.length} differences found`,
    `Time left ${formatClock(run.timeLeft)} · Misses ${run.misses} · Hints ${run.hintsUsed}`,
    `Scene score ${run.score} · Best combo ×${run.bestCombo}`,
  ], [
    isLast
      ? { label: "Finish the album", action: () => { game.screen = "complete"; } }
      : { label: `Next: ${sceneByIndex(run.sceneIndex + 1).title}`, action: () => startScene(run.sceneIndex + 1) },
    { label: "All postcards", action: () => { game.screen = "title"; } },
  ]);
}

function drawTimeUpOverlay() {
  const run = game.run;
  drawOverlayPanel("The light faded…", [
    `${remainingCount(run)} differences were still hiding`,
    `in ${run.scene.title}.`,
    `Found ${run.found.size} of ${run.scene.differences.length} · Score ${run.score}`,
    "The lanterns will wait. Try once more?",
  ], [
    { label: "Try again", action: () => startScene(run.sceneIndex) },
    { label: "All postcards", action: () => { game.screen = "title"; } },
  ]);
}

function drawCompleteScreen() {
  const totalStars = [...game.completed.values()].reduce((sum, stars) => sum + stars, 0);
  drawOverlayPanel("Album complete!", [
    "Every postcard matched, twin to twin.",
    `${TOTAL_DIFFERENCES} differences found across six scenes`,
    `Stars ${totalStars} of ${SCENES.length * 3} · Total score ${game.totalScore}`,
    "The harbor lanterns approve.",
  ], [
    { label: "Play again", action: () => { game.completed.clear(); game.totalScore = 0; startScene(0); } },
    { label: "All postcards", action: () => { game.screen = "title"; } },
  ]);
}

function drawPausedOverlay() {
  ctx.fillStyle = "rgba(10,14,30,0.55)";
  ctx.fillRect(0, 0, 1280, 800);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff3e0";
  ctx.font = `bold 58px ${FONT}`;
  ctx.fillText("Paused", 640, 360);
  ctx.font = `24px ${FONT}`;
  ctx.fillStyle = "#cdd8f5";
  ctx.fillText("Press P or tap Resume when your eyes are ready.", 640, 416);
  drawButton(520, 452, 240, 56, "Resume", () => togglePause(), true);
}

function render() {
  game.buttons = [];
  drawBackdrop();
  if (game.screen === "title") {
    drawTitleScreen();
    return;
  }
  drawHud();
  drawPanel(LEFT_X, false);
  drawPanel(RIGHT_X, true);
  drawFooter();
  if (game.screen === "paused") drawPausedOverlay();
  if (game.screen === "clear") drawClearOverlay();
  if (game.screen === "timeup") drawTimeUpOverlay();
  if (game.screen === "complete") drawCompleteScreen();
}

// ---------- input ----------

function handlePointer(point) {
  for (const button of [...game.buttons].reverse()) {
    if (point.x >= button.x && point.x <= button.x + button.w && point.y >= button.y && point.y <= button.y + button.h) {
      sound.click();
      button.action();
      return;
    }
  }
  if (game.screen !== "playing") return;
  for (const panelX of [LEFT_X, RIGHT_X]) {
    const localX = point.x - panelX;
    const localY = point.y - PANEL_Y;
    if (localX >= 0 && localX <= PANEL_W && localY >= 0 && localY <= PANEL_H) {
      game.finder.x = localX;
      game.finder.y = localY;
      panelGuess(localX, localY);
      return;
    }
  }
}

function handleKey(key) {
  const lower = key.length === 1 ? key.toLowerCase() : key;
  if (lower === "m") { sound.toggleMute(); return true; }
  if (game.screen === "title") {
    const digit = Number.parseInt(key, 10);
    if (digit >= 1 && digit <= SCENES.length) { startScene(digit - 1); return true; }
    if (key === "Enter" || key === " ") {
      const nextIndex = SCENES.findIndex((scene, index) => !game.completed.has(index));
      startScene(nextIndex === -1 ? 0 : nextIndex);
      return true;
    }
    return false;
  }
  if (lower === "p" || key === "Escape") { togglePause(); return true; }
  if (lower === "l") { game.screen = "title"; return true; }
  if (lower === "r" && game.screen !== "complete") { startScene(game.run.sceneIndex); return true; }
  if (game.screen === "clear" && (lower === "n" || key === "Enter")) {
    if (game.run.sceneIndex === SCENES.length - 1) game.screen = "complete";
    else startScene(game.run.sceneIndex + 1);
    return true;
  }
  if (game.screen !== "playing") return false;
  if (moveFinder(game.finder, lower === key ? key : lower, PANEL_W, PANEL_H)) return true;
  if (key === "Enter" || key === " ") {
    game.finder.visible = true;
    panelGuess(game.finder.x, game.finder.y);
    return true;
  }
  if (lower === "h") { spendHint(); return true; }
  return false;
}

attachInput(canvas, {
  onPointer: handlePointer,
  onHover: () => {},
  onKey: (key) => handleKey(key),
});

// ---------- deterministic screenshot states ----------

function setupShotState(name) {
  game.frozenForShot = true;
  if (name === "levels") {
    game.screen = "title";
    game.completed.set(0, 3);
    game.completed.set(1, 2);
    return;
  }
  if (name === "cover") {
    startScene(2);
    const run = game.run;
    for (const id of ["big-lantern", "awning-stripes", "sign-symbol", "steamer-stack"]) run.found.add(id);
    run.score = 1450;
    run.combo = 3;
    run.bestCombo = 3;
    run.misses = 1;
    run.hintsLeft = 2;
    run.hintsUsed = 1;
    run.timeLeft = 96;
    game.finder = { x: 498, y: 420, visible: true };
    game.message = "Found — the steamer stack. 5 to go.";
    const entry = run.scene.differences.find((item) => item.id === "steamer-stack");
    burstAt(entry.x, entry.y);
    for (const particle of game.particles) particle.born = 820;
    game.popups.push({ x: entry.x, y: entry.y - 40, text: "+150", born: 900 });
    return;
  }
  if (name === "greenhouse") {
    startScene(1);
    const run = game.run;
    for (const id of ["hero-flower", "hanging-pot", "watering-can"]) run.found.add(id);
    run.score = 980;
    run.combo = 2;
    run.bestCombo = 2;
    run.misses = 0;
    run.hintsLeft = 2;
    run.hintsUsed = 1;
    run.timeLeft = 121;
    run.hintTarget = run.scene.differences.find((item) => item.id === "butterfly");
    run.hintUntil = 999999;
    game.finder = { x: 212, y: 408, visible: true };
    game.message = "A lantern glows near an extra butterfly.";
    return;
  }
  if (name === "clear") {
    startScene(4);
    const run = game.run;
    for (const entry of run.scene.differences) run.found.add(entry.id);
    run.score = 2380;
    run.combo = 5;
    run.bestCombo = 5;
    run.misses = 4;
    run.hintsLeft = 2;
    run.hintsUsed = 1;
    run.timeLeft = 64;
    run.finished = true;
    run.won = true;
    game.completed.set(4, 2);
    game.totalScore = 6120;
    game.screen = "clear";
    game.message = "Aquarium Hall complete.";
  }
}

const shotName = new URLSearchParams(window.location.search).get("shot");
if (shotName) setupShotState(shotName);

// Small hook so automated playtests can drive the real game logic.
window.__lanternHarbor = {
  game,
  startScene,
  panelGuess,
  spendHint,
  remaining: () => remainingCount(game.run),
};

let previousFrame = performance.now();
function frame(now) {
  const delta = Math.min(0.05, (now - previousFrame) / 1000);
  previousFrame = now;
  if (game.screen === "playing" && !game.frozenForShot) {
    tickRun(game.run, delta);
    if (game.run.finished && !game.run.won) onTimeUp();
  }
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
