// ===== EDIT YOUR DETAILS HERE =====
const CONFIG = {
  email: "zyadalkomy93@gmail.com",
  github: "",    // e.g. "https://github.com/username"
  linkedin: "",  // e.g. "https://linkedin.com/in/username"
  cv: "",        // e.g. "assets/Moaz-Waleed-CV.pdf"
  photo: ""      // e.g. "assets/moaz.jpg" (replaces the MW circle)
};
// ==================================

const $ = (s) => document.querySelector(s);

// Mobile menu
const menu = $("#menu"), menuBtn = $(".menu-btn");
const setMenu = (open) => { menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", () => setMenu(false));

// Hero playground
let color = "#ffd84d";
function render() {
  const r = $("#radius").value, t = $("#tilt").value;
  Object.assign($("#demo").style, { borderRadius: r + "px", transform: `rotate(${t}deg)`, background: color });
  $("#code").textContent = `.card {\n  border-radius: ${r}px;\n  transform: rotate(${t}deg);\n  background: ${color};\n}`;
}
["#radius", "#tilt"].forEach((id) => $(id).addEventListener("input", render));
document.querySelectorAll(".swatches button").forEach((btn) =>
  btn.addEventListener("click", () => {
    color = btn.dataset.color;
    document.querySelectorAll(".swatches button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    render();
  })
);
render();

// Gmail: opens a new message addressed to CONFIG.email
const gmailLink = (subject = "", body = "") =>
  "https://mail.google.com/mail/?view=cm&fs=1" +
  `&to=${encodeURIComponent(CONFIG.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const NOT_SET = "The contact email has not been set up yet.";

const direct = $("#gmailDirect");
if (CONFIG.email) {
  Object.assign(direct, { href: gmailLink("Hello Moaz"), target: "_blank", rel: "noopener" });
} else {
  direct.addEventListener("click", () => ($("#formStatus").textContent = NOT_SET));
}

// Social links (shown only when filled in)
[["Email", CONFIG.email && gmailLink()], ["GitHub", CONFIG.github], ["LinkedIn", CONFIG.linkedin]]
  .filter(([, url]) => url)
  .forEach(([name, url]) => {
    const li = document.createElement("li"), a = document.createElement("a");
    a.textContent = name; a.href = url; a.target = "_blank"; a.rel = "noopener";
    li.append(a); $("#socials").append(li);
  });
if (CONFIG.cv) { $("#cvLink").href = CONFIG.cv; $("#cvLink").hidden = false; }

// Contact form: opens Gmail with the message filled in. The visitor presses Send there.
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!CONFIG.email) { $("#formStatus").textContent = NOT_SET; return; }
  const d = new FormData(e.target);
  const subject = "Portfolio message from " + d.get("name");
  const body = `${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`;
  window.open(gmailLink(subject, body), "_blank", "noopener");
  $("#formStatus").textContent = "Gmail is opening in a new tab. Press Send there to deliver your message.";
  const other = $("#mailFallback");
  other.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  other.hidden = false;
});

// ===== EDIT YOUR SKILLS HERE =====
// level: "pro" (Professional), "advanced" (Advanced) or "learning" (Learning now)
const SKILLS = [
  ["HTML5", "pro"], ["CSS3", "pro"], ["Flexbox and Grid", "pro"], ["Responsive design", "pro"],
  ["JavaScript (ES6+)", "advanced"], ["DOM and events", "advanced"], ["Canvas", "advanced"], ["Local Storage", "advanced"],
  ["Git and GitHub", "advanced"], ["VS Code", "advanced"], ["Browser DevTools", "advanced"], ["Accessibility", "advanced"],
  ["React", "learning"], ["TypeScript", "learning"], ["Tailwind CSS", "learning"], ["Working with APIs", "learning"]
];
const LEVELS = { pro: ["Professional", 3], advanced: ["Advanced", 2], learning: ["Learning now", 1] };

function showSkills(filter) {
  $("#tiles").innerHTML = SKILLS
    .filter(([, level]) => filter === "all" || level === filter)
    .map(([name, level]) => {
      const [label, bars] = LEVELS[level];
      const meter = [1, 2, 3].map((n) => `<i class="${n <= bars ? "on" : ""}"></i>`).join("");
      return `<li class="${level}"><b>${name}</b><div class="meter" aria-hidden="true">${meter}</div><small>${label}</small></li>`;
    })
    .join("");
}
document.querySelectorAll("#filters button").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll("#filters button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    showSkills(btn.dataset.level);
  })
);
showSkills("all");

// About me: photo and tabs
if (CONFIG.photo) {
  const avatar = $("#avatar");
  avatar.style.backgroundImage = `url("${CONFIG.photo}")`;
  avatar.textContent = "";
  avatar.setAttribute("role", "img");
  avatar.setAttribute("aria-label", "Photo of Moaz Waleed");
}
document.querySelectorAll("#tabs button").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tabs button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    document.querySelectorAll("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== btn.dataset.tab));
  })
);

// How I work: a chain of cards stacked backwards
const steps = [...document.querySelectorAll(".step")];
let current = 0;
function showStep(index) {
  current = (index + steps.length) % steps.length;
  steps.forEach((card, i) => {
    const depth = i - current;
    card.style.setProperty("--d", Math.max(depth, 0));
    card.classList.toggle("gone", depth < 0);
    card.classList.toggle("active", depth === 0);
    card.setAttribute("aria-hidden", depth !== 0);
  });
  [...$("#links").children].forEach((dot, i) => {
    dot.classList.toggle("on", i <= current);
    dot.setAttribute("aria-current", i === current ? "step" : "false");
  });
  $("#prevStep").disabled = current === 0;
  $("#nextStep").textContent = current === steps.length - 1 ? "Start again" : "Next step";
}
steps.forEach((card, i) => {
  const dot = document.createElement("button");
  dot.textContent = i + 1;
  dot.setAttribute("aria-label", "Go to step " + (i + 1));
  dot.addEventListener("click", () => showStep(i));
  $("#links").append(dot);
  // the front card moves forward; a card behind comes to the front
  card.addEventListener("click", () => showStep(i === current ? current + 1 : i));
});
$("#nextStep").addEventListener("click", () => showStep(current + 1));
$("#prevStep").addEventListener("click", () => showStep(current - 1));
showStep(0);

$("#year").textContent = new Date().getFullYear();
