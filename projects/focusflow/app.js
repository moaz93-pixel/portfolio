const $ = (s) => document.querySelector(s);
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
const store = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

const MODES = {
  normal: { focus: 25, rest: 5, hint: "All your tasks, with a balanced 25 minute focus session." },
  high: { focus: 50, rest: 10, hint: "High energy: only high priority tasks, with long 50 minute sessions." },
  low: { focus: 15, rest: 5, hint: "Low energy: only low priority tasks, with short 15 minute sessions." }
};
const RANK = { high: 0, medium: 1, low: 2 };
const LABEL = { high: "High priority", medium: "Medium priority", low: "Low priority" };

let tasks = load("focusflow-tasks", []).map((t) => ({ priority: "medium", when: "", deep: false, ...t }));
let stats = load("focusflow-stats", { day: "", minutes: 0 });
let mode = "normal", session = "focus", total = 0, left = 0, timer = null, endAt = 0, selected = null;
const save = () => store("focusflow-tasks", tasks);
const today = () => new Date().toDateString();
const isLate = (t) => !t.done && t.when && new Date(t.when) < new Date();

function beep() {
  try {
    const ac = new AudioContext(), osc = ac.createOscillator();
    osc.connect(ac.destination); osc.frequency.value = 880; osc.start(); osc.stop(ac.currentTime + 0.25);
    osc.onended = () => ac.close();
  } catch {}
}
function notify(message) { $("#alert span").textContent = message; $("#alert").hidden = false; beep(); }
$("#alert button").onclick = () => ($("#alert").hidden = true);

// ---------- Timer ----------
function drawTime() {
  const text = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  $("#time").textContent = text;
  $("#ring").style.setProperty("--p", ((total - left) / total) * 100);
  $("#start").textContent = timer ? "Pause" : "Start";
  document.title = timer ? `${text} | FocusFlow` : "FocusFlow";
}
function stop() { clearInterval(timer); timer = null; drawTime(); }
function setSession(type) {
  session = type;
  $("#focusBtn").textContent = `Focus ${MODES[mode].focus}`;
  $("#breakBtn").textContent = `Break ${MODES[mode].rest}`;
  $("#focusBtn").classList.toggle("active", type === "focus");
  $("#breakBtn").classList.toggle("active", type === "break");
  total = left = (type === "focus" ? MODES[mode].focus : MODES[mode].rest) * 60;
  stop();
}
function tick() {
  left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
  drawTime();
  if (left > 0) return;
  if (session === "focus") {
    if (stats.day !== today()) stats = { day: today(), minutes: 0 };
    stats.minutes += total / 60;
    store("focusflow-stats", stats);
    notify("Focus session finished. Take a break!");
    setSession("break");
  } else {
    notify("Break is over. Ready to focus again?");
    setSession("focus");
  }
  drawTasks();
}
$("#start").onclick = () => {
  if (timer) return stop();
  endAt = Date.now() + left * 1000;
  timer = setInterval(tick, 250);
  drawTime();
};
$("#reset").onclick = () => setSession(session);
$("#focusBtn").onclick = () => setSession("focus");
$("#breakBtn").onclick = () => setSession("break");

// ---------- Modes ----------
function setMode(name) {
  mode = name;
  document.body.dataset.mode = name;
  document.querySelectorAll("#modes button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === name));
  $("#modeHint").textContent = MODES[name].hint;
  if (!timer) setSession("focus");   // a running session is never thrown away
  else $("#modeHint").textContent += " The new length starts after you press Reset.";
  drawTasks();
}
document.querySelectorAll("#modes button").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));

// ---------- Tasks ----------
function make(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function drawTasks() {
  const list = $("#list");
  list.textContent = "";
  const shown = tasks
    .filter((t) => (mode === "normal" || t.priority === mode) && (!$("#onlyDeep").checked || t.deep))
    .sort((a, b) => a.done - b.done || RANK[a.priority] - RANK[b.priority] || (a.when || "9").localeCompare(b.when || "9"));

  shown.forEach((t) => {
    const li = make("li", "", [t.priority, t.done && "done", isLate(t) && "late", t.id === selected && "selected"].filter(Boolean).join(" "));
    const check = make("input");
    check.type = "checkbox"; check.checked = t.done; check.setAttribute("aria-label", "Done: " + t.text);
    check.onchange = () => { t.done = check.checked; save(); drawTasks(); };

    const when = t.when ? new Date(t.when).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true }) : "No time set";
    const info = make("div", "", "info");
    info.append(make("b", t.text), make("small", [LABEL[t.priority], (isLate(t) ? "Overdue: " : "") + when, t.deep && "Deep focus"].filter(Boolean).join(", ")));

    const focus = make("button", "Focus"), del = make("button", "Delete");
    focus.type = del.type = "button";
    focus.onclick = () => { selected = t.id; $("#current").textContent = "Focusing on: " + t.text; drawTasks(); };
    del.onclick = () => {
      tasks = tasks.filter((x) => x !== t);
      if (selected === t.id) { selected = null; $("#current").textContent = "Pick a task to focus on"; }
      save(); drawTasks();
    };
    li.append(check, info, focus, del);
    list.append(li);
  });

  const done = tasks.filter((t) => t.done).length;
  $("#statDone").textContent = done;
  $("#statMin").textContent = stats.day === today() ? stats.minutes : 0;
  $("#statLate").textContent = tasks.filter(isLate).length;
  $("#summary").textContent = shown.length ? `${done} of ${tasks.length} tasks done` : "Nothing to show here. Add a task or change the mode.";
}
$("#onlyDeep").onchange = drawTasks;
$("#form").onsubmit = (e) => {
  e.preventDefault();
  const text = $("#input").value.trim();
  if (!text) return;
  const when = $("#when").value;
  // a time already in the past is shown as overdue, without a pop-up
  tasks.push({ id: Date.now(), text, priority: $("#priority").value, when, deep: $("#deep").checked, done: false, reminded: !!when && new Date(when) < new Date() });
  e.target.reset();
  save(); drawTasks();
};

// Reminder when a task's time arrives (while this page is open)
function remind() {
  const due = tasks.find((t) => isLate(t) && !t.reminded);
  if (due) { due.reminded = true; save(); notify("It's time for: " + due.text); }
  drawTasks();
}
setInterval(remind, 15000);
setMode("normal");
remind();
