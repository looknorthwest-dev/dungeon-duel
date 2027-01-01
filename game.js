// High desert palette. One letter per color; used by the sprites below.
const COLOR = {
  d: "#c9a676", e: "#b08d60", // tan dirt
  b: "#b8673a", r: "#8a4528", k: "#33211a", // ponderosa bark
  g: "#667a45", p: "#3f5433", // needles
  s: "#8fa58f", w: "#eee8da", // sage, snow
  u: "#5f86a0", // high desert sky
  a: "#77685c", l: "#4a403c", // road, lava rock
  c: "#cfc8b8", o: "#0f0b12", // roof shadow, oil
  y: "#f2c14e", // flame
  x: "#c4261d", h: "#8c1a18", j: "#3d5f8f", // hoodie red, its shadow, denim
};

// 12x12 pixel art. A space is see-through.
const SPRITE = {
  tree: [
    "     pp     ", "    pggp    ", "   pggggp   ", "    pggp    ",
    "  pggggggp  ", "   pggggp   ", " pggggggggp ", "    pbrp    ",
    "     br     ", "     rb     ", "     br     ", "    krbk    "],
  house: [
    "            ", "     kk     ", "    krrk    ", "   krrrrk   ",
    "  krrrrrrk  ", " krrrrrrrrk ", "kkkkkkkkkkkk", " bbbbbbbbbb ",
    " buubbbbuub ", " bbbbkkbbbb ", " bbbbkkbbbb ", " kkkkkkkkkk "],
  door: [
    "wwwwwwwwwwww", "wwkkkkkkkkww", "wkrrrkkrrrkw", "wkrurkkrurkw",
    "wkrurkkrurkw", "wkrrrkkrrrkw", "wkrrdkkdrrkw", "wkrrrkkrrrkw",
    "wkrrrkkrrrkw", "wkrrrkkrrrkw", "wkrrrkkrrrkw", "wkkkkkkkkkkw"],
  oil: [
    "            ", "    oooo    ", "  oouuoooo  ", " oouooooooo ",
    " oooooooooo ", "oooooooosooo", "ooooooossooo", " oooooooooo ",
    " oooouooooo ", "  oooooooo  ", "    oooo    ", "            "],
  torch: [
    "     yy     ", "    yyby    ", "    ybby    ", "   ybbbby   ",
    "    bbbb    ", "    kkkk    ", "     ee     ", "     ee     ",
    "     ee     ", "     ee     ", "     ee     ", "            "],
  held: [ // the torch in your hand, drawn over you
    "          y ", "         yby", "         bbb", "          e ",
    "          e ", "          e ", "          e ", "            ",
    "            ", "            ", "            ", "            "],
  fire: [
    "            ", "    b       ", "    bb   b  ", " b bbb  bb  ",
    " bbbyb bbb  ", " bbyybbbyb  ", "bbbyybbyybb ", "bbyyybyyybbb",
    "bbyywyywyybb", "bbbyyyyyybbb", " bbbyyyybbb ", "  bbbbbbbb  "],
  jackalope: [
    "  w      w  ", "  ww w  ww  ", "   ww  ww   ", "    w  w    ",
    "   ee  ee   ", "   ee  ee   ", "   eeeeee   ", "   ekeeke   ",
    "   eewwee   ", "  eeeeeeee  ", " weeeeeeee  ", "  ee    ee  "],
  stairs: [
    "kkkkkkkkkkkk", "kwwwkkkkkkkk", "kaaakkkkkkkk", "kaaawwwkkkkk",
    "kaaaaaakkkkk", "kaaaaaawwwkk", "kaaaaaaaaakk", "kaaaaaaaaakk",
    "kaaaaaaaaaww", "kaaaaaaaaaaa", "kaaaaaaaaaaa", "kkkkkkkkkkkk"],
  tape: [
    "            ", "            ", " kkkkkkkkkk ", " kssssssssk ",
    " kswwwwwwsk ", " kswkwwkwsk ", " kswwwwwwsk ", " kssssssssk ",
    " kskkkkkksk ", " kkkkkkkkkk ", "            ", "            "],
};

// Big pictures. box(x, y, width, height, color) works in art pixels, 12 to a tile.
const LANDMARK = {
  C(box) { // Tollgate clubhouse: 3 x 2 tiles
    box(9, 0, 18, 6, "k"); // gable
    box(11, 2, 14, 4, "r");
    box(0, 6, 36, 18, "k");
    box(1, 7, 34, 4, "r"); // long roof
    box(1, 11, 34, 12, "b");
    for (const x of [4, 10, 22, 28]) {
      box(x, 14, 4, 5, "u");
      box(x, 14, 4, 1, "w");
    }
    box(15, 13, 6, 11, "k");
    box(16, 14, 4, 10, "e");
  },
  P(box) { // swimming pool: 2 x 2 tiles
    box(0, 0, 24, 24, "a"); // fence
    box(1, 1, 22, 22, "c");
    box(4, 3, 16, 18, "w");
    box(5, 4, 14, 16, "u");
    for (const x of [9, 14]) for (let y = 5; y < 19; y += 3) box(x, y, 1, 2, "w"); // lanes
    box(18, 6, 3, 1, "a"); // ladder
    box(18, 9, 3, 1, "a");
  },
  N(box) { // tennis court: 2 x 2 tiles
    box(0, 0, 24, 24, "g");
    box(3, 2, 18, 20, "w");
    box(4, 3, 16, 18, "r");
    box(7, 3, 1, 18, "w");
    box(16, 3, 1, 18, "w");
    box(7, 7, 10, 1, "w");
    box(7, 16, 10, 1, "w");
    box(11, 7, 1, 10, "w");
    box(1, 11, 22, 2, "k"); // net
  },
  S(box) { // the old high school, seen from the front: 7 x 4 tiles
    box(27, 2, 30, 24, "k"); // the gym, rising behind
    box(28, 3, 14, 23, "w");
    box(42, 3, 14, 23, "c");
    box(0, 23, 84, 23, "k"); // left and right wings
    box(1, 24, 82, 5, "w");
    box(1, 29, 82, 5, "c");
    box(1, 34, 82, 11, "b");
    for (const x of [4, 11, 18, 25, 55, 62, 69, 76]) {
      box(x, 36, 4, 5, "u");
      box(x, 36, 4, 1, "w");
    }
    // The rounded front entrance: [half width, row], stacked from the top.
    const dome = [5, 9, 12, 14, 15, 16, 17, 17];
    dome.forEach((half, i) => box(41 - half, 25 + i, half * 2 + 2, 2, "k"));
    dome.forEach((half, i) => box(42 - half, 26 + i, half * 2, 1, i === 3 ? "c" : "w"));
    box(28, 34, 28, 11, "r");
    for (const x of [29, 34, 49, 54]) box(x, 35, 1, 10, "w"); // posts
    box(37, 36, 10, 12, "k"); // the doors
    box(38, 37, 3, 11, "e");
    box(43, 37, 3, 11, "e");
  },
  R(box) { // Ray's: 3 x 2 tiles
    box(0, 1, 36, 23, "k");
    box(1, 2, 34, 5, "c");
    box(16, 2, 4, 4, "b"); // an apple on the sign
    box(18, 1, 1, 2, "g");
    box(1, 7, 34, 16, "w");
    for (let x = 1; x < 35; x += 4) box(x, 8, 2, 4, "g"); // striped awning
    for (const x of [3, 23]) {
      box(x, 13, 10, 7, "u");
      box(x, 20, 10, 3, "r"); // produce crates
      for (let i = 1; i < 9; i += 3) box(x + i, 19, 2, 2, i === 4 ? "g" : "b");
    }
    box(14, 13, 8, 11, "k");
    box(15, 14, 2, 9, "u");
    box(19, 14, 2, 9, "u");
  },
  F(box) { // track and football field: 3 x 4 tiles
    const oval = (radius, color) => {
      for (let y = 0; y < 48; y++) {
        const past = Math.max(18 - (y + .5), y + .5 - 30, 0);
        if (past >= radius) continue;
        const half = Math.round(Math.sqrt(radius * radius - past * past));
        box(18 - half, y, half * 2, 1, color);
      }
    };
    oval(17, "b");
    oval(15, "c");
    oval(14, "b");
    oval(12, "g");
    for (let y = 12; y <= 36; y += 4) box(8, y, 20, 1, y === 24 ? "w" : "s");
    box(15, 8, 6, 1, "w"); // goal posts
    box(15, 40, 6, 1, "w");
  },
};

const PIXEL = 3, TILE = 12 * PIXEL;
const canvas = document.getElementById("screen");
const ctx = canvas.getContext("2d");
const say = text => document.getElementById("message").textContent = text;
const parse = text => text.trim().split("\n").map(row => row.split(""));

let area, hero, monsters, turn, returnTo, hasTape, hasTorch, fire;
let cheer = null; // { line, frame } while celebrating

// Plays only underground. M mutes it, and the choice is remembered.
const music = Object.assign(new Audio("music/dungeon.m4a"), { loop: true, volume: .5 });
music.muted = localStorage.getItem("muted") === "yes";

const CHEERS = ["I fuckin' did it!", "Mission accomplished.", "Huzzah!"];
const SAFE_DISTANCE = 8; // steps between the stairs and a new jackalope
const FIRE_TURNS = 3; // how long burning oil lasts after the turn you light it

function find(map, char) {
  return map.flatMap((row, y) => row.flatMap((c, x) => c === char ? [{ x, y }] : []));
}

const neighbors = ({ x, y }) => [[1, 0], [-1, 0], [0, 1], [0, -1]]
  .map(([dx, dy]) => ({ x: x + dx, y: y + dy }));

function enterWorld(position) {
  area = { map: parse(WORLD.map), underground: false };
  hero = position || { x: find(area.map, "H")[0].x, y: find(area.map, "H")[0].y + 1 };
  monsters = [];
  music.pause();
}

function enterDungeon(id) {
  const dungeon = DUNGEONS[id];
  area = { map: parse(dungeon.map), underground: true };
  hero = { ...find(area.map, "<")[0] };
  const spots = farSpots(hero, SAFE_DISTANCE);
  monsters = Array.from({ length: dungeon.jackalopes },
    () => spots.splice(Math.random() * spots.length | 0, 1)[0]).filter(Boolean);
  turn = 0;
  hasTape = false;
  hasTorch = false;
  fire = 0;
  music.currentTime = 0;
  music.play().catch(() => {}); // no music is no reason to stop the game
  say(`${dungeon.name}. Grab the mixtape and get back to the stairs.`);
}

// Every plain floor tile at least `min` steps from `start`.
function farSpots(start, min) {
  const seen = new Set([`${start.x},${start.y}`]);
  const far = [];
  for (let steps = 1, edge = [start]; edge.length; steps++) {
    edge = edge.flatMap(neighbors)
      .filter(({ x, y }) => {
        if (seen.has(`${x},${y}`) || !open(x, y)) return false;
        return seen.add(`${x},${y}`);
      });
    if (steps >= min) far.push(...edge.filter(p => area.map[p.y][p.x] === "."));
  }
  return far;
}

function open(x, y) {
  const c = area.map[y]?.[x];
  return c !== undefined && !(area.underground ? "#" : "THBJCPNSR").includes(c);
}

const caught = () => monsters.some(m => m.x === hero.x && m.y === hero.y);

// Jackalopes move every other turn, straight at you. They are not bright.
function moveMonsters() {
  if (++turn % 2) return;
  for (const m of monsters) {
    // Oil bogs a jackalope down: it only manages every second move.
    if (area.map[m.y][m.x] === "o" && (m.stuck = !m.stuck)) continue;
    const dx = hero.x - m.x, dy = hero.y - m.y;
    const steps = [[Math.sign(dx), 0], [0, Math.sign(dy)]];
    if (Math.abs(dy) > Math.abs(dx)) steps.reverse();
    const step = steps.find(([sx, sy]) => (sx || sy) && open(m.x + sx, m.y + sy)
      && !monsters.some(o => o.x === m.x + sx && o.y === m.y + sy));
    if (step) { m.x += step[0]; m.y += step[1]; }
  }
  roast();
}

// Anything standing in fire is done for.
function roast() {
  const before = monsters.length;
  monsters = monsters.filter(m => area.map[m.y][m.x] !== "f");
  if (monsters.length < before) say("Roast jackalope. Smells like victory.");
}

function die(message) {
  enterWorld(returnTo);
  say(message);
}

// Everything that happens after you act.
function endTurn() {
  const floor = () => area.map[hero.y][hero.x];
  if (floor() === "f") return die("You set yourself on fire. Bryon must never hear of this.");
  if (!caught()) moveMonsters();
  // The oil trap: stepping in it (or waiting in it) gives jackalopes a second go.
  if (!caught() && floor() === "o") {
    say("Oil! You're slogging. The jackalope is delighted.");
    moveMonsters();
  }
  if (caught()) die("Gored by a jackalope. Try the doors again.");
}

function burnDown() {
  if (!fire || --fire) return;
  area.map.forEach(row => row.forEach((c, x) => { if (c === "f") row[x] = "."; }));
}

// The torch lights every oil tile connected to one you're touching. One use.
function lightOil() {
  if (!area.underground || !hasTorch) return say("You've got nothing to light it with.");
  const oily = ({ x, y }) => area.map[y]?.[x] === "o";
  const queue = [hero, ...neighbors(hero)].filter(oily);
  if (!queue.length) return say("No oil within reach. The torch waits.");
  while (queue.length) {
    const tile = queue.pop();
    if (!oily(tile)) continue;
    area.map[tile.y][tile.x] = "f";
    queue.push(...neighbors(tile));
  }
  hasTorch = false;
  fire = FIRE_TURNS;
  say("WHOOMPH.");
  roast();
  endTurn();
}

function takeTurn(dx, dy) {
  const x = hero.x + dx, y = hero.y + dy;
  const target = area.map[y]?.[x];
  if (!area.underground) {
    if (target === "B") say("Bryon's house. He's probably playing something.");
    if (target === "H") say("Home. No snacks in the dungeon, so eat now.");
    if (target === "J") say("Jon's house. Invitation pending.");
    if (target === "C") say("Tollgate clubhouse.");
    if (target === "P") say("Pool's closed until Memorial Day.");
    if (target === "N") say("Tennis court. Nobody brought a racket.");
    if (!open(x, y)) return;
    const from = hero;
    hero = { x, y };
    say("");
    if (WORLD.entrances[target]) { returnTo = from; enterDungeon(WORLD.entrances[target]); }
    return;
  }
  if ((dx || dy) && !open(x, y)) return; // bumping a wall is free
  hero = { x, y };
  if (target === "$") { hasTape = true; area.map[y][x] = "."; say("Got the mixtape. Now leave."); }
  if (target === "t") { hasTorch = true; area.map[y][x] = "."; say("Got a torch. Press F next to oil."); }
  if (target === "<" && (dx || dy)) {
    enterWorld(returnTo);
    say(hasTape ? "You escaped with the mixtape. Legend." : "You fled. The jackalope saw.");
    if (hasTape) celebrate();
    return;
  }
  endTurn();
  if (area.underground) burnDown();
}

// Jump twice with arms up. The speech bubble stays until your next move.
function celebrate() {
  cheer = { line: CHEERS[Math.random() * CHEERS.length | 0], frame: 0 };
  const timer = setInterval(() => {
    if (++cheer.frame === 4) clearInterval(timer);
    draw();
  }, 250);
}

function drawBubble(text) {
  ctx.font = "bold 16px ui-monospace, Menlo, monospace";
  const width = ctx.measureText(text).width + 20;
  const middle = (hero.x + .5) * TILE;
  const x = Math.max(4, Math.min(canvas.width - width - 4, middle - width / 2));
  const y = hero.y * TILE - 48;
  ctx.fillStyle = COLOR.k;
  ctx.fillRect(x - 3, y - 3, width + 6, 34);
  ctx.fillRect(middle - 6, y + 31, 12, 6);
  ctx.fillStyle = COLOR.w;
  ctx.fillRect(x, y, width, 28);
  ctx.fillRect(middle - 3, y + 28, 6, 6);
  ctx.fillStyle = COLOR.k;
  ctx.textAlign = "center";
  ctx.fillText(text, x + width / 2, y + 19);
}

function drawLandmarks() {
  for (const [char, art] of Object.entries(LANDMARK)) {
    const cells = find(area.map, char);
    if (!cells.length) continue;
    const left = Math.min(...cells.map(c => c.x)) * TILE;
    const top = Math.min(...cells.map(c => c.y)) * TILE;
    art((x, y, w, h, color) => {
      ctx.fillStyle = COLOR[color];
      ctx.fillRect(left + x * PIXEL, top + y * PIXEL, w * PIXEL, h * PIXEL);
    });
  }
}

function drawSprite(name, x, y) {
  SPRITE[name].forEach((row, j) => [...row].forEach((c, i) => {
    if (c === " ") return;
    ctx.fillStyle = COLOR[c];
    ctx.fillRect(x * TILE + i * PIXEL, y * TILE + j * PIXEL, PIXEL, PIXEL);
  }));
}

function drawTile(c, x, y) {
  const road = c === "=";
  ctx.fillStyle = area.underground ? (c === "#" ? COLOR.l : COLOR.k) : road ? COLOR.a : COLOR.d;
  ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
  // A few speckles, same every time, so the ground isn't flat.
  ctx.fillStyle = area.underground ? (c === "#" ? COLOR.k : COLOR.l) : road ? COLOR.l : COLOR.e;
  for (let n = 0; n < 4; n++) {
    const h = (x * 73 + y * 151 + n * 37) * 2654435761 >>> 8;
    ctx.fillRect(x * TILE + (h % 12) * PIXEL, y * TILE + ((h >> 4) % 12) * PIXEL, PIXEL, PIXEL);
  }
}

function drawThing(c, x, y) {
  const sprite = { T: "tree", H: "house", B: "house", J: "house", o: "oil",
                   "<": "stairs", $: "tape", t: "torch", f: "fire" }[c] || (WORLD.entrances[c] && "door");
  if (sprite) drawSprite(sprite, x, y);
}

// Smooth roads, stamped in square art pixels so they match everything else.
function drawStreets() {
  ctx.fillStyle = COLOR.a;
  for (const street of WORLD.streets) {
    street.slice(1).forEach(([x2, y2], i) => {
      const [x1, y1] = street[i];
      const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 12);
      for (let n = 0; n <= steps; n++) {
        const at = (a, b) => (Math.round((a + (b - a) * n / steps) * 12) - 3) * PIXEL;
        ctx.fillRect(at(x1, x2), at(y1, y2), 6 * PIXEL, 6 * PIXEL);
      }
    });
  }
}

function draw() {
  canvas.width = area.map[0].length * TILE;
  canvas.height = area.map.length * TILE;
  area.map.forEach((row, y) => row.forEach((c, x) => drawTile(c, x, y)));
  if (!area.underground) drawStreets();
  // Things that stand on the ground go on top of the streets.
  area.map.forEach((row, y) => row.forEach((c, x) => drawThing(c, x, y)));
  if (!area.underground) drawLandmarks();
  monsters.forEach(m => drawSprite("jackalope", m.x, m.y));
  const jumping = cheer && (cheer.frame === 0 || cheer.frame === 2);
  drawSprite(cheer ? "cheer" : "hero", hero.x, jumping ? hero.y - .4 : hero.y);
  if (area.underground && hasTorch) drawSprite("held", hero.x, hero.y);
  if (area.underground) return;
  ctx.font = "bold 22px ui-monospace, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.lineWidth = 4;
  ctx.strokeStyle = COLOR.k;
  ctx.fillStyle = COLOR.w;
  for (const [text, x, y] of WORLD.labels) {
    const px = (x + 0.5) * TILE, py = (y + 0.7) * TILE;
    ctx.strokeText(text, px, py);
    ctx.fillText(text, px, py);
  }
  if (cheer) drawBubble(cheer.line);
}

const KEYS = {
  ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
  w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], " ": [0, 0],
};

addEventListener("keydown", event => {
  const move = KEYS[event.key];
  const light = event.key.toLowerCase() === "f";
  if (event.metaKey || event.ctrlKey) return;
  if (event.key.toLowerCase() === "m") {
    music.muted = !music.muted;
    localStorage.setItem("muted", music.muted ? "yes" : "no");
  }
  if (!(move || light)) return;
  event.preventDefault();
  if (cheer && cheer.frame < 4) return; // let them have their moment
  cheer = null;
  if (light) lightOil();
  else takeTurn(...move);
  draw();
});

// One button per character. The choice is remembered on this computer.
function pick(id) {
  if (!CHARACTERS[id]) id = "luke";
  Object.assign(SPRITE, CHARACTERS[id]);
  localStorage.setItem("player", id);
  for (const button of picker.children) button.setAttribute("aria-pressed", button.value === id);
}

const picker = document.getElementById("picker");
for (const [id, { name }] of Object.entries(CHARACTERS)) {
  const button = Object.assign(document.createElement("button"), { value: id, textContent: name });
  button.onclick = () => { pick(id); button.blur(); draw(); };
  picker.append(button);
}

pick(localStorage.getItem("player"));
enterWorld();
say("Walk to the old high school. The doors are open. Probably fine.");
draw();
