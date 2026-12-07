const $ = (s) => document.querySelector(s);
const canvas = $("#game"), ctx = canvas.getContext("2d");
const SIZE = 20, CELLS = canvas.width / SIZE;

const WORLDS = {
  neon:   { bg: "#14174a", head: "#ffd84d", body: "#7ef0c8", food: "#ff7ab0", wrap: false, hint: "Classic: don't hit the walls or yourself.", blocks: [] },
  forest: { bg: "#1d4a29", head: "#ffd84d", body: "#b5e655", food: "#ff5252", wrap: false, hint: "Forest: eat the apples and dodge the trees.",
            blocks: [[3,3],[4,3],[15,4],[16,4],[5,15],[5,16],[14,14],[15,14],[10,5],[10,16]] },
  desert: { bg: "#d9a05b", head: "#14532d", body: "#2e7d46", food: "#c2185b", wrap: false, hint: "Desert: watch out for the rocks.",
            blocks: [[4,5],[5,5],[4,6],[14,5],[15,5],[15,6],[4,14],[15,14],[10,3],[10,17],[2,12],[17,8]] },
  ice:    { bg: "#cdefff", head: "#0b3d91", body: "#2563c9", food: "#e0356f", wrap: true, hint: "Ice: walls are open, so slide through to the other side.",
            blocks: [[9,6],[10,6],[9,14],[10,14],[4,4],[15,15]] }
};
const SPEEDS = { easy: 180, normal: 130, hard: 90 };
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const KEYS = { arrowup: "up", arrowdown: "down", arrowleft: "left", arrowright: "right", w: "up", s: "down", a: "left", d: "right" };

let world = "neon", speed = "normal", sound = true, audio;
let snake, dir, queue, food, star, score, eaten, best, timer, state = "ready";

const same = (a, b) => a && b && a.x === b.x && a.y === b.y;
const blocked = (p) => WORLDS[world].blocks.some(([x, y]) => x === p.x && y === p.y);
const bestKey = () => `snake-best-${world}-${speed}`;

function beep(freq, length = 0.08) {
  if (!sound) return;
  try {
    audio = audio || new AudioContext();
    const osc = audio.createOscillator(), gain = audio.createGain();
    gain.gain.value = 0.08; osc.frequency.value = freq;
    osc.connect(gain).connect(audio.destination);
    osc.start(); osc.stop(audio.currentTime + length);
  } catch {}
}
function freeCell() {
  const free = [];
  for (let x = 0; x < CELLS; x++)
    for (let y = 0; y < CELLS; y++) {
      const p = { x, y };
      if (!blocked(p) && !snake.some((s) => same(s, p)) && !same(p, food) && !same(p, star)) free.push(p);
    }
  return free[Math.floor(Math.random() * free.length)];
}
function stats() {
  $("#score").textContent = score;
  $("#level").textContent = 1 + Math.floor(eaten / 5);
  $("#best").textContent = best;
}
function reset() {
  clearTimeout(timer);
  snake = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
  dir = DIRS.right; queue = []; score = 0; eaten = 0; star = null; food = null; best = 0;
  try { best = Number(localStorage.getItem(bestKey())) || 0; } catch {}
  food = freeCell();
  stats();
}

// ---------- Drawing ----------
function circle(x, y, r, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
function shape(points, color) {
  ctx.fillStyle = color; ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.fill();
}
function drawBlock([cx, cy]) {
  const x = cx * SIZE, y = cy * SIZE;
  if (world === "forest") {
    ctx.fillStyle = "#6b4226"; ctx.fillRect(x + 8, y + 13, 4, 7);
    shape([[x + 10, y], [x + 20, y + 15], [x, y + 15]], "#4caf50");
  } else if (world === "desert") {
    shape([[x + 1, y + 18], [x + 4, y + 6], [x + 11, y + 2], [x + 18, y + 9], [x + 19, y + 18]], "#6d4c41");
  } else {
    ctx.fillStyle = "#5fb4e6"; ctx.fillRect(x + 1, y + 1, 18, 18);
    ctx.fillStyle = "#ffffffaa"; ctx.fillRect(x + 4, y + 4, 5, 5);
  }
}
function drawStar(p) {
  const x = p.x * SIZE + 10, y = p.y * SIZE + 10;
  shape(Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 4.5 : 10, a = (Math.PI / 5) * i - Math.PI / 2;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  }), "#ffc400");
  ctx.strokeStyle = "#5a3d00"; ctx.lineWidth = 1.5; ctx.stroke();
}
function draw(message) {
  const w = WORLDS[world];
  ctx.fillStyle = w.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
  w.blocks.forEach(drawBlock);
  if (food) circle(food.x * SIZE + 10, food.y * SIZE + 10, 8, w.food);
  if (star) drawStar(star);
  snake.forEach((p, i) => {
    ctx.fillStyle = i ? w.body : w.head;
    ctx.beginPath(); ctx.roundRect(p.x * SIZE + 1, p.y * SIZE + 1, SIZE - 2, SIZE - 2, 6); ctx.fill();
  });
  if (message) {
    ctx.fillStyle = "#000000b0"; ctx.fillRect(0, 100, canvas.width, 60);
    ctx.fillStyle = "#fff"; ctx.font = "700 26px system-ui"; ctx.textAlign = "center";
    ctx.fillText(message, canvas.width / 2, 139);
  }
}

// ---------- Game loop ----------
const delay = () => Math.max(55, SPEEDS[speed] - Math.floor(eaten / 5) * 10);
function step() {
  if (queue.length) dir = queue.shift();
  const head = { x: snake[0].x + dir[0], y: snake[0].y + dir[1] };
  if (WORLDS[world].wrap) { head.x = (head.x + CELLS) % CELLS; head.y = (head.y + CELLS) % CELLS; }
  const eating = same(head, food), bonus = same(head, star);
  const body = eating || bonus ? snake : snake.slice(0, -1);
  const outside = head.x < 0 || head.y < 0 || head.x >= CELLS || head.y >= CELLS;
  if (outside || blocked(head) || body.some((p) => same(p, head))) return finish("Game over");

  snake.unshift(head);
  if (!eating && !bonus) snake.pop();
  if (eating) {
    score++; eaten++; beep(660);
    food = null; food = freeCell();
    if (eaten % 4 === 0 && !star) { const p = freeCell(); if (p) star = { ...p, ticks: 45 }; }
  }
  if (bonus) { score += 5; star = null; beep(1040, 0.18); }
  if (star && --star.ticks <= 0) star = null;
  if (score > best) { best = score; try { localStorage.setItem(bestKey(), best); } catch {} }
  stats();
  if (!food) return finish("You win!");
  draw();
  timer = setTimeout(step, delay());
}
function finish(message) {
  state = "over"; clearTimeout(timer); beep(150, 0.4); draw(message); $("#play").textContent = "Play again";
}
function toggle() {
  if (state === "playing") {
    state = "paused"; clearTimeout(timer); draw("Paused"); $("#play").textContent = "Resume";
  } else {
    if (state !== "paused") reset();
    state = "playing"; $("#play").textContent = "Pause"; draw();
    timer = setTimeout(step, delay());
  }
}
function turn(name) {
  if (state !== "playing") return;
  const next = DIRS[name], last = queue.length ? queue[queue.length - 1] : dir;
  if (queue.length < 2 && next[0] !== -last[0] && next[1] !== -last[1]) queue.push(next);
}
function newGame() {
  state = "ready"; reset();
  document.body.dataset.world = world;
  $("#hint").textContent = WORLDS[world].hint;
  $("#play").textContent = "Start game";
  draw("Press Start");
}

// ---------- Controls ----------
function choose(selector, button) {
  document.querySelectorAll(selector).forEach((b) => b.setAttribute("aria-pressed", b === button));
}
document.querySelectorAll("[data-world]:not(body)").forEach((b) => (b.onclick = () => { world = b.dataset.world; choose("#worlds button", b); newGame(); }));
document.querySelectorAll("[data-speed]").forEach((b) => (b.onclick = () => { speed = b.dataset.speed; choose("#levels button", b); newGame(); }));
$("#sound").onclick = () => {
  sound = !sound;
  $("#sound").textContent = sound ? "Sound on" : "Sound off";
  $("#sound").setAttribute("aria-pressed", sound);
};
$("#play").onclick = toggle;
document.querySelectorAll(".pad button").forEach((b) => (b.onclick = () => turn(b.dataset.dir)));
addEventListener("keydown", (e) => {
  const name = KEYS[e.key.toLowerCase()];
  if (name) { e.preventDefault(); turn(name); }
  if (e.code === "Space") { e.preventDefault(); if (!e.repeat) toggle(); }
});
addEventListener("keyup", (e) => { if (e.code === "Space") e.preventDefault(); });
let touch = null;
canvas.addEventListener("pointerdown", (e) => (touch = [e.clientX, e.clientY]));
canvas.addEventListener("pointerup", (e) => {
  if (!touch) return;
  const dx = e.clientX - touch[0], dy = e.clientY - touch[1];
  touch = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
  turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
});
newGame();
