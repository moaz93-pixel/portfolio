const $ = (s) => document.querySelector(s);
const canvas = $("#board"), ctx = canvas.getContext("2d");
const N = 16, CELL = canvas.width / N;
const COLORS = ["#101446", "#ffffff", "#e53935", "#fb8c00", "#ffd84d", "#43a047", "#18a589", "#29b6f6", "#2b3be0", "#8e24aa", "#ff7ab0", "#8d5a3b"];

let pixels = Array(N * N).fill(null);
try {
  const saved = JSON.parse(localStorage.getItem("pixel-art"));
  if (Array.isArray(saved) && saved.length === N * N) pixels = saved;
} catch {}
let color = "#2b3be0", tool = "pencil", mirror = false, history = [], drawing = false, cursor = null;
const save = () => { try { localStorage.setItem("pixel-art", JSON.stringify(pixels)); } catch {} };

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pixels.forEach((c, i) => {
    if (c) { ctx.fillStyle = c; ctx.fillRect((i % N) * CELL, Math.floor(i / N) * CELL, CELL, CELL); }
  });
  ctx.strokeStyle = "#1014461f"; ctx.lineWidth = 1;
  for (let i = 1; i < N; i++) {
    ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, canvas.height);
    ctx.moveTo(0, i * CELL); ctx.lineTo(canvas.width, i * CELL); ctx.stroke();
  }
  if (cursor) { ctx.strokeStyle = "#e0356f"; ctx.lineWidth = 3; ctx.strokeRect(cursor.x * CELL, cursor.y * CELL, CELL, CELL); }
}
function remember() { history.push([...pixels]); if (history.length > 50) history.shift(); }
function flood(x, y, from, to) {
  const stack = [[x, y]];
  while (stack.length) {
    const [a, b] = stack.pop();
    if (a < 0 || b < 0 || a >= N || b >= N || pixels[b * N + a] !== from) continue;
    pixels[b * N + a] = to;
    stack.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]);
  }
}
function paint(x, y) {
  const value = tool === "eraser" ? null : color;
  (mirror ? [x, N - 1 - x] : [x]).forEach((px) => {
    if (tool === "fill") { const from = pixels[y * N + px]; if (from !== value) flood(px, y, from, value); }
    else pixels[y * N + px] = value;
  });
  save(); render();
}
function cellAt(e) {
  const box = canvas.getBoundingClientRect();
  const x = Math.floor(((e.clientX - box.left - canvas.clientLeft) / canvas.clientWidth) * N);
  const y = Math.floor(((e.clientY - box.top - canvas.clientTop) / canvas.clientHeight) * N);
  return { x: Math.min(N - 1, Math.max(0, x)), y: Math.min(N - 1, Math.max(0, y)) };
}
canvas.addEventListener("pointerdown", (e) => {
  canvas.setPointerCapture(e.pointerId);
  drawing = tool !== "fill"; cursor = null;
  remember();
  const { x, y } = cellAt(e); paint(x, y);
});
canvas.addEventListener("pointermove", (e) => { if (drawing) { const { x, y } = cellAt(e); paint(x, y); } });
["pointerup", "pointercancel"].forEach((n) => canvas.addEventListener(n, () => (drawing = false)));
canvas.addEventListener("keydown", (e) => {
  const moves = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  if (!moves[e.key] && e.key !== "Enter" && e.key !== " ") return;
  e.preventDefault();
  cursor = cursor || { x: 7, y: 7 };
  if (moves[e.key]) {
    cursor = { x: (cursor.x + moves[e.key][0] + N) % N, y: (cursor.y + moves[e.key][1] + N) % N };
    render();
  } else { remember(); paint(cursor.x, cursor.y); }
});

function press(selector, active) {
  document.querySelectorAll(selector).forEach((b) => b.setAttribute("aria-pressed", b === active));
}
function setColor(value, swatch) {
  color = value;
  press("#palette button", swatch);
  if (tool === "eraser") $("[data-tool=pencil]").click();
}
COLORS.forEach((c) => {
  const b = document.createElement("button");
  b.style.background = c; b.setAttribute("aria-label", "Color " + c); b.setAttribute("aria-pressed", c === color);
  b.onclick = () => setColor(c, b);
  $("#palette").append(b);
});
$("#custom").oninput = (e) => setColor(e.target.value, null);
document.querySelectorAll("[data-tool]").forEach((b) => (b.onclick = () => { tool = b.dataset.tool; press("[data-tool]", b); }));
$("#mirror").onclick = () => { mirror = !mirror; $("#mirror").setAttribute("aria-pressed", mirror); };
$("#undo").onclick = () => { if (history.length) { pixels = history.pop(); save(); render(); } };
$("#clear").onclick = () => { remember(); pixels = Array(N * N).fill(null); save(); render(); };

// Example drawings: each letter is a color
const KEY = { r: "#e53935", y: "#ffd84d", k: "#101446", p: "#ff7ab0", g: "#43a047", b: "#8d5a3b", w: "#ffffff" };
const EXAMPLES = [
  ["..rr..rr..", ".rrrrrrrr.", "rrwrrrrrrr", "rwrrrrrrrr", "rrrrrrrrrr", ".rrrrrrrr.", "..rrrrrr..", "...rrrr...", "....rr...."],
  ["...yyyy...", ".yyyyyyyy.", ".yykyykyy.", "yyykyykyyy", "yyyyyyyyyy", "yykyyyykyy", ".yykkkkyy.", ".yyyyyyyy.", "...yyyy..."],
  ["...pppp...", "..ppyypp..", "..ppyypp..", "...pppp...", "....gg....", ".gg.gg....", "..gggg.gg.", "....gggg..", "...bbbb..."]
];
let next = 0;
$("#idea").onclick = () => {
  remember();
  const art = EXAMPLES[next++ % EXAMPLES.length];
  pixels = Array(N * N).fill(null);
  art.forEach((row, y) => [...row].forEach((ch, x) => {
    if (KEY[ch]) pixels[(y + Math.floor((N - art.length) / 2)) * N + x + 3] = KEY[ch];
  }));
  save(); render();
};
$("#download").onclick = () => {
  const out = document.createElement("canvas"), o = out.getContext("2d"), s = 32;
  out.width = out.height = N * s;
  pixels.forEach((c, i) => { if (c) { o.fillStyle = c; o.fillRect((i % N) * s, Math.floor(i / N) * s, s, s); } });
  const a = document.createElement("a");
  a.download = "my-pixel-art.png"; a.href = out.toDataURL("image/png"); a.click();
};
render();
