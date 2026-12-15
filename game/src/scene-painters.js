// One painter per postcard. Each receives the set of altered difference
// ids for the right-hand panel (empty for the left), so the twins can only
// differ where scenes-data.js says they do.

import {
  PANEL_W, PANEL_H, seededRandom, fillRound, disc, ellipse, line, polygon,
  skyGradient, glowDisc, paperLantern, windowPane, pineTree, roundTree,
  birdSilhouette, cloudPuff, starField, stringLights, crate, catSilhouette,
} from "./paint-helpers.js";

function waveLines(ctx, seed, top, colour, rows = 7) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let row = 0; row < rows; row++) {
    for (let i = 0; i < 9; i++) {
      const x = 18 + rand() * (PANEL_W - 70);
      const y = top + row * 26 + rand() * 10;
      const w = 22 + rand() * 34;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y - 6, x + w, y);
      ctx.stroke();
    }
  }
}

function sailBoat(ctx, hullX, hullY, scale, hullColour, sailColour, stripeColour) {
  const mastX = hullX;
  line(ctx, mastX, hullY - 150 * scale, mastX, hullY, "#5b3a24", 5 * scale);
  polygon(ctx, [[mastX + 4 * scale, hullY - 146 * scale], [mastX + 4 * scale, hullY - 14 * scale], [mastX + 76 * scale, hullY - 14 * scale]], sailColour);
  polygon(ctx, [[mastX - 4 * scale, hullY - 128 * scale], [mastX - 4 * scale, hullY - 14 * scale], [mastX - 56 * scale, hullY - 14 * scale]], "#fff6e3");
  if (stripeColour) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(mastX + 4 * scale, hullY - 146 * scale);
    ctx.lineTo(mastX + 4 * scale, hullY - 14 * scale);
    ctx.lineTo(mastX + 76 * scale, hullY - 14 * scale);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = stripeColour;
    ctx.fillRect(mastX, hullY - 92 * scale, 84 * scale, 26 * scale);
    ctx.restore();
  }
  polygon(ctx, [[hullX - 72 * scale, hullY], [hullX + 84 * scale, hullY], [hullX + 58 * scale, hullY + 30 * scale], [hullX - 46 * scale, hullY + 30 * scale]], hullColour);
  fillRound(ctx, hullX - 72 * scale, hullY - 7 * scale, 156 * scale, 10 * scale, 4, "#7c4a26");
  ellipse(ctx, hullX + 6 * scale, hullY + 42 * scale, 66 * scale, 8 * scale, "rgba(255,255,255,0.35)");
}

export function paintHarborDawn(ctx, alt) {
  skyGradient(ctx, [[0, "#8ec9e8"], [0.42, "#f7c98b"], [0.62, "#f2a56b"], [0.63, "#2e7d8c"], [1, "#175d73"]]);
  glowDisc(ctx, 505, 92, 34, alt.has("sun-colour") ? "#ff5d7e" : "#ffb84d", "rgba(255,170,80,0.55)");
  cloudPuff(ctx, 150, 66, 1.05, "rgba(255,244,224,0.95)");
  cloudPuff(ctx, 352, 48, 0.8, "rgba(255,244,224,0.9)");
  cloudPuff(ctx, 452, 158, 0.65, "rgba(255,238,214,0.85)");
  birdSilhouette(ctx, 118, 128, 15);
  birdSilhouette(ctx, 268, 84, 12);
  birdSilhouette(ctx, 348, 140, 13);
  if (alt.has("extra-gull")) birdSilhouette(ctx, 196, 118, 15, "#8c2f45");

  // Far headland and harbour houses.
  polygon(ctx, [[0, 330], [130, 272], [300, 322], [430, 286], [608, 330], [608, 360], [0, 360]], "#5d7f7a");
  const houseColours = ["#e88ca0", "#f4d58d", "#9fd0c9", "#f0a868", "#c9b8e8"];
  for (let i = 0; i < 5; i++) {
    const hx = 428 + i * 37;
    const hh = 62 + (i % 3) * 16;
    fillRound(ctx, hx, 330 - hh, 34, hh, 3, houseColours[i]);
    polygon(ctx, [[hx - 4, 330 - hh], [hx + 38, 330 - hh], [hx + 17, 330 - hh - 20]], "#8c4a3a");
    windowPane(ctx, hx + 6, 330 - hh + 14, 9, 12, i % 2 === 0, "#6b4632");
    windowPane(ctx, hx + 20, 330 - hh + 14, 9, 12, i % 2 === 1, "#6b4632");
    windowPane(ctx, hx + 13, 330 - hh + 36, 10, 13, true, "#6b4632");
  }
  roundTree(ctx, 412, 338, 26, "#2e7d4f");
  roundTree(ctx, 592, 340, 22, "#35795a");

  // Lighthouse on its rock.
  polygon(ctx, [[34, 356], [140, 356], [118, 318], [56, 318]], "#6d6a7a");
  const bandA = alt.has("lighthouse-bands") ? "#1f8a8c" : "#d64550";
  for (let band = 0; band < 4; band++) {
    const yTop = 178 + band * 36;
    const wTop = 30 + band * 5;
    const wBot = 35 + band * 5;
    polygon(ctx, [[84 - wTop / 2, yTop], [84 + wTop / 2, yTop], [84 + wBot / 2, yTop + 36], [84 - wBot / 2, yTop + 36]], band % 2 ? "#fff6e3" : bandA);
  }
  fillRound(ctx, 62, 150, 44, 30, 4, "#33415e");
  glowDisc(ctx, 84, 165, 10, "#ffe9a3", "rgba(255,220,130,0.7)");
  polygon(ctx, [[56, 152], [112, 152], [84, 124]], "#8c2f45");
  fillRound(ctx, 74, 282, 20, 34, 8, "#33415e");

  // Sea, boats and reflections.
  waveLines(ctx, 41, 372, "rgba(255,255,255,0.4)");
  sailBoat(ctx, 298, 430, 1.02, "#b8433f", "#fff1d6", alt.has("sail-stripe") ? "#1f8a8c" : "#e86a92");
  sailBoat(ctx, 492, 452, 0.62, "#2e6f8e", "#eaf6ff", "#f4b942");
  sailBoat(ctx, 176, 478, 0.55, "#3f7d5a", "#fff6e3", "#7c5cbf");
  // Small boat whose pennant flips.
  line(ctx, 398, 292, 398, 408, "#5b3a24", 4);
  polygon(ctx, [[402, 306], [402, 398], [452, 398]], "#fff6e3");
  if (alt.has("pennant-way")) polygon(ctx, [[398, 286], [398, 304], [362, 295]], "#ffd23f");
  else polygon(ctx, [[398, 286], [398, 304], [434, 295]], "#ffd23f");
  polygon(ctx, [[352, 408], [462, 408], [440, 434], [372, 434]], "#7c4a26");
  for (const bx of [70, 540, 250]) {
    disc(ctx, bx, 512, 13, "#e4572e");
    fillRound(ctx, bx - 13, 506, 26, 7, 3, "#fff6e3");
    ellipse(ctx, bx, 530, 20, 5, "rgba(255,255,255,0.35)");
  }

  // Pier in the foreground.
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(0, 522, PANEL_W, 38);
  for (let x = 0; x < PANEL_W; x += 54) line(ctx, x, 522, x - 14, 560, "rgba(70,42,18,0.6)", 3);
  line(ctx, 0, 522, PANEL_W, 522, "#6b4423", 5);
  // Pier lantern post.
  line(ctx, 452, 522, 452, 330, "#33415e", 7);
  line(ctx, 452, 330, 452, 318, "#33415e", 7);
  if (alt.has("pier-lantern")) paperLantern(ctx, 452, 302, 17, "#ffd977", true);
  else paperLantern(ctx, 452, 302, 17, "#8d99ae", false);
  // Crates, barrels and rope.
  crate(ctx, 112, 478, 44);
  crate(ctx, 158, 478, 44, "#bc8148");
  if (alt.has("crate-stack")) crate(ctx, 135, 434, 44, "#96622f");
  for (const bx of [238, 276]) {
    fillRound(ctx, bx, 478, 34, 44, 9, "#7c4a26");
    line(ctx, bx, 492, bx + 34, 492, "#4a3428", 4);
    line(ctx, bx, 508, bx + 34, 508, "#4a3428", 4);
  }
  ctx.strokeStyle = "#d9b380";
  ctx.lineWidth = 5;
  for (let ring = 0; ring < 3; ring++) {
    ctx.beginPath();
    ctx.ellipse(348, 540, 34 - ring * 8, 11 - ring * 2.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  catSilhouette(ctx, 556, 512, 0.85, "#26324d");
}

function pottedPlant(ctx, x, baseY, scale, potColour, leafColour = "#2e8b57") {
  polygon(ctx, [[x - 24 * scale, baseY - 34 * scale], [x + 24 * scale, baseY - 34 * scale], [x + 17 * scale, baseY], [x - 17 * scale, baseY]], potColour);
  fillRound(ctx, x - 27 * scale, baseY - 42 * scale, 54 * scale, 11 * scale, 4, potColour);
  const rand = seededRandom(Math.round(x * 7 + baseY));
  for (let leaf = 0; leaf < 9; leaf++) {
    const angle = -Math.PI / 2 + (leaf - 4) * 0.34;
    const len = (44 + rand() * 34) * scale;
    const tipX = x + Math.cos(angle) * len;
    const tipY = baseY - 40 * scale + Math.sin(angle) * len;
    line(ctx, x, baseY - 40 * scale, tipX, tipY, leafColour, 4 * scale);
    ellipse(ctx, tipX, tipY, 13 * scale, 6 * scale, leaf % 2 ? leafColour : "#57a773", angle);
  }
}

function bigFlower(ctx, x, y, petalColour, centreColour) {
  line(ctx, x, y + 120, x, y + 18, "#2e7d4f", 7);
  ellipse(ctx, x - 30, y + 78, 30, 12, "#3f9d63", -0.5);
  ellipse(ctx, x + 30, y + 96, 30, 12, "#2e8b57", 0.5);
  for (let petal = 0; petal < 8; petal++) {
    const angle = (petal / 8) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(angle) * 30, y + Math.sin(angle) * 30, 24, 15, petalColour, angle);
  }
  disc(ctx, x, y, 19, centreColour);
  const rand = seededRandom(7);
  for (let dot = 0; dot < 12; dot++) disc(ctx, x + (rand() - 0.5) * 26, y + (rand() - 0.5) * 26, 2.4, "#8c5a1d");
}

function butterfly(ctx, x, y, colour) {
  ellipse(ctx, x - 13, y - 8, 15, 10, colour, -0.6);
  ellipse(ctx, x + 13, y - 8, 15, 10, colour, 0.6);
  ellipse(ctx, x - 11, y + 9, 12, 8, colour, 0.6);
  ellipse(ctx, x + 11, y + 9, 12, 8, colour, -0.6);
  ellipse(ctx, x, y, 4, 15, "#33415e");
  line(ctx, x, y - 13, x - 10, y - 24, "#33415e", 2);
  line(ctx, x, y - 13, x + 10, y - 24, "#33415e", 2);
}

export function paintGreenhouse(ctx, alt) {
  skyGradient(ctx, [[0, "#cdeffd"], [0.55, "#eaf7dc"], [1, "#b7ddb0"]]);
  glowDisc(ctx, 84, 70, 30, "#fff3b0", "rgba(255,240,170,0.65)");
  cloudPuff(ctx, 470, 58, 0.8, "rgba(255,255,255,0.85)");
  // Glasshouse frame: arches and panes behind everything.
  ctx.strokeStyle = "rgba(70,110,90,0.55)";
  ctx.lineWidth = 5;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 152, 470);
    ctx.lineTo(i * 152, 120);
    ctx.quadraticCurveTo(i * 152, 26, 304, 18);
    ctx.stroke();
  }
  for (const y of [120, 220, 320, 420]) line(ctx, 0, y, PANEL_W, y, "rgba(70,110,90,0.4)", 4);
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  polygon(ctx, [[70, 470], [220, 40], [300, 40], [170, 470]], "rgba(255,255,255,0.16)");

  // Round rose window.
  disc(ctx, 402, 238, 40, "#4a6b5a");
  disc(ctx, 402, 238, 34, alt.has("rose-window") ? "#f2a7d8" : "#a8dcff");
  ctx.strokeStyle = "#4a6b5a";
  ctx.lineWidth = 4;
  if (alt.has("rose-window")) {
    polygon(ctx, [[402, 206], [434, 238], [402, 270], [370, 238]], "rgba(255,255,255,0.0)");
    ctx.beginPath();
    ctx.moveTo(402, 206); ctx.lineTo(434, 238); ctx.lineTo(402, 270); ctx.lineTo(370, 238); ctx.closePath();
    ctx.stroke();
    disc(ctx, 402, 238, 9, "#fff3b0");
  } else {
    for (let spoke = 0; spoke < 4; spoke++) {
      const a = (spoke / 4) * Math.PI;
      line(ctx, 402 - Math.cos(a) * 34, 238 - Math.sin(a) * 34, 402 + Math.cos(a) * 34, 238 + Math.sin(a) * 34, "#4a6b5a", 4);
    }
    disc(ctx, 402, 238, 9, "#ffd977");
  }

  stringLights(ctx, 16, 34, 592, 34, 40, 13, alt.has("festoon-bulb") ? 7 : -1, "#ffffff");

  // Hanging pots.
  const hanging = [[178, 104, "#e88ca0"], [302, 118, "#7fb5d5"], [486, 104, "#f4b942"]];
  for (const [hx, hy, colour] of hanging) {
    if (hx === 302 && alt.has("hanging-pot")) {
      disc(ctx, hx, 44, 5, "#4a6b5a");
      continue;
    }
    line(ctx, hx, 30, hx, hy - 22, "#6b5537", 3);
    pottedPlant(ctx, hx, hy + 26, 0.78, colour, "#3f9d63");
    for (let vine = 0; vine < 4; vine++) {
      const vx = hx - 22 + vine * 14;
      line(ctx, vx, hy + 18, vx + (vine % 2 ? 7 : -7), hy + 58 + vine * 7, "#2e8b57", 3);
      disc(ctx, vx + (vine % 2 ? 7 : -7), hy + 60 + vine * 7, 6, "#57a773");
    }
  }

  bigFlower(ctx, 118, 196, alt.has("hero-flower") ? "#9b5de5" : "#f15bb5", "#ffd23f");
  bigFlower(ctx, 540, 250, "#ff9770", "#8c5a1d");
  butterfly(ctx, 376, 168, "#f4b942");
  if (alt.has("butterfly")) butterfly(ctx, 456, 198, "#00b4d8");
  birdSilhouette(ctx, 250, 210, 11, "rgba(70,110,90,0.7)");

  // Shelves of seedlings.
  for (const shelfY of [330, 404]) {
    fillRound(ctx, 330, shelfY, 250, 10, 4, "#8a5a33");
    for (let i = 0; i < 5; i++) pottedPlant(ctx, 360 + i * 50, shelfY, 0.52, ["#d97b5a", "#7fb5d5", "#a8c686", "#e88ca0", "#f4d58d"][i]);
  }
  pottedPlant(ctx, 52, 420, 0.95, "#7fb5d5");
  pottedPlant(ctx, 300, 430, 0.85, "#a8c686", "#1f7a4d");

  // Cactus with an optional bloom.
  fillRound(ctx, 184, 452, 56, 44, 6, "#c96f4a");
  fillRound(ctx, 178, 442, 68, 14, 5, "#b85c38");
  fillRound(ctx, 196, 356, 32, 92, 16, "#2e8b57");
  fillRound(ctx, 168, 382, 18, 44, 9, "#2e8b57");
  fillRound(ctx, 238, 374, 18, 52, 9, "#35965f");
  line(ctx, 186, 404, 200, 404, "#2e8b57", 12);
  line(ctx, 224, 398, 240, 398, "#35965f", 12);
  for (let spine = 0; spine < 10; spine++) disc(ctx, 204 + (spine % 3) * 8, 368 + spine * 8, 1.8, "#eaf7dc");
  if (alt.has("cactus-bloom")) {
    for (let petal = 0; petal < 6; petal++) {
      const a = (petal / 6) * Math.PI * 2;
      ellipse(ctx, 212 + Math.cos(a) * 13, 346 + Math.sin(a) * 13, 11, 7, "#ff5d8f", a);
    }
    disc(ctx, 212, 346, 7, "#ffd23f");
  }

  // Floor tiles.
  ctx.fillStyle = "#d9c39a";
  ctx.fillRect(0, 496, PANEL_W, 64);
  for (let x = 0; x <= PANEL_W; x += 76) line(ctx, x, 496, x - 22, 560, "rgba(140,110,70,0.55)", 3);
  line(ctx, 0, 528, PANEL_W, 528, "rgba(140,110,70,0.55)", 3);

  // Striped pot on the floor.
  pottedPlant(ctx, 92, 512, 0.9, "#e8e3d8");
  ctx.save();
  polygon(ctx, [[70, 478], [114, 478], [107, 512], [77, 512]], "rgba(0,0,0,0)");
  ctx.beginPath();
  ctx.moveTo(70, 478); ctx.lineTo(114, 478); ctx.lineTo(107, 512); ctx.lineTo(77, 512); ctx.closePath();
  ctx.clip();
  if (alt.has("striped-pot")) {
    for (let dot = 0; dot < 8; dot++) disc(ctx, 78 + (dot % 4) * 11, 486 + Math.floor(dot / 4) * 14, 4, "#d64550");
  } else {
    for (let stripe = 0; stripe < 4; stripe++) {
      ctx.fillStyle = stripe % 2 ? "#2e7d8c" : "#e8e3d8";
      ctx.fillRect(68, 478 + stripe * 9, 48, 9);
    }
  }
  ctx.restore();

  // Watering can.
  const canColour = alt.has("watering-can") ? "#e4572e" : "#2e8b8b";
  fillRound(ctx, 492, 442, 54, 40, 8, canColour);
  polygon(ctx, [[492, 452], [462, 430], [458, 442], [492, 470]], canColour);
  disc(ctx, 458, 434, 9, canColour);
  ctx.strokeStyle = canColour;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(546, 460, 17, -1.2, 1.2);
  ctx.stroke();
  line(ctx, 500, 442, 500, 428, canColour, 6);
  line(ctx, 538, 442, 538, 428, canColour, 6);
  line(ctx, 500, 428, 538, 428, canColour, 6);
  for (let drop = 0; drop < 5; drop++) disc(ctx, 446 - drop * 4, 452 + drop * 8, 3, "#7fd4ff");

  // Seed packets and a trowel on the bench.
  fillRound(ctx, 330, 470, 148, 12, 4, "#8a5a33");
  line(ctx, 344, 482, 344, 522, "#6b4423", 7);
  line(ctx, 464, 482, 464, 522, "#6b4423", 7);
  const packetColours = ["#f15bb5", "#ffd23f", "#57a773", "#7fb5d5"];
  for (let i = 0; i < 4; i++) {
    fillRound(ctx, 348 + i * 38, 436, 30, 36, 3, packetColours[i]);
    disc(ctx, 363 + i * 38, 450, 8, "#fff6e3");
    fillRound(ctx, 354 + i * 38, 462, 18, 4, 2, "rgba(0,0,0,0.35)");
  }
  catSilhouette(ctx, 150, 532, 0.8, "#5a4632");
}

function marketStall(ctx, x, counterY, awningA, awningB) {
  line(ctx, x + 12, counterY, x + 12, counterY - 118, "#5b3a24", 7);
  line(ctx, x + 208, counterY, x + 208, counterY - 118, "#5b3a24", 7);
  // Striped awning with a scalloped edge.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 14, counterY - 104);
  ctx.lineTo(x + 34, counterY - 152);
  ctx.lineTo(x + 186, counterY - 152);
  ctx.lineTo(x + 234, counterY - 104);
  ctx.closePath();
  ctx.clip();
  for (let stripe = 0; stripe < 9; stripe++) {
    ctx.fillStyle = stripe % 2 ? awningB : awningA;
    ctx.fillRect(x - 14 + stripe * 28, counterY - 156, 28, 60);
  }
  ctx.restore();
  for (let scallop = 0; scallop < 8; scallop++) {
    disc(ctx, x + 2 + scallop * 31, counterY - 102, 15, scallop % 2 ? awningB : awningA);
  }
  fillRound(ctx, x, counterY, 220, 18, 5, "#8a5a33");
  fillRound(ctx, x + 8, counterY + 18, 204, 66, 4, "#6d4525");
  for (let plank = 0; plank < 6; plank++) line(ctx, x + 40 + plank * 34, counterY + 20, x + 40 + plank * 34, counterY + 82, "rgba(0,0,0,0.3)", 3);
}

function jarRow(ctx, x, y, count, seed) {
  const rand = seededRandom(seed);
  const colours = ["#e4572e", "#f4b942", "#57a773", "#d64550", "#7fb5d5", "#f2a7d8"];
  for (let i = 0; i < count; i++) {
    const jx = x + i * 34;
    const jh = 26 + rand() * 14;
    fillRound(ctx, jx, y - jh, 26, jh, 7, colours[i % colours.length]);
    fillRound(ctx, jx + 3, y - jh - 7, 20, 8, 3, "#5b3a24");
    disc(ctx, jx + 9, y - jh + 10, 4, "rgba(255,255,255,0.55)");
  }
}

export function paintNightMarket(ctx, alt) {
  skyGradient(ctx, [[0, "#141c3d"], [0.55, "#2b2a55"], [1, "#4a2c50"]]);
  starField(ctx, 99, 70, 220);
  glowDisc(ctx, 556, 52, 20, "#f6ead2", "rgba(240,230,200,0.35)");
  disc(ctx, 546, 46, 17, "#1d2447");
  // Rooftop silhouettes with lit windows.
  const rand = seededRandom(31);
  for (let i = 0; i < 6; i++) {
    const bx = i * 104 - 8;
    const bh = 120 + rand() * 70;
    ctx.fillStyle = "#1d2447";
    ctx.fillRect(bx, 300 - bh, 96, bh + 60);
    polygon(ctx, [[bx - 6, 300 - bh], [bx + 102, 300 - bh], [bx + 48, 300 - bh - 30]], "#161d38");
    for (let w = 0; w < 6; w++) {
      if (rand() > 0.45) windowPane(ctx, bx + 12 + (w % 3) * 28, 316 - bh + Math.floor(w / 3) * 36, 14, 18, rand() > 0.4, "#10162e");
    }
  }
  stringLights(ctx, -6, 58, 614, 44, 52, 15, alt.has("festoon-glow") ? 10 : -1, "#ffffff");
  stringLights(ctx, -6, 150, 614, 138, 44, 13, -1);

  // The great lantern on its pole.
  line(ctx, 108, 470, 108, 176, "#3a2c22", 8);
  line(ctx, 108, 176, 108, 168, "#3a2c22", 8);
  paperLantern(ctx, 108, 128, 38, alt.has("big-lantern") ? "#1fb6a6" : "#e63946", true);
  paperLantern(ctx, 40, 210, 17, "#f4b942", true);
  paperLantern(ctx, 176, 206, 15, "#f2a7d8", true);

  // Bunting from the lantern pole.
  ctx.strokeStyle = "rgba(240,230,200,0.6)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(108, 196);
  ctx.quadraticCurveTo(40, 238, 6, 268);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const bx = 88 - i * 24;
    const by = 212 + i * 13;
    if (i !== 1) polygon(ctx, [[bx - 11, by], [bx + 11, by + 3], [bx - 1, by + 26]], ["#e63946", "#ffd23f", "#57a773", "#7fb5d5"][i]);
  }
  // Fix the registered bunting position with a clear pennant.
  if (alt.has("bunting-shape")) disc(ctx, 62, 232, 13, "#ffd23f");
  else polygon(ctx, [[50, 220], [76, 223], [62, 250]], "#ffd23f");

  // Left stall with its awning.
  marketStall(ctx, 72, 400, alt.has("awning-stripes") ? "#2e6fbf" : "#d64550", "#fff3e0");
  jarRow(ctx, 92, 400, 5, 5);
  for (let skewer = 0; skewer < 4; skewer++) {
    const sx = 252 + skewer * 13;
    line(ctx, sx, 400, sx, 356, "#d9b380", 3);
    disc(ctx, sx, 366, 8, "#e4572e");
    disc(ctx, sx, 382, 8, "#57a773");
  }

  // Hanging sign between the stalls.
  line(ctx, 332, 118, 332, 142, "#3a2c22", 5);
  fillRound(ctx, 292, 142, 80, 80, 10, "#7c2d3e");
  fillRound(ctx, 299, 149, 66, 66, 8, "#fff3e0");
  if (alt.has("sign-symbol")) {
    polygon(ctx, [[332, 158], [340, 176], [359, 177], [344, 189], [349, 208], [332, 197], [315, 208], [320, 189], [305, 177], [324, 176]], "#e8a13a");
  } else {
    disc(ctx, 332, 182, 24, "#e8a13a");
    disc(ctx, 343, 174, 20, "#fff3e0");
  }

  // Right stall and its vendor.
  marketStall(ctx, 356, 420, "#2e8b8b", "#fff3e0");
  jarRow(ctx, 470, 420, 3, 11);
  // Vendor behind the counter.
  fillRound(ctx, 356, 382, 56, 44, 12, "#f2a65a");
  fillRound(ctx, 368, 396, 32, 30, 6, "#fff3e0");
  disc(ctx, 384, 362, 21, "#f2c49b");
  ellipse(ctx, 384, 344, 30, 9, alt.has("vendor-hat") ? "#2e8b57" : "#e63946");
  fillRound(ctx, 366, 322, 36, 20, 8, alt.has("vendor-hat") ? "#2e8b57" : "#e63946");
  disc(ctx, 377, 362, 2.6, "#26324d");
  disc(ctx, 391, 362, 2.6, "#26324d");
  ctx.strokeStyle = "#26324d";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(384, 368, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ellipse(ctx, 368, 371, 6, 4, "rgba(240,120,120,0.6)");
  ellipse(ctx, 400, 371, 6, 4, "rgba(240,120,120,0.6)");

  // Steamer stack beside the left stall.
  const tiers = alt.has("steamer-stack") ? 4 : 3;
  for (let tier = 0; tier < tiers; tier++) {
    const sy = 522 - tier * 27;
    ellipse(ctx, 258, sy, 44, 14, "#d9a05b");
    fillRound(ctx, 214, sy - 5, 88, 22, 8, tier % 2 ? "#c98f45" : "#e0aa63");
    ellipse(ctx, 258, sy - 5, 44, 12, "#eec27f");
  }
  ellipse(ctx, 258, 522 - tiers * 27 + 2, 38, 13, "#b87f3a");
  disc(ctx, 258, 522 - tiers * 27 - 9, 7, "#8a5a33");
  for (let wisp = 0; wisp < 3; wisp++) {
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    const wx = 238 + wisp * 20;
    const wy = 522 - tiers * 27 - 20;
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx - 8, wy - 18, wx + 3, wy - 34);
    ctx.stroke();
  }

  // Balloons over the right stall.
  const balloonAt = (bx, by, colour) => {
    ellipse(ctx, bx, by, 19, 24, colour);
    polygon(ctx, [[bx - 5, by + 23], [bx + 5, by + 23], [bx, by + 31]], colour);
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx, by + 31);
    ctx.quadraticCurveTo(bx - 8, by + 58, bx + 2, by + 84);
    ctx.stroke();
    ellipse(ctx, bx - 7, by - 9, 6, 10, "rgba(255,255,255,0.5)", -0.4);
  };
  balloonAt(486, 96, "#f15bb5");
  balloonAt(522, 128, "#7fb5d5");
  if (alt.has("balloon")) balloonAt(542, 112, "#ffd23f");

  // Ground, crates, stools and the cat.
  ctx.fillStyle = "#33254a";
  ctx.fillRect(0, 496, PANEL_W, 64);
  for (let x = 10; x < PANEL_W; x += 64) ellipse(ctx, x, 524 + (x % 3) * 9, 26, 7, "rgba(255,220,160,0.13)");
  crate(ctx, 462, 470, 46);
  crate(ctx, 510, 470, 46, "#bc8148");
  crate(ctx, 486, 426, 42, "#96622f");
  if (!alt.has("crate-cat")) catSilhouette(ctx, 498, 414, 0.95, "#171d33");
  for (const sx of [120, 176, 420]) {
    fillRound(ctx, sx, 506, 40, 10, 4, "#a9743f");
    line(ctx, sx + 6, 516, sx + 2, 542, "#7c4a26", 6);
    line(ctx, sx + 34, 516, sx + 38, 542, "#7c4a26", 6);
  }
  paperLantern(ctx, 330, 500, 15, "#e63946", true);
  paperLantern(ctx, 586, 330, 16, "#f4b942", true);
  paperLantern(ctx, 24, 360, 15, "#1fb6a6", true);
}

export function paintSnowyStation(ctx, alt) {
  skyGradient(ctx, [[0, "#7f9cc4"], [0.5, "#c3d4ea"], [0.72, "#e8eef7"], [1, "#f4f8ff"]]);
  glowDisc(ctx, 84, 76, 27, "#ffe3b3", "rgba(255,220,170,0.5)");
  cloudPuff(ctx, 430, 62, 0.95, "rgba(255,255,255,0.9)");
  cloudPuff(ctx, 210, 44, 0.7, "rgba(255,255,255,0.85)");
  // Distant pines and hills.
  polygon(ctx, [[0, 300], [170, 238], [360, 292], [608, 252], [608, 340], [0, 340]], "#a9c2dd");
  for (const [px, ph] of [[30, 120], [560, 140], [596, 105], [140, 84]]) pineTree(ctx, px, 330, ph, "#2c5f57", true);

  // Station building with clock and sign.
  fillRound(ctx, 196, 168, 230, 150, 6, "#8c5a4a");
  for (let row = 0; row < 6; row++) line(ctx, 196, 192 + row * 22, 426, 192 + row * 22, "rgba(90,50,36,0.45)", 3);
  polygon(ctx, [[182, 172], [440, 172], [398, 124], [224, 124]], "#5d4037");
  polygon(ctx, [[182, 172], [440, 172], [424, 156], [198, 156]], "#eef6ff");
  fillRound(ctx, 386, 96, 26, 44, 4, "#7a4a3a");
  ellipse(ctx, 399, 84, 16, 10, "rgba(255,255,255,0.85)");
  ellipse(ctx, 414, 66, 20, 12, "rgba(255,255,255,0.7)");
  disc(ctx, 304, 118, 35, "#33415e");
  disc(ctx, 304, 118, 30, "#fff8e7");
  for (let tick = 0; tick < 12; tick++) {
    const a = (tick / 12) * Math.PI * 2;
    disc(ctx, 304 + Math.cos(a) * 24, 118 + Math.sin(a) * 24, tick % 3 ? 1.8 : 3, "#33415e");
  }
  const hourAngle = alt.has("station-clock") ? -0.5 : -2.1;
  const minuteAngle = alt.has("station-clock") ? 2.6 : 0.9;
  line(ctx, 304, 118, 304 + Math.cos(hourAngle) * 16, 118 + Math.sin(hourAngle) * 16, "#26324d", 5);
  line(ctx, 304, 118, 304 + Math.cos(minuteAngle) * 23, 118 + Math.sin(minuteAngle) * 23, "#26324d", 3.5);
  disc(ctx, 304, 118, 4, "#d64550");
  for (const wx of [220, 262, 330, 372]) windowPane(ctx, wx, 196, 30, 42, true, "#5d4037");
  fillRound(ctx, 292, 258, 40, 60, 16, "#4a3428");
  disc(ctx, 322, 290, 4, "#ffd977");
  // Wreath on the door.
  ctx.strokeStyle = "#2e7d4f";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(312, 278, 13, 0, Math.PI * 2);
  ctx.stroke();
  for (let berry = 0; berry < 6; berry++) {
    const a = (berry / 6) * Math.PI * 2;
    disc(ctx, 312 + Math.cos(a) * 13, 278 + Math.sin(a) * 13, 3, "#d64550");
  }
  // Platform sign.
  line(ctx, 434, 318, 434, 226, "#33415e", 6);
  fillRound(ctx, 396, 166, 76, 52, 8, "#26324d");
  fillRound(ctx, 402, 172, 64, 40, 6, "#fff8e7");
  if (alt.has("platform-sign")) {
    polygon(ctx, [[434, 178], [439, 190], [452, 191], [442, 199], [445, 211], [434, 204], [423, 211], [426, 199], [416, 191], [429, 190]], "#e8a13a");
  } else {
    polygon(ctx, [[414, 192], [444, 192], [444, 182], [456, 196], [444, 210], [444, 200], [414, 200]], "#2e6f8e");
  }

  // The train.
  fillRound(ctx, 44, 306, 452, 104, 18, "#31597f");
  fillRound(ctx, 44, 306, 452, 26, 13, "#eef6ff");
  ctx.fillStyle = alt.has("train-stripe") ? "#e8a13a" : "#d64550";
  ctx.fillRect(44, 384, 452, 17);
  fillRound(ctx, 44, 401, 452, 9, 4, "#22364f");
  for (let i = 0; i < 7; i++) {
    const wx = 66 + i * 62;
    const lit = i === 1 ? alt.has("train-window") : i % 2 === 0;
    windowPane(ctx, wx, 320, 40, 36, lit, "#22364f");
    if (lit && i !== 1) disc(ctx, wx + 20, 342, 9, "rgba(90,60,40,0.75)");
  }
  // Locomotive nose and lamp.
  polygon(ctx, [[496, 318], [548, 356], [548, 410], [496, 410]], "#274a6b");
  glowDisc(ctx, 536, 372, 11, "#ffe9a3", "rgba(255,220,130,0.65)");
  fillRound(ctx, 452, 272, 34, 38, 6, "#22364f");
  ellipse(ctx, 469, 258, 20, 13, "rgba(255,255,255,0.9)");
  ellipse(ctx, 492, 238, 26, 16, "rgba(255,255,255,0.75)");
  ellipse(ctx, 522, 214, 30, 18, "rgba(255,255,255,0.55)");
  for (const wx of [96, 196, 296, 396, 486]) {
    disc(ctx, wx, 424, 19, "#1c2739");
    disc(ctx, wx, 424, 8, "#8d99ae");
  }
  line(ctx, 0, 446, PANEL_W, 446, "#5d6b82", 5);
  line(ctx, 0, 458, PANEL_W, 458, "#5d6b82", 5);
  for (let x = 8; x < PANEL_W; x += 42) line(ctx, x, 442, x - 8, 462, "#7a5c3e", 7);

  // Foreground snow, platform edge and icicles.
  ctx.fillStyle = "#f7fbff";
  ctx.fillRect(0, 466, PANEL_W, 94);
  ellipse(ctx, 120, 540, 150, 26, "#e6f0fb");
  ellipse(ctx, 500, 548, 160, 24, "#e6f0fb");
  fillRound(ctx, 196, 466, 150, 14, 4, "#b9c9dd");
  const icicles = alt.has("icicle-row") ? 9 : 5;
  for (let i = 0; i < icicles; i++) {
    const ix = 210 + i * (124 / Math.max(1, icicles - 1));
    polygon(ctx, [[ix - 6, 480], [ix + 6, 480], [ix, 480 + 22 + (i % 3) * 8]], "#bfe3ff");
  }
  // Bench, suitcases and a waiting traveller.
  fillRound(ctx, 356, 492, 110, 10, 4, "#7c4a26");
  fillRound(ctx, 356, 472, 110, 9, 4, "#8a5a33");
  line(ctx, 366, 502, 362, 530, "#4a3428", 7);
  line(ctx, 456, 502, 460, 530, "#4a3428", 7);
  if (!alt.has("lost-suitcase")) {
    fillRound(ctx, 82, 452, 54, 40, 8, "#b8433f");
    line(ctx, 82, 472, 136, 472, "#7c2d2a", 5);
    ctx.strokeStyle = "#5b3a24";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(109, 452, 14, Math.PI, 0);
    ctx.stroke();
    fillRound(ctx, 92, 460, 16, 11, 2, "#ffd977");
  }
  fillRound(ctx, 142, 468, 42, 30, 7, "#2e6f8e");
  line(ctx, 142, 483, 184, 483, "#1d4a63", 4);
  disc(ctx, 332, 486, 15, "#f2c49b");
  fillRound(ctx, 316, 500, 32, 40, 10, "#7c5cbf");
  ellipse(ctx, 332, 472, 20, 8, "#d64550");
  fillRound(ctx, 318, 452, 28, 18, 8, "#d64550");
  line(ctx, 348, 512, 366, 498, "#7c5cbf", 9);

  // Snowman and platform lamp.
  disc(ctx, 502, 492, 30, "#ffffff");
  disc(ctx, 502, 444, 21, "#ffffff");
  disc(ctx, 495, 440, 3, "#26324d");
  disc(ctx, 509, 440, 3, "#26324d");
  polygon(ctx, [[502, 444], [524, 448], [502, 450]], "#e4572e");
  const scarf = alt.has("snowman-scarf") ? "#2e8b57" : "#d64550";
  fillRound(ctx, 482, 458, 42, 11, 5, scarf);
  fillRound(ctx, 512, 466, 13, 30, 5, scarf);
  line(ctx, 476, 486, 444, 464, "#7c4a26", 5);
  line(ctx, 528, 486, 556, 468, "#7c4a26", 5);
  disc(ctx, 502, 484, 3.4, "#26324d");
  disc(ctx, 502, 498, 3.4, "#26324d");
  line(ctx, 542, 470, 542, 308, "#33415e", 7);
  line(ctx, 542, 308, 542, 296, "#33415e", 7);
  if (alt.has("platform-lamp")) glowDisc(ctx, 542, 282, 15, "#fff3c4", "rgba(255,220,130,0.8)");
  else disc(ctx, 542, 282, 15, "#8d99ae");
  fillRound(ctx, 526, 262, 32, 9, 4, "#33415e");
  polygon(ctx, [[522, 264], [562, 264], [542, 244]], "#33415e");
  ellipse(ctx, 542, 246, 22, 7, "#ffffff");

  // Decorated pine at the left edge.
  pineTree(ctx, 72, 430, 210, "#1f5c46", true);
  const baubles = ["#d64550", "#ffd23f", "#7fb5d5", "#f2a7d8"];
  const brand = seededRandom(17);
  for (let i = 0; i < 14; i++) {
    const by = 262 + brand() * 140;
    const spread = (by - 230) * 0.28;
    disc(ctx, 72 + (brand() - 0.5) * 2 * spread, by, 5, baubles[i % 4]);
  }
  if (alt.has("pine-star")) {
    polygon(ctx, [[72, 218], [78, 234], [95, 235], [82, 245], [86, 261], [72, 251], [58, 261], [62, 245], [49, 235], [66, 234]], "#ffd23f");
  }
  // Falling snow, identical in both panels.
  const snow = seededRandom(23);
  for (let i = 0; i < 90; i++) disc(ctx, snow() * PANEL_W, snow() * PANEL_H, 1.6 + snow() * 2.4, "rgba(255,255,255,0.9)");
}

function fishShape(ctx, x, y, scale, bodyColour, finColour, facing = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);
  ellipse(ctx, 0, 0, 52, 30, bodyColour);
  polygon(ctx, [[-46, 0], [-82, -30], [-82, 30]], finColour);
  polygon(ctx, [[-6, -26], [18, -48], [30, -22]], finColour);
  polygon(ctx, [[2, 24], [24, 42], [32, 18]], finColour);
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 7;
  for (const sx of [-24, -2, 20]) {
    ctx.beginPath();
    ctx.moveTo(sx, -27);
    ctx.quadraticCurveTo(sx + 10, 0, sx, 27);
    ctx.stroke();
  }
  disc(ctx, 34, -8, 7, "#ffffff");
  disc(ctx, 36, -8, 3.6, "#14213d");
  ctx.strokeStyle = "#14213d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(44, 6, 8, 0.2, 1.7);
  ctx.stroke();
  ctx.restore();
}

function seaweedStrand(ctx, x, baseY, height, colour, seed) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.bezierCurveTo(x - 18, baseY - height * 0.35, x + 18, baseY - height * 0.65, x + (rand() - 0.5) * 24, baseY - height);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const ly = baseY - height * (0.25 + i * 0.18);
    ellipse(ctx, x + (i % 2 ? 14 : -14), ly, 15, 6, colour, i % 2 ? 0.6 : -0.6);
  }
}

export function paintAquarium(ctx, alt) {
  skyGradient(ctx, [[0, "#0b3d66"], [0.55, "#11608f"], [1, "#0a4a6e"]]);
  // Light rays from the surface.
  for (let ray = 0; ray < 5; ray++) {
    polygon(ctx, [[40 + ray * 130, 0], [96 + ray * 130, 0], [170 + ray * 120, 430], [96 + ray * 120, 430]], "rgba(170,225,255,0.10)");
  }
  ctx.fillStyle = "rgba(190,235,255,0.5)";
  ctx.fillRect(0, 0, PANEL_W, 10);
  const plankton = seededRandom(53);
  for (let i = 0; i < 80; i++) disc(ctx, plankton() * PANEL_W, plankton() * 470, 1.4 + plankton() * 2, "rgba(200,240,255,0.5)");

  // Jellyfish drifting at the left, friends further back.
  const jelly = (jx, jy, scale, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(jx, jy, 30 * scale, Math.PI, 0);
    ctx.quadraticCurveTo(jx + 30 * scale, jy + 16 * scale, jx + 18 * scale, jy + 12 * scale);
    ctx.quadraticCurveTo(jx + 8 * scale, jy + 20 * scale, jx, jy + 12 * scale);
    ctx.quadraticCurveTo(jx - 10 * scale, jy + 20 * scale, jx - 18 * scale, jy + 12 * scale);
    ctx.quadraticCurveTo(jx - 30 * scale, jy + 16 * scale, jx - 30 * scale, jy);
    ctx.fill();
    ctx.strokeStyle = colour;
    ctx.lineWidth = 4 * scale;
    for (let tentacle = -2; tentacle <= 2; tentacle++) {
      ctx.beginPath();
      ctx.moveTo(jx + tentacle * 11 * scale, jy + 14 * scale);
      ctx.bezierCurveTo(jx + tentacle * 14 * scale, jy + 38 * scale, jx + tentacle * 7 * scale, jy + 52 * scale, jx + tentacle * 12 * scale, jy + 74 * scale);
      ctx.stroke();
    }
    disc(ctx, jx - 10 * scale, jy - 12 * scale, 5 * scale, "rgba(255,255,255,0.65)");
  };
  jelly(92, 122, 1, alt.has("jellyfish") ? "#22d3ee" : "#f78fb3");
  jelly(540, 200, 0.62, "rgba(190,160,255,0.8)");
  jelly(356, 176, 0.5, "rgba(140,220,255,0.75)");

  // Little research submersible with its lamp.
  ellipse(ctx, 262, 112, 58, 34, "#f4b942");
  fillRound(ctx, 232, 72, 60, 22, 10, "#e8a13a");
  line(ctx, 262, 72, 262, 52, "#8a5a33", 6);
  disc(ctx, 262, 48, 7, "#d64550");
  for (const px of [228, 262, 296]) {
    disc(ctx, px, 112, 14, "#8a5a33");
    disc(ctx, px, 112, 10, px === 262 && alt.has("porthole-light") ? "#fff3c4" : "#bfe9ff");
  }
  if (alt.has("porthole-light")) {
    polygon(ctx, [[262, 126], [206, 250], [322, 250]], "rgba(255,240,180,0.28)");
    glowDisc(ctx, 262, 112, 10, "#ffffff", "rgba(255,240,180,0.85)");
  }
  polygon(ctx, [[318, 104], [352, 84], [352, 140], [318, 124]], "#e8a13a");
  disc(ctx, 352, 112, 9, "#8a5a33");

  fishShape(ctx, 182, 202, 1.05, alt.has("hero-fish") ? "#9b5de5" : "#ff8c42", alt.has("hero-fish") ? "#5a189a" : "#d64550", 1);
  fishShape(ctx, 120, 330, 0.55, "#ffd23f", "#e8a13a", 1);
  fishShape(ctx, 420, 250, 0.6, "#57cc99", "#2e8b57", -1);

  // Sea turtle paddling across the top right.
  if (!alt.has("sea-turtle")) {
    ellipse(ctx, 462, 142, 46, 30, "#3f9d63");
    ellipse(ctx, 462, 138, 34, 21, "#57b877");
    ctx.strokeStyle = "#256b45";
    ctx.lineWidth = 3;
    for (const [sx, sy] of [[442, 128], [462, 122], [482, 128], [452, 146], [474, 146]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx.stroke();
    }
    disc(ctx, 516, 134, 13, "#57b877");
    disc(ctx, 520, 130, 2.6, "#14213d");
    ellipse(ctx, 428, 168, 20, 9, "#3f9d63", 0.7);
    ellipse(ctx, 492, 170, 20, 9, "#3f9d63", -0.7);
    ellipse(ctx, 424, 116, 18, 8, "#3f9d63", -0.7);
  }

  // Bubble trail rising from the rocks.
  const bubbles = alt.has("bubble-trail") ? 9 : 5;
  for (let i = 0; i < bubbles; i++) {
    const bx = 322 + Math.sin(i * 1.7) * 14;
    const by = 392 - i * 24;
    ctx.strokeStyle = "rgba(210,245,255,0.9)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bx, by, 6 + (i % 3) * 3, 0, Math.PI * 2);
    ctx.stroke();
    disc(ctx, bx - 3, by - 3, 2, "rgba(255,255,255,0.9)");
  }

  // School of small fish.
  const school = alt.has("fish-school") ? 8 : 5;
  for (let i = 0; i < school; i++) {
    const fx = 452 + (i % 4) * 34;
    const fy = 306 + Math.floor(i / 4) * 44 + (i % 2) * 10;
    fishShape(ctx, fx, fy, 0.3, "#8ad6ff", "#2e6fbf", -1);
  }

  // Sandy floor, rocks, weed and coral.
  ctx.fillStyle = "#e6cf9e";
  ctx.beginPath();
  ctx.moveTo(0, 500);
  ctx.quadraticCurveTo(160, 472, 330, 496);
  ctx.quadraticCurveTo(480, 516, 608, 492);
  ctx.lineTo(608, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
  for (const [rx, ry, rr] of [[60, 508, 42], [250, 522, 52], [548, 516, 46], [372, 530, 38]]) {
    ellipse(ctx, rx, ry, rr, rr * 0.55, "#5d7a8c");
    ellipse(ctx, rx - rr * 0.3, ry - rr * 0.25, rr * 0.45, rr * 0.28, "#7d9db0");
  }
  seaweedStrand(ctx, 36, 530, 150, "#1f8a5a", 3);
  seaweedStrand(ctx, 576, 536, 170, "#27a06b", 4);
  seaweedStrand(ctx, 330, 540, 104, "#1f8a5a", 5);
  // Coral fan, or branching coral when altered.
  if (alt.has("coral-fan")) {
    ctx.strokeStyle = "#ff7b54";
    ctx.lineCap = "round";
    const branch = (x, y, angle, len, width, depth) => {
      if (depth === 0) { disc(ctx, x, y, 5, "#ffb59e"); return; }
      const nx = x + Math.cos(angle) * len;
      const ny = y + Math.sin(angle) * len;
      line(ctx, x, y, nx, ny, "#ff7b54", width);
      branch(nx, ny, angle - 0.45, len * 0.72, width * 0.7, depth - 1);
      branch(nx, ny, angle + 0.4, len * 0.72, width * 0.7, depth - 1);
    };
    branch(102, 516, -Math.PI / 2, 42, 11, 3);
  } else {
    ctx.fillStyle = "rgba(244,114,182,0.85)";
    ctx.beginPath();
    ctx.moveTo(102, 518);
    ctx.arc(102, 518, 58, Math.PI * 1.12, Math.PI * 1.88);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(160,40,100,0.6)";
    ctx.lineWidth = 3;
    for (let rib = 0; rib < 7; rib++) {
      const a = Math.PI * (1.16 + rib * 0.11);
      line(ctx, 102, 518, 102 + Math.cos(a) * 56, 518 + Math.sin(a) * 56, "rgba(160,40,100,0.6)", 3);
    }
  }
  // Anemones and shells.
  for (const [ax, ay] of [[196, 522], [500, 536], [70, 542]]) {
    for (let tentacle = 0; tentacle < 9; tentacle++) {
      const a = -Math.PI / 2 + (tentacle - 4) * 0.3;
      line(ctx, ax, ay, ax + Math.cos(a) * 22, ay + Math.sin(a) * 22, "#c084fc", 5);
      disc(ctx, ax + Math.cos(a) * 22, ay + Math.sin(a) * 22, 4, "#e9d5ff");
    }
  }
  // Starfish.
  const starfish = (sx, sy, colour) => {
    const points = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const r = i % 2 ? 11 : 26;
      points.push([sx + Math.cos(a) * r, sy + Math.sin(a) * r]);
    }
    polygon(ctx, points, colour);
    disc(ctx, sx, sy, 5, "#fff3e0");
  };
  starfish(176, 526, "#ff9770");
  if (alt.has("starfish")) starfish(302, 502, "#f15bb5");

  // Treasure chest, lid open or shut.
  fillRound(ctx, 384, 482, 82, 46, 7, "#7c4a26");
  for (const strapX of [398, 440]) fillRound(ctx, strapX, 482, 12, 46, 3, "#4a3428");
  if (alt.has("treasure-lid")) {
    ctx.save();
    ctx.translate(384, 484);
    ctx.rotate(-0.85);
    fillRound(ctx, 0, -30, 82, 30, 12, "#96622f");
    ctx.restore();
    for (let coin = 0; coin < 9; coin++) disc(ctx, 396 + (coin % 5) * 15, 478 - Math.floor(coin / 5) * 10, 8, "#ffd23f");
    disc(ctx, 424, 462, 7, "#f15bb5");
    disc(ctx, 404, 466, 6, "#22d3ee");
  } else {
    ctx.fillStyle = "#96622f";
    ctx.beginPath();
    ctx.moveTo(384, 484);
    ctx.quadraticCurveTo(425, 448, 466, 484);
    ctx.closePath();
    ctx.fill();
    for (const strapX of [398, 440]) fillRound(ctx, strapX, 458, 12, 26, 3, "#4a3428");
  }
  fillRound(ctx, 416, 486, 18, 20, 4, "#ffd23f");
  disc(ctx, 425, 494, 4, "#8c5a1d");
  // A crab keeping watch.
  ellipse(ctx, 140, 470, 24, 15, "#e4572e");
  disc(ctx, 132, 452, 5, "#ffffff");
  disc(ctx, 148, 452, 5, "#ffffff");
  disc(ctx, 132, 452, 2.4, "#14213d");
  disc(ctx, 148, 452, 2.4, "#14213d");
  disc(ctx, 108, 458, 13, "#e4572e");
  disc(ctx, 172, 458, 13, "#e4572e");
  for (let leg = 0; leg < 3; leg++) {
    line(ctx, 120, 480 + leg * 4, 98, 490 + leg * 6, "#c7431f", 5);
    line(ctx, 160, 480 + leg * 4, 182, 490 + leg * 6, "#c7431f", 5);
  }
}

function rooftopHouse(ctx, x, baseY, w, h, wall, roof) {
  fillRound(ctx, x, baseY - h, w, h, 4, wall);
  polygon(ctx, [[x - 10, baseY - h], [x + w + 10, baseY - h], [x + w - 18, baseY - h - 42], [x + 18, baseY - h - 42]], roof);
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 3;
  for (let row = 0; row < 3; row++) {
    line(ctx, x - 4 + row * 7, baseY - h - 12 - row * 12, x + w + 4 - row * 7, baseY - h - 12 - row * 12, "rgba(0,0,0,0.22)", 3);
  }
}

export function paintRooftopFestival(ctx, alt) {
  skyGradient(ctx, [[0, "#101736"], [0.6, "#232a52"], [1, "#3d2c55"]]);
  starField(ctx, 71, 110, 300);
  // Moon, full or crescent.
  glowDisc(ctx, 520, 82, 30, "#f6ead2", "rgba(240,230,200,0.4)");
  if (alt.has("moon-phase")) disc(ctx, 536, 72, 26, "#1a2148");
  else {
    disc(ctx, 510, 74, 6, "rgba(200,190,160,0.7)");
    disc(ctx, 530, 94, 8, "rgba(200,190,160,0.6)");
    disc(ctx, 518, 88, 4, "rgba(200,190,160,0.7)");
  }
  // Fireworks.
  const firework = (fx, fy, colour, seed) => {
    const rand = seededRandom(seed);
    for (let spark = 0; spark < 16; spark++) {
      const a = (spark / 16) * Math.PI * 2;
      const len = 34 + rand() * 22;
      line(ctx, fx + Math.cos(a) * 8, fy + Math.sin(a) * 8, fx + Math.cos(a) * len, fy + Math.sin(a) * len, colour, 3);
      disc(ctx, fx + Math.cos(a) * len, fy + Math.sin(a) * len, 3, colour);
    }
    disc(ctx, fx, fy, 5, "#ffffff");
  };
  firework(120, 84, "#f2a7d8", 8);
  firework(330, 64, "#8ad6ff", 9);
  if (alt.has("festival-kite")) {
    polygon(ctx, [[182, 78], [210, 112], [182, 150], [154, 112]], "#ffd23f");
    polygon(ctx, [[182, 78], [210, 112], [182, 112]], "#e63946");
    line(ctx, 182, 150, 168, 206, "rgba(255,255,255,0.65)", 2);
    for (let bow = 0; bow < 3; bow++) disc(ctx, 178 - bow * 4, 164 + bow * 16, 5, "#f15bb5");
  }

  // Back row of rooftops.
  rooftopHouse(ctx, -20, 420, 170, 150, "#4a3a63", "#6d3b57");
  rooftopHouse(ctx, 170, 400, 180, 170, "#54406e", "#7c4453");
  rooftopHouse(ctx, 380, 420, 170, 150, "#46365e", "#63385a");
  rooftopHouse(ctx, 520, 400, 140, 180, "#50406a", "#74415a");
  for (const [wx, wy] of [[30, 330], [86, 330], [220, 300], [286, 300], [430, 330], [560, 290]]) {
    windowPane(ctx, wx, wy, 26, 34, true, "#2c2340");
  }
  // Chimney and its smoke puffs.
  fillRound(ctx, 438, 238, 28, 52, 4, "#7a4a3a");
  fillRound(ctx, 434, 230, 36, 12, 4, "#5d4037");
  const puffs = alt.has("chimney-smoke") ? 5 : 3;
  for (let puff = 0; puff < puffs; puff++) {
    ellipse(ctx, 452 + puff * 13, 214 - puff * 22, 15 + puff * 4, 11 + puff * 3, `rgba(230,235,255,${0.85 - puff * 0.13})`);
  }
  // Cat strolling the middle roof ridge.
  const catX = alt.has("roof-cat") ? 326 : 278;
  line(ctx, 190, 240, 420, 240, "rgba(0,0,0,0.25)", 4);
  catSilhouette(ctx, catX, 226, 0.92, "#12172e");

  // Strings of lanterns between the roofs.
  const lanternString = (x1, y1, x2, y2, count, specialIndex, specialColour) => {
    ctx.strokeStyle = "rgba(240,230,200,0.55)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 44, x2, y2);
    ctx.stroke();
    const colours = ["#e63946", "#f4b942", "#f2a7d8", "#1fb6a6"];
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const lx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const ly = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 44) + t * t * y2;
      paperLantern(ctx, lx, ly + 20, 14, i === specialIndex ? specialColour : colours[i % 4], true);
    }
  };
  lanternString(24, 238, 300, 218, 6, -1, "#ffffff");
  lanternString(300, 218, 592, 232, 6, -1, "#ffffff");
  // A high wire across the sky; one of its lanterns changes colour.
  ctx.strokeStyle = "rgba(240,230,200,0.55)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(286, 96);
  ctx.quadraticCurveTo(430, 148, 584, 104);
  ctx.stroke();
  paperLantern(ctx, 340, 128, 14, "#e63946", true);
  paperLantern(ctx, 422, 142, 16, alt.has("string-lantern") ? "#22d3ee" : "#f4b942", true);
  paperLantern(ctx, 502, 130, 14, "#f2a7d8", true);

  // Front row of houses.
  rooftopHouse(ctx, -30, 560, 220, 150, "#6d4a63", alt.has("tile-patch") ? "#2e8b8b" : "#8c4a5a");
  rooftopHouse(ctx, 210, 560, 210, 170, "#7a5266", "#96506a");
  rooftopHouse(ctx, 440, 560, 200, 150, "#68465e", "#84465f");
  // Tile patch detail on the left roof.
  if (alt.has("tile-patch")) {
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 3;
    for (let row = 0; row < 3; row++) line(ctx, 44, 376 + row * 13, 140, 376 + row * 13, "rgba(255,255,255,0.35)", 3);
  }
  // Rooftop lantern on a stand.
  line(ctx, 122, 392, 122, 330, "#3a2c22", 6);
  paperLantern(ctx, 122, 302, 20, alt.has("roof-lantern") ? "#ffd977" : "#6d7a8c", alt.has("roof-lantern"));
  paperLantern(ctx, 540, 392, 16, "#e63946", true);
  paperLantern(ctx, 262, 356, 15, "#f4b942", true);

  // Curtained window on the middle house.
  fillRound(ctx, 168, 368, 72, 76, 6, "#3a2c40");
  fillRound(ctx, 174, 374, 60, 64, 4, "#ffd977");
  if (alt.has("curtain-pattern")) {
    for (let dot = 0; dot < 10; dot++) {
      disc(ctx, 182 + (dot % 2) * 14, 384 + Math.floor(dot / 2) * 12, 4, "#d64550");
      disc(ctx, 214 + (dot % 2) * 14, 384 + Math.floor(dot / 2) * 12, 4, "#d64550");
    }
  } else {
    for (let stripe = 0; stripe < 3; stripe++) {
      ctx.fillStyle = "#d64550";
      ctx.fillRect(176 + stripe * 9, 374, 5, 64);
      ctx.fillRect(208 + stripe * 9, 374, 5, 64);
    }
  }
  polygon(ctx, [[174, 374], [202, 374], [188, 438], [174, 438]], "rgba(214,69,80,0.28)");
  polygon(ctx, [[234, 374], [206, 374], [220, 438], [234, 438]], "rgba(214,69,80,0.28)");
  line(ctx, 204, 374, 204, 438, "#3a2c40", 4);
  for (const [wx, wy] of [[36, 478], [286, 470], [352, 470], [478, 478], [540, 478]]) {
    windowPane(ctx, wx, wy, 30, 40, true, "#3a2c40");
  }
  // Banner between the front houses.
  line(ctx, 326, 330, 398, 330, "#3a2c22", 5);
  fillRound(ctx, 330, 330, 64, 66, 6, "#7c2d3e");
  fillRound(ctx, 336, 336, 52, 54, 5, "#fff3e0");
  if (alt.has("banner-symbol")) {
    polygon(ctx, [[362, 344], [368, 358], [383, 359], [371, 368], [375, 382], [362, 374], [349, 382], [353, 368], [341, 359], [356, 358]], "#e8a13a");
  } else {
    disc(ctx, 362, 362, 19, "#e8a13a");
    disc(ctx, 371, 355, 16, "#fff3e0");
  }
  // Balcony with flower boxes.
  fillRound(ctx, 492, 492, 104, 12, 4, "#5d4037");
  for (let rail = 0; rail < 7; rail++) line(ctx, 500 + rail * 15, 492, 500 + rail * 15, 466, "#3a2c40", 4);
  line(ctx, 492, 466, 596, 466, "#3a2c40", 5);
  fillRound(ctx, 500, 448, 88, 20, 6, "#8a5a33");
  const blooms = alt.has("balcony-flowers") ? 9 : 5;
  const bloomColours = ["#f15bb5", "#ffd23f", "#ff8c42", "#f2a7d8"];
  for (let bloom = 0; bloom < blooms; bloom++) {
    const bx = 512 + bloom * (64 / Math.max(1, blooms - 1));
    disc(ctx, bx, 444 - (bloom % 2) * 7, 8, bloomColours[bloom % 4]);
    disc(ctx, bx, 444 - (bloom % 2) * 7, 3, "#fff3e0");
    ellipse(ctx, bx - 8, 452, 9, 4, "#2e8b57", -0.5);
  }
  // Neighbours watching from a roof terrace.
  for (const [px, coat] of [[96, "#2e6f8e"], [132, "#d64550"]]) {
    disc(ctx, px, 486, 12, "#f2c49b");
    fillRound(ctx, px - 13, 498, 26, 34, 9, coat);
    ellipse(ctx, px, 474, 15, 6, "#33415e");
  }
  fillRound(ctx, 60, 532, 110, 10, 4, "#5d4037");
  paperLantern(ctx, 196, 508, 14, "#1fb6a6", true);
  catSilhouette(ctx, 452, 528, 0.8, "#12172e");
}

const PAINTERS = {
  "harbor-dawn": paintHarborDawn,
  "greenhouse": paintGreenhouse,
  "night-market": paintNightMarket,
  "snowy-station": paintSnowyStation,
  "aquarium": paintAquarium,
  "rooftop-festival": paintRooftopFestival,
};

export function paintScene(ctx, sceneId, alteredIds) {
  const painter = PAINTERS[sceneId];
  if (!painter) throw new Error(`unknown scene ${sceneId}`);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();
  painter(ctx, alteredIds);
  ctx.restore();
}

export function alteredSetFor(scene) {
  return new Set(scene.differences.map((entry) => entry.id));
}
