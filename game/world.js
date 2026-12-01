// THE GREENHOUSE — GREYMAW v7b. The painted world. One job: draw the greenhouse,
// the snow, the wolves, the wraith and the numbers written IN the world, on a 1280x800 canvas.
// Deterministic: every random value comes from mulberry32 with a fixed seed — two renders
// of the same shot are byte-identical. No Date, no Math.random, no network, no images.
const WORLD = {};
WORLD.W = 1280;
WORLD.H = 800;

WORLD.rng = function (seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

WORLD.sky = function (ctx, dawn) {
  const g = ctx.createLinearGradient(0, 0, 0, 340);
  if (dawn) { g.addColorStop(0, "#ffd9a8"); g.addColorStop(0.55, "#ffb98a"); g.addColorStop(1, "#ffe9c9"); }
  else { g.addColorStop(0, "#070d24"); g.addColorStop(0.6, "#12224e"); g.addColorStop(1, "#2a3f6e"); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 340);
  const r = WORLD.rng(11);
  if (!dawn) {
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = "rgba(255,255,255," + (0.25 + r() * 0.6).toFixed(2) + ")";
      ctx.fillRect(r() * 1280, r() * 280, 2, 2);
    }
    ctx.fillStyle = "#f4ecd8";
    ctx.beginPath(); ctx.arc(1120, 90, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d9cfb2";
    ctx.beginPath(); ctx.arc(1108, 82, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1132, 100, 6, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = "#fff3c4";
    ctx.beginPath(); ctx.arc(1120, 90, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,220,140,0.35)";
    ctx.beginPath(); ctx.arc(1120, 90, 80, 0, Math.PI * 2); ctx.fill();
  }
  // distant pine line
  ctx.fillStyle = dawn ? "#5a6e8a" : "#0b1730";
  const r2 = WORLD.rng(23);
  for (let x = 0; x < 1280; x += 26) {
    const h = 40 + r2() * 70;
    ctx.beginPath();
    ctx.moveTo(x, 340); ctx.lineTo(x + 13, 340 - h); ctx.lineTo(x + 26, 340);
    ctx.closePath(); ctx.fill();
  }
};

WORLD.snow = function (ctx, dawn) {
  const g = ctx.createLinearGradient(0, 300, 0, 800);
  if (dawn) { g.addColorStop(0, "#f2d9b8"); g.addColorStop(0.4, "#e8eefb"); g.addColorStop(1, "#f4f8ff"); }
  else { g.addColorStop(0, "#8fa8d0"); g.addColorStop(0.45, "#b9cbe8"); g.addColorStop(1, "#dce8fb"); }
  ctx.fillStyle = g; ctx.fillRect(0, 300, 1280, 500);
  const r = WORLD.rng(37);
  for (let i = 0; i < 26; i++) { // drifts
    ctx.fillStyle = dawn ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(r() * 1280, 330 + r() * 460, 60 + r() * 130, 12 + r() * 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = dawn ? "rgba(120,90,60,0.25)" : "rgba(90,110,160,0.4)"; // footprints path
  ctx.lineWidth = 2;
  const r3 = WORLD.rng(41);
  for (let i = 0; i < 14; i++) {
    const x = 180 + i * 18 + r3() * 8, y = 690 + i * 6;
    ctx.beginPath(); ctx.ellipse(x, y, 5, 3, 0, 0, Math.PI * 2); ctx.stroke();
  }
};

WORLD.greenhouse = function (ctx, dawn) {
  // warm interior glow (the contrast: warm orange inside, cold blue outside)
  const glow = ctx.createRadialGradient(640, 480, 40, 640, 480, 330);
  glow.addColorStop(0, dawn ? "rgba(255,190,90,0.85)" : "rgba(255,170,60,0.9)");
  glow.addColorStop(0.6, dawn ? "rgba(255,160,70,0.45)" : "rgba(255,140,40,0.45)");
  glow.addColorStop(1, "rgba(255,140,40,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.ellipse(640, 480, 330, 260, 0, 0, Math.PI * 2); ctx.fill();
  // glass body
  ctx.fillStyle = dawn ? "rgba(255,220,150,0.5)" : "rgba(255,190,100,0.55)";
  ctx.fillRect(380, 380, 520, 260);
  // arched roof
  ctx.beginPath();
  ctx.moveTo(380, 380); ctx.lineTo(380, 340);
  ctx.quadraticCurveTo(640, 220, 900, 340); ctx.lineTo(900, 380); ctx.closePath();
  ctx.fillStyle = dawn ? "rgba(255,220,150,0.5)" : "rgba(255,190,100,0.55)";
  ctx.fill();
  // roof glow
  const rg = ctx.createRadialGradient(640, 330, 20, 640, 330, 260);
  rg.addColorStop(0, "rgba(255,200,90,0.55)"); rg.addColorStop(1, "rgba(255,200,90,0)");
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.moveTo(380, 380); ctx.lineTo(380, 340);
  ctx.quadraticCurveTo(640, 220, 900, 340); ctx.lineTo(900, 380); ctx.closePath(); ctx.fill();
  // frame: dark wood mullions + border
  ctx.strokeStyle = "#4a2f18"; ctx.lineWidth = 6;
  ctx.strokeRect(380, 380, 520, 260);
  ctx.beginPath(); ctx.moveTo(380, 380); ctx.lineTo(380, 340);
  ctx.quadraticCurveTo(640, 220, 900, 340); ctx.lineTo(900, 380); ctx.stroke();
  ctx.lineWidth = 4;
  for (let x = 445; x < 900; x += 65) { ctx.beginPath(); ctx.moveTo(x, 380); ctx.lineTo(x, 640); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(380, 470); ctx.lineTo(900, 470); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(380, 555); ctx.lineTo(900, 555); ctx.stroke();
  // frost on the glass edges (pale blue-white)
  ctx.strokeStyle = dawn ? "rgba(190,225,255,0.5)" : "rgba(200,230,255,0.85)";
  ctx.lineWidth = 3;
  const r = WORLD.rng(53);
  for (let i = 0; i < 22; i++) {
    const x = 385 + r() * 510, y = 385 + r() * 250;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + 8 + r() * 14, y + 3); ctx.lineTo(x + 4, y + 10 + r() * 10);
    ctx.stroke();
  }
  // door (centre bottom)
  ctx.fillStyle = "#5a3a1e"; ctx.fillRect(600, 520, 80, 120);
  ctx.strokeStyle = "#2e1c0c"; ctx.lineWidth = 4; ctx.strokeRect(600, 520, 80, 120);
  ctx.fillStyle = "#ffd27a"; ctx.beginPath(); ctx.arc(668, 580, 4, 0, Math.PI * 2); ctx.fill();
};

WORLD.beds = function (ctx, dawn) {
  // three seed beds inside the greenhouse: rows of green plants
  const beds = [[430, 585], [430, 610], [560, 585]];
  for (let b = 0; b < 3; b++) {
    const bx = beds[b][0], by = beds[b][1];
    ctx.fillStyle = "#3d2812"; ctx.fillRect(bx, by, 120, 16);
    const r = WORLD.rng(67 + b);
    for (let i = 0; i < 6; i++) {
      const x = bx + 12 + i * 18, y = by + 2;
      const h = 12 + r() * 14;
      ctx.strokeStyle = dawn ? "#2f7a2f" : "#3fae4a"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
      ctx.fillStyle = dawn ? "#5ec95e" : "#7be07b";
      ctx.beginPath(); ctx.ellipse(x - 4, y - h, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x + 4, y - h - 2, 5, 3, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,240,150,0.9)";
      ctx.beginPath(); ctx.arc(x, y - h - 4, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  // "SEEDS 8" written ON the seed beds
  ctx.font = "bold 15px Georgia, 'Times New Roman', serif";
  ctx.fillStyle = "#e8f5d0";
  ctx.fillText("SEEDS 8", 445, 598);
};

WORLD.furnace = function (ctx, dawn) {
  // stone furnace with a painted fire: 3 tongues + white-hot core + glow pool + embers + smoke
  // at dawn the fire is out — embers only
  ctx.fillStyle = "#5c5a58"; ctx.fillRect(730, 540, 90, 100);
  ctx.fillStyle = "#3a3836"; ctx.fillRect(745, 560, 60, 60);
  const g = ctx.createRadialGradient(775, 590, 5, 775, 590, 90);
  g.addColorStop(0, dawn ? "rgba(255,180,90,0.35)" : "rgba(255,220,120,0.9)");
  g.addColorStop(0.5, dawn ? "rgba(255,140,40,0.2)" : "rgba(255,140,40,0.5)");
  g.addColorStop(1, "rgba(255,140,40,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(775, 620, 90, 30, 0, 0, Math.PI * 2); ctx.fill();
  if (!dawn) {
    // three irregular tongues
    const tongues = [[758, 590, 14, 34], [775, 585, 18, 44], [792, 590, 13, 30]];
    for (const t of tongues) {
      ctx.fillStyle = "#ff7a1a";
      ctx.beginPath(); ctx.moveTo(t[0] - t[2], t[1]);
      ctx.quadraticCurveTo(t[0] - t[2] * 0.4, t[1] - t[3], t[0], t[1] - t[3] - 8);
      ctx.quadraticCurveTo(t[0] + t[2] * 0.4, t[1] - t[3], t[0] + t[2], t[1]);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "#fff3b0";
    ctx.beginPath(); ctx.ellipse(775, 592, 12, 16, 0, 0, Math.PI * 2); ctx.fill();
  }
  // stone circle + logs
  ctx.fillStyle = "#8a8578";
  const r = WORLD.rng(71);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(775 + Math.cos(a) * 52, 622 + Math.sin(a) * 14, 6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = "#6b4423"; ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(752 + i * 14, 626); ctx.lineTo(760 + i * 14, 612); ctx.stroke();
  }
  // embers + smoke
  ctx.fillStyle = "#ffb347";
  for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.arc(748 + r() * 54, 560 + r() * 30, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "rgba(200,200,210,0.4)";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(775 + (r() - 0.5) * 30, 540 - i * 22, 10 + i * 4, 0, Math.PI * 2); ctx.fill();
  }
};

WORLD.props = function (ctx, dawn) {
  // woodpile + seed sacks + barrel + lantern post + beacon tower
  ctx.fillStyle = "#6b4423";
  for (let i = 0; i < 5; i++) { ctx.fillRect(330 + (i % 3) * 16, 580 - Math.floor(i / 3) * 12, 14, 10); }
  ctx.fillStyle = "#c9b18a";
  ctx.beginPath(); ctx.ellipse(320, 640, 26, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(352, 644, 22, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#7a5230"; ctx.fillRect(920, 600, 34, 44);
  ctx.strokeStyle = "#4a2f18"; ctx.lineWidth = 3; ctx.strokeRect(920, 600, 34, 44);
  // lantern post with warm lantern
  ctx.strokeStyle = "#2e1c0c"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(880, 640); ctx.lineTo(880, 500); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(880, 500); ctx.lineTo(906, 500); ctx.stroke();
  const g = ctx.createRadialGradient(906, 516, 4, 906, 516, 60);
  g.addColorStop(0, "rgba(255,210,110,0.9)"); g.addColorStop(1, "rgba(255,210,110,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(906, 516, 60, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd27a"; ctx.fillRect(898, 506, 16, 20);
  ctx.strokeStyle = "#2e1c0c"; ctx.lineWidth = 2; ctx.strokeRect(898, 506, 16, 20);
  // beacon tower (left) with lit beacon
  ctx.strokeStyle = "#3d2716"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(180, 640); ctx.lineTo(196, 480); ctx.moveTo(212, 640); ctx.lineTo(196, 480); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(184, 560); ctx.lineTo(208, 560); ctx.stroke();
  const bg = ctx.createRadialGradient(196, 470, 4, 196, 470, 70);
  bg.addColorStop(0, "rgba(255,220,120,0.95)"); bg.addColorStop(1, "rgba(255,220,120,0)");
  ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(196, 470, 70, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffdf80"; ctx.beginPath(); ctx.arc(196, 470, 12, 0, Math.PI * 2); ctx.fill();
  // MISO the cat on the barrel
  ctx.fillStyle = "#e8963c";
  ctx.beginPath(); ctx.ellipse(937, 596, 14, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(950, 586, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(944, 580); ctx.lineTo(946, 572); ctx.lineTo(949, 579); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(952, 579); ctx.lineTo(955, 572); ctx.lineTo(957, 580); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#e8963c"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(924, 600); ctx.quadraticCurveTo(912, 590, 918, 578); ctx.stroke();
};

WORLD.rings = function (ctx, dawn) {
  // warmth ring: gold ring ON THE GROUND, live radius 9m
  ctx.strokeStyle = dawn ? "rgba(212,160,23,0.7)" : "#d4a017";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(640, 648, 300, 62, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(255,210,110,0.5)"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.ellipse(640, 648, 300, 62, 0, 0, Math.PI * 2); ctx.stroke();
  // frost line: pale-blue ellipse creeping in at 8m
  ctx.strokeStyle = dawn ? "rgba(160,210,255,0.5)" : "#9fd4ff";
  ctx.lineWidth = 4; ctx.setLineDash([14, 8]);
  ctx.beginPath(); ctx.ellipse(640, 648, 390, 92, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  const r = WORLD.rng(83);
  for (let i = 0; i < 12; i++) {
    const a = r() * Math.PI * 2;
    const x = 640 + Math.cos(a) * 390, y = 648 + Math.sin(a) * 92;
    ctx.strokeStyle = "rgba(200,230,255,0.9)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 8); ctx.moveTo(x, y); ctx.lineTo(x - 6, y - 8); ctx.stroke();
  }
  // numbers written ON the ground / snow (kept above the HUD plaques at y=640)
  ctx.font = "bold 17px Georgia, 'Times New Roman', serif";
  ctx.fillStyle = "#ffd76a";
  ctx.fillText("WARMTH 9m", 235, 632);
  ctx.fillStyle = "#7fb8e8";
  ctx.fillText("FROST AT 8m", 140, 600);
  // outer wall: a fence segment on the right flank, above the HUD
  ctx.fillStyle = "#7a5230"; ctx.fillRect(970, 606, 250, 26);
  ctx.strokeStyle = "#4a2f18"; ctx.lineWidth = 3; ctx.strokeRect(970, 606, 250, 26);
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 13px Georgia, 'Times New Roman', serif";
  ctx.fillText(dawn ? "WALL 3 · HELD" : "WALL 3 · BURN IT? +40s FIRE", 980, 624);
};

WORLD.wolf = function (ctx, x, y, s, col, eye, name, lunging) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (lunging) ctx.rotate(-0.18);
  // tail
  ctx.strokeStyle = col; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-42, -8); ctx.quadraticCurveTo(-58, -16, -56, -2); ctx.stroke();
  // body (long, low — a wolf, not a dog)
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(0, 0, 52, 15, 0, 0, Math.PI * 2); ctx.fill();
  // legs
  ctx.strokeStyle = col; ctx.lineWidth = 7;
  const legY = lunging ? -14 : 0;
  for (const lx of [-32, -12, 12, 32]) {
    ctx.beginPath(); ctx.moveTo(lx, 10); ctx.lineTo(lx + (lunging ? 10 : 0), 34 + legY); ctx.stroke();
  }
  // head + snout + ears (bigger head, pointed snout, visible ears)
  ctx.beginPath(); ctx.arc(50, -14, 17, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(58, -6); ctx.lineTo(74, -2); ctx.lineTo(58, 2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(38, -28); ctx.lineTo(42, -42); ctx.lineTo(50, -29); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(52, -29); ctx.lineTo(58, -42); ctx.lineTo(60, -28); ctx.closePath(); ctx.fill();
  // glowing eyes
  ctx.fillStyle = eye;
  ctx.beginPath(); ctx.arc(54, -17, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(46, -18, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (name) {
    ctx.font = "bold 13px Georgia, 'Times New Roman', serif";
    ctx.lineWidth = 3; ctx.strokeStyle = "#2e1c0c";
    ctx.strokeText(name, x - 30, y - 52);
    ctx.fillStyle = "#ffb3b3";
    ctx.fillText(name, x - 30, y - 52);
  }
};

WORLD.wolves = function (ctx, dawn, dist) {
  const d = dawn ? 1.45 : 1; // dawn: the pack retreats
  const spots = [
    { x: 1010, y: 430, s: 1.8, c: "#e8e8e8", e: "#ff2a2a", n: "GREYMAW · 11m", l: false },
    { x: 240, y: 470, s: 1.0, c: "#5a5a66", e: "#ffb347", n: null, l: true },
    { x: 1080, y: 560, s: 0.95, c: "#3d3d48", e: "#ffb347", n: null, l: false },
    { x: 120, y: 560, s: 0.9, c: "#6e6e7a", e: "#ffb347", n: null, l: false },
    { x: 1150, y: 680, s: 1.0, c: "#4a4a55", e: "#ffb347", n: null, l: false },
    { x: 90, y: 700, s: 0.85, c: "#3d3d48", e: "#ffb347", n: null, l: false },
    { x: 1220, y: 470, s: 0.9, c: "#5a5a66", e: "#ffb347", n: null, l: false },
    { x: 330, y: 740, s: 0.85, c: "#6e6e7a", e: "#ffb347", n: null, l: false }
  ];
  // red threat ring around GREYMAW
  if (!dawn) {
    ctx.strokeStyle = "rgba(255,42,42,0.85)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(1010, 448, 95, 26, 0, 0, Math.PI * 2); ctx.stroke();
  }
  for (const w of spots) {
    const x = 640 + (w.x - 640) * d, y = 330 + (w.y - 330) * d;
    const s = w.s / (dawn ? 1.25 : 1);
    WORLD.wolf(ctx, x, y, s, w.c, w.e, dawn ? null : w.n, w.l && !dawn);
  }
  if (!dawn) {
    // LUNGE! over the lunging wolf + the beam hit number
    ctx.font = "bold 26px Georgia, 'Times New Roman', serif";
    ctx.fillStyle = "#ff2a2a";
    ctx.fillText("LUNGE!", 196, 420);
    ctx.font = "bold 20px Georgia, 'Times New Roman', serif";
    ctx.fillStyle = "#ffd76a";
    ctx.fillText("−12", 1108, 250);
  }
};

WORLD.wraith = function (ctx, dawn) {
  if (dawn) return; // the wraith is gone at dawn
  ctx.save();
  ctx.globalAlpha = 0.92;
  // fog wisps around it
  ctx.fillStyle = "rgba(190,215,245,0.25)";
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.ellipse(1120 + (i - 2) * 36, 330 + (i % 2) * 40, 60, 18, 0, 0, Math.PI * 2); ctx.fill();
  }
  // hooded figure: pale blue, tattered cloak
  ctx.fillStyle = "#cfe8ff";
  ctx.beginPath();
  ctx.moveTo(1120, 180);
  ctx.quadraticCurveTo(1090, 200, 1088, 250);
  ctx.lineTo(1078, 330); ctx.lineTo(1096, 316); ctx.lineTo(1104, 340); ctx.lineTo(1116, 318);
  ctx.lineTo(1128, 342); ctx.lineTo(1138, 320); ctx.lineTo(1150, 336); ctx.lineTo(1152, 250);
  ctx.quadraticCurveTo(1150, 200, 1120, 180);
  ctx.closePath(); ctx.fill();
  // hollow face + pale-blue eyes
  ctx.fillStyle = "#0a1830";
  ctx.beginPath(); ctx.ellipse(1120, 218, 16, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#9fd4ff";
  ctx.beginPath(); ctx.arc(1113, 214, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1127, 214, 3.5, 0, Math.PI * 2); ctx.fill();
  // icy shards
  ctx.strokeStyle = "#bfe3ff"; ctx.lineWidth = 2;
  const r = WORLD.rng(97);
  for (let i = 0; i < 7; i++) {
    const x = 1085 + r() * 70, y = 250 + r() * 80;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 5, y - 12); ctx.lineTo(x + 10, y); ctx.stroke();
  }
  ctx.restore();
};

WORLD.ash = function (ctx, dawn) {
  // Ash the keeper: dark coat, hood, watering can arcing blue water to the beds,
  // lantern in the other hand whose beam hits the wraith
  const x = 700, y = 560;
  // lantern beam: a light cone from the lantern to the wraith
  if (!dawn) {
    const bg = ctx.createLinearGradient(x + 30, y - 20, 1120, 230);
    bg.addColorStop(0, "rgba(255,215,120,0.55)"); bg.addColorStop(1, "rgba(255,215,120,0.06)");
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(x + 30, y - 20); ctx.lineTo(1104, 200); ctx.lineTo(1136, 250); ctx.closePath(); ctx.fill();
  }
  // body + hood
  ctx.fillStyle = "#2e2118";
  ctx.beginPath(); ctx.ellipse(x, y, 16, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 30, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1c130c";
  ctx.beginPath(); ctx.moveTo(x - 12, y - 32); ctx.lineTo(x, y - 48); ctx.lineTo(x + 12, y - 32); ctx.closePath(); ctx.fill();
  // legs
  ctx.strokeStyle = "#2e2118"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - 6, y + 22); ctx.lineTo(x - 8, y + 44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6, y + 22); ctx.lineTo(x + 8, y + 44); ctx.stroke();
  // watering can + blue water arc to the beds
  ctx.fillStyle = "#7a8a99"; ctx.fillRect(x - 34, y - 6, 16, 12);
  ctx.strokeStyle = "#7a8a99"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 34, y - 6); ctx.lineTo(x - 44, y - 14); ctx.stroke();
  if (!dawn) {
    ctx.strokeStyle = "rgba(120,190,255,0.9)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 44, y - 14);
    ctx.quadraticCurveTo(x - 90, y - 40, x - 130, y + 6); ctx.stroke();
    ctx.fillStyle = "rgba(120,190,255,0.9)";
    const r = WORLD.rng(113);
    for (let i = 0; i < 8; i++) {
      const t = r();
      const px = (1 - t) * (1 - t) * (x - 44) + 2 * (1 - t) * t * (x - 90) + t * t * (x - 130);
      const py = (1 - t) * (1 - t) * (y - 14) + 2 * (1 - t) * t * (y - 40) + t * t * (y + 6);
      ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.font = "bold 16px Georgia, 'Times New Roman', serif";
    ctx.fillStyle = "#9fdcff";
    ctx.fillText("+2 PLANTS", 445, 520);
    ctx.fillStyle = "#ffd76a";
    ctx.fillText("+4 SEEDS", 445, 540);
  }
  // lantern in the other hand
  ctx.fillStyle = "#ffd27a"; ctx.fillRect(x + 22, y - 24, 12, 16);
  ctx.strokeStyle = "#2e1c0c"; ctx.lineWidth = 2; ctx.strokeRect(x + 22, y - 24, 12, 16);
};

WORLD.snowfall = function (ctx, dawn) {
  const r = WORLD.rng(127);
  for (let i = 0; i < (dawn ? 30 : 120); i++) {
    ctx.fillStyle = "rgba(255,255,255," + (0.3 + r() * 0.5).toFixed(2) + ")";
    ctx.beginPath(); ctx.arc(r() * 1280, r() * 800, 1 + r() * 2.5, 0, Math.PI * 2); ctx.fill();
  }
};

WORLD.draw = function (ctx, shot, S) {
  const dawn = shot === "dawn";
  WORLD.sky(ctx, dawn);
  WORLD.snow(ctx, dawn);
  WORLD.greenhouse(ctx, dawn);
  WORLD.beds(ctx, dawn);
  WORLD.furnace(ctx, dawn);
  WORLD.props(ctx, dawn);
  WORLD.rings(ctx, dawn);
  WORLD.wolves(ctx, dawn, S.wolves);
  WORLD.wraith(ctx, dawn);
  WORLD.ash(ctx, dawn);
  WORLD.snowfall(ctx, dawn);
};
window.WORLD = WORLD;
