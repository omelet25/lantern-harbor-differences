// Small drawing vocabulary shared by every painted scene.
// All coordinates live in one panel's 608 x 560 picture space.

export const PANEL_W = 608;
export const PANEL_H = 560;

export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function roundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRound(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  roundedRect(ctx, x, y, w, h, r);
  ctx.fill();
}

export function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rotation = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 3) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function polygon(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function skyGradient(ctx, stops) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function glowDisc(ctx, x, y, r, core, halo) {
  const grad = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.6);
  grad.addColorStop(0, halo);
  grad.addColorStop(1, "rgba(255,190,90,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x, y, r, core);
}

export function paperLantern(ctx, x, y, r, colour, lit) {
  if (lit) glowDisc(ctx, x, y, r * 0.55, "#fff3c4", "rgba(255,190,90,0.55)");
  ellipse(ctx, x, y, r * 0.82, r, colour);
  ctx.strokeStyle = "rgba(90,40,20,0.45)";
  ctx.lineWidth = 2;
  for (const t of [-0.55, -0.25, 0, 0.25, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * 0.82 * Math.cos(t * 1.4)), r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRound(ctx, x - r * 0.34, y - r - 5, r * 0.68, 8, 3, "#5b3a24");
  fillRound(ctx, x - r * 0.34, y + r - 3, r * 0.68, 8, 3, "#5b3a24");
  line(ctx, x, y + r + 5, x, y + r + 20, "#c93b4a", 3);
  disc(ctx, x, y + r + 24, 4, "#e8b64c");
}

export function windowPane(ctx, x, y, w, h, lit, frame = "#4a3428") {
  fillRound(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  fillRound(ctx, x, y, w, h, 3, lit ? "#ffd977" : "#33506e");
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
  if (lit) {
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(x + 3, y + 3, w * 0.32, h * 0.4);
  }
}

export function pineTree(ctx, x, baseY, height, colour = "#1f5c46", snow = false) {
  fillRound(ctx, x - 6, baseY - height * 0.16, 12, height * 0.16, 3, "#5b3a24");
  for (let tier = 0; tier < 3; tier++) {
    const w = height * (0.52 - tier * 0.12);
    const top = baseY - height * (0.32 + tier * 0.24);
    polygon(ctx, [[x - w / 2, top + height * 0.3], [x + w / 2, top + height * 0.3], [x, top]], colour);
    if (snow) polygon(ctx, [[x - w * 0.22, top + height * 0.13], [x + w * 0.22, top + height * 0.13], [x, top]], "#eef6ff");
  }
}

export function roundTree(ctx, x, baseY, r, colour = "#2e7d4f") {
  fillRound(ctx, x - 7, baseY - r * 1.1, 14, r * 1.1, 5, "#5b3a24");
  disc(ctx, x - r * 0.55, baseY - r * 1.25, r * 0.62, colour);
  disc(ctx, x + r * 0.55, baseY - r * 1.25, r * 0.62, colour);
  disc(ctx, x, baseY - r * 1.7, r * 0.78, colour);
  disc(ctx, x - r * 0.25, baseY - r * 1.85, r * 0.3, "rgba(255,255,255,0.18)");
}

export function birdSilhouette(ctx, x, y, size, colour = "#26324d") {
  ctx.strokeStyle = colour;
  ctx.lineWidth = Math.max(2, size * 0.14);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.quadraticCurveTo(x - size * 0.4, y - size * 0.55, x, y);
  ctx.quadraticCurveTo(x + size * 0.4, y - size * 0.55, x + size, y);
  ctx.stroke();
}

export function cloudPuff(ctx, x, y, scale, colour = "rgba(255,255,255,0.9)") {
  ellipse(ctx, x, y, 46 * scale, 17 * scale, colour);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 32 * scale, 13 * scale, colour);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 34 * scale, 14 * scale, colour);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 30 * scale, 16 * scale, colour);
}

export function starField(ctx, seed, count, maxY, colour = "#fff6d8") {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * PANEL_W;
    const y = rand() * maxY;
    const r = 1 + rand() * 2.2;
    disc(ctx, x, y, r, colour);
    if (rand() > 0.82) {
      line(ctx, x - r * 3, y, x + r * 3, y, "rgba(255,246,216,0.55)", 1.4);
      line(ctx, x, y - r * 3, x, y + r * 3, "rgba(255,246,216,0.55)", 1.4);
    }
  }
}

export function stringLights(ctx, x1, y1, x2, y2, sag, bulbs, litIndex = -1, litColour = "#ffd977") {
  ctx.strokeStyle = "rgba(30,24,40,0.75)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const palette = ["#ff8a7a", "#ffd977", "#8ad6ff", "#b5e48c", "#f2a7d8"];
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const isSpecial = i === litIndex;
    if (isSpecial) glowDisc(ctx, x, y + 9, 6, "#ffffff", "rgba(255,220,130,0.8)");
    disc(ctx, x, y + 9, isSpecial ? 8 : 6.5, isSpecial ? litColour : palette[i % palette.length]);
    fillRound(ctx, x - 3, y, 6, 6, 2, "#3a2c22");
  }
}

export function crate(ctx, x, y, size, colour = "#a9743f") {
  fillRound(ctx, x, y, size, size, 4, colour);
  ctx.strokeStyle = "rgba(80,48,20,0.65)";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 3, y + 3, size - 6, size - 6);
  line(ctx, x + 3, y + 3, x + size - 3, y + size - 3, "rgba(80,48,20,0.5)", 3);
  line(ctx, x + size - 3, y + 3, x + 3, y + size - 3, "rgba(80,48,20,0.5)", 3);
}

export function catSilhouette(ctx, x, y, scale, colour = "#232946") {
  ellipse(ctx, x, y, 26 * scale, 15 * scale, colour);
  disc(ctx, x + 24 * scale, y - 13 * scale, 13 * scale, colour);
  polygon(ctx, [[x + 14 * scale, y - 22 * scale], [x + 20 * scale, y - 34 * scale], [x + 26 * scale, y - 22 * scale]], colour);
  polygon(ctx, [[x + 27 * scale, y - 22 * scale], [x + 34 * scale, y - 33 * scale], [x + 37 * scale, y - 20 * scale]], colour);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 6 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 24 * scale, y - 4 * scale);
  ctx.quadraticCurveTo(x - 44 * scale, y - 22 * scale, x - 36 * scale, y - 38 * scale);
  ctx.stroke();
  disc(ctx, x + 28 * scale, y - 14 * scale, 2.2 * scale, "#ffd977");
}
