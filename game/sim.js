// THE GREENHOUSE — GREYMAW v7b. Game data + save state + recipes + events + key actions.
// One job: hold the numbers the renderer paints. No DOM, no network, no imports.
const SIM = {};
SIM.GAME = "THE GREENHOUSE — GREYMAW v7b";
SIM.NIGHTS = 7;
SIM.STEPS = 1680;
SIM.BEACON = "3/5";
SIM.VITALS_NIGHT = { health: 87, hunger: 78, warmth: 76, cold: -12 };
SIM.RATES_NIGHT = { health: "-0.8/h", hunger: "-1.3/h", warmth: "-0.6/h", cold: "PLANTS -1/h" };
SIM.VITALS_DAWN = { health: 82, hunger: 64, warmth: 71, cold: -4 };
SIM.RES = { wood: 9, seeds: 8, oil: 6, stone: 17, herbs: 9, berries: 12, fish: 6, meat: 4 };
SIM.RECIPES = [
  { n: "PRUNING SHEARS", c: "TOOLS", cost: "2 WOOD + 1 STONE", fx: "+2 PLANTS" },
  { n: "WATERING CAN", c: "TOOLS", cost: "1 WOOD + 1 STONE", fx: "+2 PLANTS" },
  { n: "LANTERN", c: "TOOLS", cost: "2 WOOD + 2 OIL", fx: "BEAM 12 DMG/S" },
  { n: "TORCH", c: "TOOLS", cost: "1 WOOD + 1 OIL", fx: "WOLVES -5m" },
  { n: "FROST SCRAPER", c: "TOOLS", cost: "1 STONE + 1 WOOD", fx: "GLASS +1" },
  { n: "SEED DRILL", c: "TOOLS", cost: "2 STONE + 1 WOOD", fx: "PLANT x2" },
  { n: "GLASS CUTTER", c: "TOOLS", cost: "1 STONE + 1 HERB", fx: "REPAIR GLASS" },
  { n: "HAND SAW", c: "TOOLS", cost: "2 WOOD + 1 STONE", fx: "+4 WOOD" },
  { n: "TROWEL", c: "TOOLS", cost: "1 WOOD + 1 STONE", fx: "+2 BEDS" },
  { n: "THERMOMETER", c: "TOOLS", cost: "1 GLASS + 1 HERB", fx: "COLD -2°C" },
  { n: "SNOW SHOVEL", c: "TOOLS", cost: "2 WOOD + 1 STONE", fx: "PATH +1" },
  { n: "GLASS WALL", c: "STRUCTURES", cost: "4 WOOD + 2 GLASS", fx: "WALL +1" },
  { n: "WOOD WALL", c: "STRUCTURES", cost: "3 WOOD", fx: "WALL +1 · PACK -5m" },
  { n: "FURNACE", c: "STRUCTURES", cost: "5 STONE + 3 WOOD", fx: "WARMTH +3m" },
  { n: "SEED BED", c: "STRUCTURES", cost: "2 WOOD + 2 SEEDS", fx: "HARVEST +6" },
  { n: "COLD FRAME", c: "STRUCTURES", cost: "3 WOOD + 1 GLASS", fx: "PLANTS +2" },
  { n: "LANTERN POST", c: "STRUCTURES", cost: "2 WOOD + 1 OIL", fx: "LIGHT +3m" },
  { n: "SCARECROW", c: "STRUCTURES", cost: "2 WOOD + 1 HERB", fx: "WOLVES -5m" },
  { n: "RAIN BARREL", c: "STRUCTURES", cost: "2 WOOD + 1 STONE", fx: "WATER +4" },
  { n: "COMPOST BIN", c: "STRUCTURES", cost: "2 WOOD + 1 HERB", fx: "SEEDS +2" },
  { n: "STONE PATH", c: "STRUCTURES", cost: "3 STONE", fx: "SPEED +1" },
  { n: "GREENHOUSE DOOR", c: "STRUCTURES", cost: "3 WOOD + 1 GLASS", fx: "COLD -2°C" },
  { n: "WIND BREAK", c: "STRUCTURES", cost: "4 WOOD", fx: "FROST -1m" },
  { n: "BEACON TOWER", c: "STRUCTURES", cost: "5 WOOD + 3 STONE", fx: "BEACON +1" },
  { n: "SEED SOUP", c: "FOOD", cost: "2 SEEDS + 1 HERB", fx: "+20 HUNGER" },
  { n: "ROAST ROOTS", c: "FOOD", cost: "2 BERRIES + 1 WOOD", fx: "+15 HUNGER" },
  { n: "HERB TEA", c: "FOOD", cost: "2 HERBS", fx: "+10 WARMTH" },
  { n: "BERRY JAM", c: "FOOD", cost: "3 BERRIES + 1 HERB", fx: "+15 HUNGER" },
  { n: "SMOKED FISH", c: "FOOD", cost: "2 FISH + 1 WOOD", fx: "+25 HUNGER" },
  { n: "DRIED MEAT", c: "FOOD", cost: "2 MEAT + 1 HERB", fx: "+25 HUNGER" },
  { n: "GREEN SALAD", c: "FOOD", cost: "3 PLANTS + 1 HERB", fx: "+10 HEALTH" },
  { n: "PUMPKIN STEW", c: "FOOD", cost: "2 BERRIES + 2 HERBS", fx: "+20 HEALTH" },
  { n: "FROST HONEY", c: "FOOD", cost: "2 HERBS + 1 BERRY", fx: "+15 WARMTH" },
  { n: "BAKED APPLE", c: "FOOD", cost: "2 BERRIES + 1 WOOD", fx: "+10 HUNGER" },
  { n: "WOOL CLOAK", c: "GEAR", cost: "2 HERBS + 1 WOOD", fx: "COLD -3°C" },
  { n: "FUR BOOTS", c: "GEAR", cost: "1 MEAT + 2 HERBS", fx: "SPEED +1" },
  { n: "LEATHER GLOVES", c: "GEAR", cost: "1 MEAT + 1 HERB", fx: "COLD -1°C" },
  { n: "GLASS GOGGLES", c: "GEAR", cost: "1 GLASS + 1 HERB", fx: "FROST -1m" },
  { n: "WARM HAT", c: "GEAR", cost: "2 HERBS", fx: "COLD -2°C" },
  { n: "LANTERN BELT", c: "GEAR", cost: "1 WOOD + 2 OIL", fx: "BEAM +1" },
  { n: "SEED POUCH", c: "GEAR", cost: "1 HERB + 1 WOOD", fx: "SEEDS +4" },
  { n: "FROST CHARM", c: "GEAR", cost: "2 HERBS + 1 STONE", fx: "WRAITH -2" },
  { n: "WOLF WHISTLE", c: "GEAR", cost: "1 WOOD + 1 STONE", fx: "PACK -5m" },
  { n: "HORN OF DAWN", c: "GEAR", cost: "2 WOOD + 1 STONE", fx: "PACK -2m" }
];
SIM.EVENTS = [
  "DAY 1 — First frost on the glass",
  "DAY 1 — Ash plants the first seed bed",
  "DAY 1 — The furnace is lit",
  "DAY 1 — MISO finds a warm spot by the stove",
  "DAY 1 — Wood gathered: 14",
  "DAY 1 — A wolf howls beyond the snow",
  "DAY 1 — Seeds sorted: 8 saved",
  "DAY 1 — The glass holds at 9m warmth",
  "DAY 2 — Seedlings push through the soil",
  "DAY 2 — GREYMAW seen at the tree line",
  "DAY 2 — First wall raised",
  "DAY 2 — Lantern oil pressed: 6",
  "DAY 2 — Frost creeps to 12m",
  "DAY 2 — Herb tea brewed",
  "DAY 2 — The pack circles at 16m",
  "DAY 2 — Beacon 1/5 lit",
  "DAY 3 — GREYMAW circles the greenhouse",
  "DAY 3 — A cold frame built",
  "DAY 3 — Wolves test the wall",
  "DAY 3 — Bait laid: seeds at the fence",
  "DAY 3 — Frost at 11m, warmth holding",
  "DAY 3 — Second seed bed planted",
  "DAY 3 — The wraith's breath fogs the glass",
  "DAY 3 — Beacon 2/5 lit",
  "DAY 4 — Snow falls all night",
  "DAY 4 — The furnace eats 3 wood",
  "DAY 4 — A wolf lunges — torch drives it off",
  "DAY 4 — Glass repaired after the wind",
  "DAY 4 — Plants +2 from the warm beds",
  "DAY 4 — The frostwraith creeps to 10m",
  "DAY 4 — Scarecrow raised at the gate",
  "DAY 4 — Seed soup shared with MISO",
  "DAY 5 — Harvest: +6 tomorrow",
  "DAY 5 — GREYMAW howls — the pack answers",
  "DAY 5 — Lantern upgraded: beam +50%",
  "DAY 5 — Frost at 9m, wall holding",
  "DAY 5 — A thaw at noon, then freeze",
  "DAY 5 — Third seed bed saved",
  "DAY 5 — The wraith freezes a bed — lantern saves it",
  "DAY 5 — Beacon 3/5 lit",
  "DAY 6 — The coldest night: -12°C",
  "DAY 6 — Wall cracked — repaired with 3 wood",
  "DAY 6 — Wolves at 11m, bait holds them",
  "DAY 6 — The frostwraith lunges — beam -12",
  "DAY 6 — Plants saved: 9 beds",
  "DAY 6 — Horn blown — pack falls back 2m",
  "DAY 6 — Oil low: 6 left",
  "DAY 6 — Dawn is coming — hold the glass",
  "DAY 7 — NIGHT 7: the frostwraith creeps to 8m",
  "DAY 7 — Warmth 9m — frost at 8m",
  "DAY 7 — GREYMAW at 11m — the pack closes in",
  "DAY 7 — Ash waters the beds: +2 plants",
  "DAY 7 — Lantern beam hits the wraith: -12",
  "DAY 7 — MISO: Mrrp — frost on the glass",
  "DAY 7 — The glass holds — for now",
  "DAY 7 — Dawn in 1:58 — or the frost takes the beds",
  "DAY 7 — Beacon 3/5 — the light answers"
];
SIM.TOTALS = { plants: 118, seeds: 96, wood: 118, stone: 74, berries: 63, herbs: 31, fish: 24, meat: 18, crafted: 14, repelled: 12, frostHits: 3, beacon: 3, lanternBurns: 26, wraithsDriven: 2, bedsSaved: 9 };
SIM.PROOF = [
  { label: "PLANTS GROWN 118", value: 1180 },
  { label: "SEEDS SAVED 96", value: 590 },
  { label: "WOOD GATHERED 118", value: 480 },
  { label: "WOLVES REPELLED 12", value: 1300 },
  { label: "FROST HITS 3", value: 1200 },
  { label: "BEDS SAVED 9", value: 1000 },
  { label: "LANTERN BURNS 26", value: 1000 },
  { label: "WRAITHS DRIVEN OFF 2", value: 140 },
  { label: "BEACON LIT 3/5", value: 1356 }
];
SIM.SCORE = 8246;
SIM.BOSS = {
  name: "THE FROSTWRAITH",
  next: [
    "1. CREEP 2m — frost at 8m · FEED FIRE",
    "2. FREEZE THE BEDS — if warmth < 5m · LANTERN BEAM",
    "3. SHATTER THE GLASS — if wall < 2 · WALL +1"
  ],
  active: 0
};
SIM.PACK = {
  boss: "GREYMAW",
  dist: 11,
  wolves: ["GREYMAW", "RUST", "SABLE", "FROST", "BRISTLE", "ASHEN", "KRAA", "VIPER"]
};
SIM.DECISIONS = {
  seeds: { res: "SEEDS", n: 8, spends: [
    { k: "P", t: "PLANT", c: "-2 SEEDS", fx: "harvest +6 tomorrow" },
    { k: "E", t: "EAT SEEDS", c: "-1 SEED", fx: "hunger +10 now" },
    { k: "B", t: "BAIT", c: "-3 SEEDS", fx: "wolves -5m" }
  ] },
  wood: { res: "WOOD", n: 9, spends: [
    { k: "F", t: "FEED FIRE", c: "-3 WOOD", fx: "+3m WARMTH · plants +2" },
    { k: "W", t: "WALL", c: "-3 WOOD", fx: "+1 WALL · pack -5m" }
  ] },
  oil: { res: "OIL", n: 6, spends: [
    { k: "L", t: "LANTERN BEAM", c: "-2 OIL", fx: "frost wraith -12" },
    { k: "T", t: "TORCH", c: "-1 OIL", fx: "wolves -5m" },
    { k: "U", t: "UPGRADE LANTERN", c: "-4 OIL", fx: "beam +50%" }
  ] }
};
SIM.KEYS = function applyKey(state, key) {
  const k = (key || "").toUpperCase();
  if (k === "F") { if (state.wood < 3) return "NOT ENOUGH"; state.wood -= 3; state.warmth += 3; state.plants += 2; return "+3m WARMTH · +2 PLANTS"; }
  if (k === "W") { if (state.wood < 3) return "NOT ENOUGH"; state.wood -= 3; state.wall += 1; state.wolves -= 5; return "+1 WALL · PACK -5m"; }
  if (k === "P") { if (state.seeds < 2) return "NOT ENOUGH"; state.seeds -= 2; return "+6 TOMORROW"; }
  if (k === "E") { if (state.seeds < 1) return "NOT ENOUGH"; state.seeds -= 1; state.hunger += 10; return "+10 HUNGER"; }
  if (k === "B") { if (state.seeds < 3) return "NOT ENOUGH"; state.seeds -= 3; state.wolves -= 5; return "PACK -5m"; }
  if (k === "L") { if (state.oil < 2) return "NOT ENOUGH"; state.oil -= 2; return "-12 WRAITH"; }
  if (k === "T") { if (state.oil < 1) return "NOT ENOUGH"; state.oil -= 1; state.wolves -= 5; return "WOLVES -5m"; }
  if (k === "U") { if (state.oil < 4) return "NOT ENOUGH"; state.oil -= 4; return "BEAM +50%"; }
  if (k === "Q") { state.wolves -= 2; return "HORN! PACK -2m"; }
  return null;
};
SIM.COMPANION = "MISO: Mrrp — frost on the glass.";
SIM.GOAL = "HOLD THE GLASS — DAWN IN 1:58";
window.SIM = SIM;
