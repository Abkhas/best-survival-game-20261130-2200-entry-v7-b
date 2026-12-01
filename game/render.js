// THE GREENHOUSE — GREYMAW v7b. HUD + the four shots. One job: paint the interface in the
// same art as the world (wood plaque + frosted glass + one serif font + fire gold vs frost
// blue), grouped in 5 edge clusters, centre frame = world. Deterministic: no Date, no
// Math.random. Counts text blocks in RENDER.blocks for the checks file.
const RENDER = {};
RENDER.FONT = "Georgia, 'Times New Roman', 'DejaVu Serif', serif";
RENDER.blocks = 0;
RENDER.lastBlocks = 0;

RENDER.plaque = function (ctx, x, y, w, h) {
  // wood plaque: brown fill + grain + dark border + gold border + frosted top edge
  ctx.fillStyle = "#5a3a1e";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  for (let i = 0; i < 4; i++) ctx.fillRect(x + 6, y + 10 + i * ((h - 16) / 4), w - 12, 2);
  ctx.strokeStyle = "#2e1c0c"; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = "#d4a017"; ctx.lineWidth = 2; ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
  const fg = ctx.createLinearGradient(0, y, 0, y + 14);
  fg.addColorStop(0, "rgba(191,227,255,0.5)"); fg.addColorStop(1, "rgba(191,227,255,0)");
  ctx.fillStyle = fg; ctx.fillRect(x + 4, y + 4, w - 8, 14);
};

RENDER.bar = function (ctx, x, y, w, val, max, col) {
  ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x, y, w, 10);
  ctx.fillStyle = col; ctx.fillRect(x, y, Math.max(2, (w * val) / max), 10);
  ctx.strokeStyle = "#2e1c0c"; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, 10);
};

RENDER.vitals = function (ctx, v, rates, dawn) {
  RENDER.blocks++;
  RENDER.plaque(ctx, 16, 14, 330, 152);
  ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  const rows = [
    ["♥ HEALTH", v.health, 100, "#e84c4c", rates.health],
    ["◈ HUNGER", v.hunger, 100, "#e8a33d", rates.hunger],
    ["▲ WARMTH", v.warmth, 100, "#ff8c2a", rates.warmth],
    ["❄ COLD", v.cold, -20, "#7ec8ff", rates.cold]
  ];
  ctx.font = "bold 14px " + RENDER.FONT;
  ctx.fillStyle = "#ffe9a8";
  for (let i = 0; i < 4; i++) {
    const y = 44 + i * 32;
    const r = rows[i];
    ctx.fillText(r[0], 28, y);
    const val = r[0] === "❄ COLD" ? v.cold + "°C" : String(r[1]);
    const frac = r[0] === "❄ COLD" ? (v.cold + 20) / 20 : r[1] / 100;
    RENDER.bar(ctx, 130, y - 9, 84, Math.max(0.04, frac), 1, r[3]);
    ctx.fillStyle = "#fff";
    ctx.fillText(val, 222, y);
    ctx.font = "12px " + RENDER.FONT; ctx.fillStyle = "#c9b18a";
    ctx.fillText(r[4], 262, y);
    ctx.font = "bold 14px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
  }
};

RENDER.bossNext = function (ctx) {
  RENDER.blocks++;
  RENDER.plaque(ctx, 880, 14, 384, 152);
  ctx.textAlign = "left";
  ctx.font = "bold 15px " + RENDER.FONT; ctx.fillStyle = "#bfe3ff";
  ctx.fillText("THE FROST: WHAT IT DOES NEXT", 896, 40);
  const steps = SIM.BOSS.next;
  for (let i = 0; i < 3; i++) {
    const y = 66 + i * 32;
    if (i === SIM.BOSS.active) {
      ctx.fillStyle = "rgba(212,160,23,0.35)";
      ctx.fillRect(890, y - 16, 364, 26);
    }
    ctx.font = (i === SIM.BOSS.active ? "bold " : "") + "13px " + RENDER.FONT;
    ctx.fillStyle = i === SIM.BOSS.active ? "#ffe9a8" : "#d8e6f5";
    ctx.fillText(steps[i], 896, y);
  }
  ctx.font = "bold 13px " + RENDER.FONT; ctx.fillStyle = "#ff9a9a";
  ctx.fillText("THE FROSTWRAITH · FROST AT 8m", 896, 158);
};

RENDER.headline = function (ctx, title, strip) {
  RENDER.blocks++;
  RENDER.plaque(ctx, 360, 14, 510, 52);
  ctx.textAlign = "center";
  ctx.font = "bold 30px " + RENDER.FONT; ctx.fillStyle = "#ffd76a";
  ctx.fillText(title, 615, 50);
  RENDER.blocks++;
  RENDER.plaque(ctx, 360, 72, 510, 34);
  ctx.font = "bold 16px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText(strip, 615, 95);
  ctx.textAlign = "left";
};

RENDER.inventory = function (ctx) {
  RENDER.blocks++;
  RENDER.plaque(ctx, 280, 640, 720, 146);
  ctx.textAlign = "left";
  // 8 inventory slots
  const items = [["WOOD", 9, "#c98a3d"], ["SEEDS", 8, "#7be07b"], ["OIL", 6, "#e8b84b"],
    ["STONE", 17, "#9a9a9a"], ["HERBS", 9, "#5ec95e"], ["BERRIES", 12, "#c95e7b"],
    ["FISH", 6, "#6fb7d8"], ["MEAT", 4, "#d88a6a"]];
  for (let i = 0; i < 8; i++) {
    const x = 296 + i * 86;
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(x, 654, 76, 34);
    ctx.strokeStyle = "#d4a017"; ctx.lineWidth = 1; ctx.strokeRect(x, 654, 76, 34);
    ctx.fillStyle = items[i][2]; ctx.fillRect(x + 6, 662, 16, 16);
    ctx.font = "bold 12px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
    ctx.fillText(items[i][0], x + 26, 668);
    ctx.font = "bold 15px " + RENDER.FONT; ctx.fillStyle = "#fff";
    ctx.fillText(String(items[i][1]), x + 26, 684);
  }
  ctx.font = "bold 13px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
  ctx.fillText("IN HAND: LANTERN", 296, 706);
  // three spend decisions, each with resource + number + threat
  ctx.font = "13px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText("SEEDS 8:  [P] PLANT −2 · +6 tomorrow  /  [E] EAT −1 · +10 hunger  /  [B] BAIT −3 · wolves −5m", 296, 730);
  ctx.fillText("WOOD 9:  [F] FEED FIRE −3 · +3m WARMTH  /  [W] WALL +1 · −3 · pack −5m", 296, 752);
  ctx.fillText("OIL 6:  [L] BEAM −2 · wraith −12  /  [T] TORCH −1 · wolves −5m  /  [U] UPGRADE −4 · beam +50%", 296, 774);
};

RENDER.goal = function (ctx, lines, dayLine) {
  RENDER.blocks++;
  RENDER.plaque(ctx, 1020, 640, 244, 146);
  ctx.textAlign = "left";
  ctx.font = "bold 15px " + RENDER.FONT; ctx.fillStyle = "#ffd76a";
  ctx.fillText(lines[0], 1036, 668);
  ctx.font = "13px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText(lines[1], 1036, 692);
  ctx.fillText(lines[2], 1036, 714);
  ctx.font = "bold 14px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
  ctx.fillText(dayLine || "DAY 7 · 20:00 · NIGHT 7", 1036, 742);
  ctx.font = "13px " + RENDER.FONT; ctx.fillStyle = "#d8e6f5";
  ctx.fillText("◆ BEACON 3/5", 1036, 766);
};

RENDER.companion = function (ctx, line) {
  RENDER.blocks++;
  RENDER.plaque(ctx, 16, 640, 244, 60);
  ctx.textAlign = "left";
  ctx.font = "italic 13px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
  ctx.fillText(line, 28, 678);
};

RENDER.cover = function (ctx) {
  const S = { wolves: 11 };
  WORLD.draw(ctx, "cover", S);
  RENDER.blocks = 0;
  RENDER.vitals(ctx, SIM.VITALS_NIGHT, SIM.RATES_NIGHT, false);
  RENDER.bossNext(ctx);
  RENDER.headline(ctx, "THE FROST CREEPS!", "WARMTH 9m — FROST AT 8m — DAWN IN 1:58");
  RENDER.inventory(ctx);
  RENDER.goal(ctx, ["HOLD THE GLASS", "DAWN IN 1:58 — OR THE", "FROST TAKES THE BEDS"]);
  RENDER.companion(ctx, SIM.COMPANION);
  RENDER.blocks += 6; // LUNGE! + 5 numbers written in the world (WORLD.draw)
  RENDER.lastBlocks = RENDER.blocks;
};

RENDER.night = function (ctx) {
  const S = { wolves: 11 };
  WORLD.draw(ctx, "cover", S);
  ctx.fillStyle = "rgba(5,10,25,0.72)";
  ctx.fillRect(0, 0, 1280, 800);
  RENDER.blocks = 0;
  // title
  RENDER.blocks++;
  RENDER.plaque(ctx, 340, 60, 600, 64);
  ctx.textAlign = "center";
  ctx.font = "bold 30px " + RENDER.FONT; ctx.fillStyle = "#ffd76a";
  ctx.fillText("LANTERN REFIT — PICK 1 OF 3", 640, 102);
  RENDER.blocks++;
  RENDER.plaque(ctx, 440, 132, 400, 34);
  ctx.font = "bold 15px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText("OIL 6 — CHOOSE WISELY, THE FROST WAITS", 640, 155);
  // three cards
  const cards = [
    { t: "LANTERN BEAM", r: "RARE", c: "-2 OIL", fx: "Frost wraith −12", bonus: "SET BONUS: LANTERN SET 2/3", key: "TAKE IT [L]", col: "#d4a017" },
    { t: "TORCH", r: "COMMON", c: "-1 OIL", fx: "Wolves −5m", bonus: "SET BONUS: —", key: "TAKE IT [T]", col: "#8a8578" },
    { t: "UPGRADE LANTERN", r: "EPIC", c: "-4 OIL", fx: "Beam +50% range", bonus: "SET BONUS: LANTERN SET 2/3 → 3/3", key: "TAKE IT [U]", col: "#7ec8ff" }
  ];
  for (let i = 0; i < 3; i++) {
    const x = 140 + i * 360, y = 210;
    RENDER.blocks++;
    RENDER.plaque(ctx, x, y, 280, 300);
    ctx.strokeStyle = cards[i].col; ctx.lineWidth = 3; ctx.strokeRect(x + 8, y + 8, 264, 284);
    ctx.textAlign = "center";
    ctx.font = "bold 13px " + RENDER.FONT; ctx.fillStyle = cards[i].col;
    ctx.fillText(cards[i].r, x + 140, y + 44);
    ctx.font = "bold 24px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
    ctx.fillText(cards[i].t, x + 140, y + 84);
    ctx.font = "bold 34px " + RENDER.FONT; ctx.fillStyle = "#fff";
    ctx.fillText(cards[i].c, x + 140, y + 140);
    ctx.font = "16px " + RENDER.FONT; ctx.fillStyle = "#d8e6f5";
    ctx.fillText(cards[i].fx, x + 140, y + 180);
    ctx.font = "13px " + RENDER.FONT; ctx.fillStyle = "#c9b18a";
    ctx.fillText(cards[i].bonus, x + 140, y + 216);
    ctx.fillStyle = "rgba(212,160,23,0.3)"; ctx.fillRect(x + 40, y + 240, 200, 36);
    ctx.strokeStyle = "#d4a017"; ctx.lineWidth = 2; ctx.strokeRect(x + 40, y + 240, 200, 36);
    ctx.font = "bold 15px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
    ctx.fillText(cards[i].key, x + 140, y + 264);
  }
  ctx.textAlign = "left";
  RENDER.blocks++;
  RENDER.plaque(ctx, 340, 560, 600, 60);
  ctx.textAlign = "center";
  ctx.font = "bold 15px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText("WARMTH 9m — FROST AT 8m — DAY 7 · 20:00 · NIGHT 7 · BEACON 3/5", 640, 596);
  ctx.textAlign = "left";
  RENDER.lastBlocks = RENDER.blocks;
};

RENDER.ledger = function (ctx) {
  RENDER.blocks = 0;
  ctx.fillStyle = "#2a1c10"; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  for (let i = 0; i < 12; i++) ctx.fillRect(0, 40 + i * 64, 1280, 3);
  RENDER.blocks++;
  ctx.textAlign = "center";
  ctx.font = "bold 26px " + RENDER.FONT; ctx.fillStyle = "#c9b18a";
  ctx.fillText("GREENHOUSE SCORE", 640, 80);
  ctx.font = "bold 84px " + RENDER.FONT; ctx.fillStyle = "#ffd76a";
  ctx.fillText(String(SIM.SCORE), 640, 170);
  ctx.font = "bold 16px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText("DAY 7 · 20:00 · NIGHT 7 — ONE SAVE STATE", 640, 200);
  // proof lines
  RENDER.blocks++;
  RENDER.plaque(ctx, 140, 230, 560, 330);
  ctx.textAlign = "left";
  for (let i = 0; i < SIM.PROOF.length; i++) {
    const y = 268 + i * 34;
    ctx.font = "bold 16px " + RENDER.FONT; ctx.fillStyle = "#ffe9a8";
    ctx.fillText(SIM.PROOF[i].label, 160, y);
    ctx.textAlign = "right";
    ctx.fillStyle = "#fff";
    ctx.fillText(String(SIM.PROOF[i].value), 680, y);
    ctx.textAlign = "left";
  }
  ctx.font = "bold 15px " + RENDER.FONT; ctx.fillStyle = "#d8e6f5";
  ctx.fillText("TOTAL  8,246  ·  WOOD 118 · SEEDS 96 · CRAFTED 14 · BEACON 3/5", 160, 588);
  // boss kill + chart
  RENDER.blocks++;
  RENDER.plaque(ctx, 740, 230, 400, 330);
  ctx.textAlign = "center";
  ctx.font = "bold 17px " + RENDER.FONT; ctx.fillStyle = "#ff9a9a";
  ctx.fillText("THE FROSTWRAITH — DRIVEN OFF ×2", 940, 270);
  ctx.font = "15px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText("GREYMAW REPELLED 12× · BEDS SAVED 9", 940, 296);
  // ring chart: FROST HELD 44%
  ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.lineWidth = 18;
  ctx.beginPath(); ctx.arc(940, 400, 70, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#d4a017";
  ctx.beginPath(); ctx.arc(940, 400, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.44); ctx.stroke();
  ctx.font = "bold 26px " + RENDER.FONT; ctx.fillStyle = "#ffd76a";
  ctx.fillText("44%", 940, 410);
  ctx.font = "13px " + RENDER.FONT; ctx.fillStyle = "#d8e6f5";
  ctx.fillText("FROST HELD", 940, 436);
  ctx.font = "14px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText("RECIPES 44 · EVENTS 57 · NIGHTS 7", 940, 500);
  ctx.fillText("LANTERN BURNS 26 · WRAITHS DRIVEN 2", 940, 526);
  // events
  RENDER.blocks++;
  RENDER.plaque(ctx, 140, 600, 1000, 140);
  ctx.textAlign = "left";
  ctx.font = "bold 14px " + RENDER.FONT; ctx.fillStyle = "#c9b18a";
  ctx.fillText("THE WEEK — 57 EVENTS", 160, 626);
  ctx.font = "13px " + RENDER.FONT; ctx.fillStyle = "#d8e6f5";
  const evs = SIM.EVENTS.slice(48, 57);
  for (let i = 0; i < 6; i++) ctx.fillText(evs[i], 160, 650 + i * 17);
  for (let i = 0; i < 3; i++) ctx.fillText(SIM.EVENTS[45 + i], 700, 650 + i * 17);
  ctx.textAlign = "left";
  RENDER.lastBlocks = RENDER.blocks;
};

RENDER.dawn = function (ctx) {
  const S = { wolves: 16 };
  WORLD.draw(ctx, "dawn", S);
  RENDER.blocks = 0;
  RENDER.vitals(ctx, SIM.VITALS_DAWN, { health: "+0.4/h", hunger: "-1.0/h", warmth: "+0.8/h", cold: "THAW +2/h" }, true);
  RENDER.blocks++;
  RENDER.plaque(ctx, 330, 14, 540, 52);
  ctx.textAlign = "center";
  ctx.font = "bold 30px " + RENDER.FONT; ctx.fillStyle = "#ffd76a";
  ctx.fillText("THE GLASS HELD!", 600, 50);
  RENDER.blocks++;
  RENDER.plaque(ctx, 330, 72, 540, 34);
  ctx.font = "bold 16px " + RENDER.FONT; ctx.fillStyle = "#fff";
  ctx.fillText("DAWN — FROST MELTING · WOLVES AT 16m · DAY 8", 600, 95);
  ctx.textAlign = "left";
  RENDER.goal(ctx, ["PLANTS SAVED 9 BEDS", "BEACON 3/5 — THE LIGHT", "ANSWERS · THE THAW BEGINS"], "DAY 8 · 06:00 · DAWN");
  RENDER.companion(ctx, "MISO: Mrrp — the sun is back.");
  RENDER.lastBlocks = RENDER.blocks;
};

RENDER.drawShot = function (shot) {
  const cv = document.getElementById("game");
  if (!cv) return;
  cv.width = 1280; cv.height = 800;
  const ctx = cv.getContext("2d");
  if (shot === "night") RENDER.night(ctx);
  else if (shot === "ledger") RENDER.ledger(ctx);
  else if (shot === "dawn") RENDER.dawn(ctx);
  else RENDER.cover(ctx);
};
window.RENDER = RENDER;
