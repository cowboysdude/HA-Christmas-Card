/*
 * Holiday Countdown Card  v2.0.0   by cowboysdude
 * https://github.com/cowboysdude/HA-Christmas-Card
 *
 * Counts the days to Christmas, then to New Year's. On December 31 it turns into a
 * live clock with seconds. The last 10 seconds fill the whole screen, then fireworks.
 *
 * type: custom:holiday-countdown-card
 *
 * See it now: add ?countdown-demo to the address of the page the card is on.
 */
(() => {
if (window.__holidayCountdown) return;
window.__holidayCountdown = true;

const HERE = new URL(import.meta.url);
const IMG = (name) => new URL(name, HERE).href + "?v=2";   // the pictures sit next to this file
// big finish: "all" = any page that is open, "card" = only where the card is showing, "off" = never
const FINISH = (HERE.searchParams.get("finish") || "all").toLowerCase();
const pad = (n) => String(n).padStart(2, "0");

// "shift" moves the clock for previews; it is 0 in normal use
let shift = 0;
const clock = () => new Date(Date.now() + shift);
function startAt(when, minutes) {
  const t = when instanceof Date ? when : new Date(String(when).replace(" ", "T") + (/\d:\d/.test(when) ? "" : "T12:00:00"));
  if (isNaN(t)) return;
  shift = t - Date.now();
  if (minutes) setTimeout(() => { shift = 0; }, minutes * 60000);
}
if (/[?&#]countdown-demo/.test(location.href)) startAt(new Date(new Date().getFullYear(), 11, 31, 23, 59, 36), 1);

function info() {
  const now = clock(), y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
  if (m === 0 && d === 1) return { mode: "ny_day", since: now - new Date(y, 0, 1), year: y };
  if (m === 11 && d === 25) return { mode: "xmas_day", year: y };
  const ny = m === 11 && d > 25, target = ny ? new Date(y + 1, 0, 1) : new Date(y, 11, 25);
  const days = Math.round((target - new Date(y, m, d)) / 86400000);
  return ny && days === 1 ? { mode: "clock", left: target - now, year: y + 1, target } : { mode: ny ? "ny" : "xmas", days, year: y + 1, target };
}
const cards = new Set();

// ---------- the card ----------
class HolidayCountdownCard extends HTMLElement {
  setConfig(c) {
    this._c = c || {};
    if (this._c.preview) startAt(this._c.preview);
    if (this.shadowRoot) return;
    this.attachShadow({ mode: "open" }).innerHTML = `<style>
      ha-card{padding:16px;text-align:center;color:var(--primary-text-color)}
      img{display:block;margin:4px auto 10px}
      .big{font-size:clamp(30px,10cqw,48px);font-weight:700;line-height:1.15;margin:6px 0}
      .clock{font-size:clamp(44px,15cqw,84px);font-weight:700;letter-spacing:.01em;font-variant-numeric:tabular-nums;line-height:1.1;margin:4px 0;color:var(--countdown-color,#e5a32e);white-space:nowrap}
      .wrap{container-type:inline-size;width:100%}
      ha-card{display:block}b{display:block;font-weight:700;font-size:18px}
      small{display:block;margin-top:8px;font-size:14px;color:var(--secondary-text-color,#8b95a5)}
    </style><ha-card><img alt=""><div class="wrap"><div class="n"></div></div><b></b><small></small></ha-card>`;
  }
  set hass(h) { this._draw(); }
  connectedCallback() { cards.add(this); this._t = setInterval(() => this._draw(), 250); this._draw(); }
  disconnectedCallback() { cards.delete(this); clearInterval(this._t); }
  _draw() {
    const r = this.shadowRoot; if (!r) return;
    const x = info(), xmas = x.mode.startsWith("xmas");
    let n, cls = "n big", label = "", date = x.target ? x.target.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "";
    if (x.mode === "clock") {
      const s = Math.max(0, Math.ceil(x.left / 1000));
      n = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; cls = "n clock"; label = `until ${x.year}`;
    } else if (x.mode === "ny_day") n = "HAPPY NEW YEAR!";
    else if (x.mode === "xmas_day") n = "MERRY CHRISTMAS!";
    else { n = String(x.days); label = `${x.days === 1 ? "day" : "days"} until ${xmas ? "Christmas" : "New Year's"}`; }
    const key = [n, label, date, xmas].join("|");
    if (key === this._key) return;
    this._key = key;
    const img = r.querySelector("img"), src = IMG(xmas ? "christmas-tree.svg" : "new-year.svg");
    if (img.src !== src) { img.src = src; img.width = Number(this._c.image_width) || (xmas ? 100 : 140); }
    const e = r.querySelector(".n"); e.className = cls; e.textContent = n;
    r.querySelector("b").textContent = label; r.querySelector("small").textContent = date;
  }
  getCardSize() { return 4; }
  getGridOptions() { return { columns: 12, rows: "auto" }; }
  static getStubConfig() { return {}; }
}
if (!customElements.get("holiday-countdown-card")) customElements.define("holiday-countdown-card", HolidayCountdownCard);
(window.customCards = window.customCards || []).push({ type: "holiday-countdown-card", name: "Holiday Countdown", description: "Christmas and New Year's countdown with a live clock and a big 10-9-8 finish" });

// ---------- the big finish: 10, 9, 8 ... fireworks ----------
let box = null, shown = null, cv, cx, raf = 0, rockets = [], sparks = [], party = false;
const calmDone = 30000;                               // fireworks run this long after midnight
function open() {
  box = document.createElement("div");
  box.id = "holiday-countdown-finish";
  box.style.cssText = "position:fixed;inset:0;z-index:9500;pointer-events:none;overflow:hidden;background:rgba(4,7,16,.82);opacity:0;transition:opacity .8s;display:flex;align-items:center;justify-content:center";
  cv = document.createElement("canvas"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  const t = document.createElement("div"); t.className = "t";
  t.style.cssText = "position:relative;text-align:center;font-family:Outfit,Roboto,sans-serif;font-weight:800;color:#ffd27a;font-variant-numeric:tabular-nums;line-height:1;text-shadow:0 4px 40px rgba(0,0,0,.6)";
  box.append(cv, t); document.body.append(box);
  const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx = cv.getContext("2d"); cx.scale(d, d);
  requestAnimationFrame(() => { if (box) box.style.opacity = 1; });
}
function close() {
  if (!box) return;
  const b = box; box = null; shown = null; party = false; cancelAnimationFrame(raf); raf = 0; rockets = []; sparks = [];
  b.style.opacity = 0; setTimeout(() => b.remove(), 900);
}
function say(text, size) {
  if (shown === text) return;
  shown = text;
  const t = box.querySelector(".t"); t.textContent = text; t.style.fontSize = size;
  t.animate([{ transform: "scale(1.5)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: 0.25 }, { transform: "scale(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.2,.9,.3,1)" });
}
const COLORS = ["#ffd27a", "#7ec8ff", "#8ff0b5", "#c9a6ff", "#ff9f5a", "#ffffff"];
function burst(x, y) {
  const c = COLORS[Math.floor(Math.random() * COLORS.length)], c2 = COLORS[Math.floor(Math.random() * COLORS.length)], n = 90, p = 170 + Math.random() * 170;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = p * Math.sqrt(0.15 + Math.random() * 0.85), l = 1.2 + Math.random() * 1.1;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l, m: l, c: Math.random() < 0.75 ? c : c2 });
  }
}
let last = 0, next = 0;
function frame(t) {
  if (!box) return;
  raf = requestAnimationFrame(frame);
  const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016), W = innerWidth, H = innerHeight; last = t;
  cx.globalCompositeOperation = "destination-out"; cx.globalAlpha = 1; cx.fillStyle = `rgba(0,0,0,${1 - Math.pow(0.0025, dt)})`; cx.fillRect(0, 0, W, H);
  cx.globalCompositeOperation = "lighter";
  if (party && t > next) { rockets.push({ x: W * (0.1 + Math.random() * 0.8), y: H, vy: -H * (0.75 + Math.random() * 0.3), top: H * (0.12 + Math.random() * 0.33) }); next = t + 280 + Math.random() * 520; }
  rockets = rockets.filter((r) => {
    const oy = r.y; r.y += r.vy * dt;
    cx.strokeStyle = "#ffe9c2"; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(r.x, oy); cx.lineTo(r.x, r.y); cx.stroke();
    if (r.y <= r.top) { burst(r.x, r.y); return false; } return true;
  });
  cx.lineCap = "round";
  sparks = sparks.filter((s) => {
    const ox = s.x, oy = s.y; s.vx *= 1 - 1.5 * dt; s.vy = s.vy * (1 - 1.5 * dt) + 95 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt;
    if (s.l <= 0) return false;
    cx.globalAlpha = Math.min(1, s.l / s.m * 1.4); cx.strokeStyle = s.c; cx.lineWidth = 2.6; cx.beginPath(); cx.moveTo(ox, oy); cx.lineTo(s.x, s.y); cx.stroke(); return true;
  });
  cx.globalAlpha = 1;
}
if (FINISH !== "off") setInterval(() => {
  const x = FINISH === "card" && !cards.size ? { mode: "none" } : info();
  const s = x.mode === "clock" ? Math.ceil(x.left / 1000) : 99;
  if (s >= 1 && s <= 10) { if (!box) open(); say(String(s), "min(62vh,52vw)"); }
  else if (x.mode === "ny_day" && x.since < calmDone && (box || x.since < 5000)) {
    if (!box) open();
    if (!party) { party = true; box.style.background = "rgba(4,7,16,.85)"; last = 0; raf = requestAnimationFrame(frame); }
    say(`Happy New Year!\n${x.year}`, "min(13vh,9vw)"); box.querySelector(".t").style.whiteSpace = "pre-line"; box.querySelector(".t").style.lineHeight = "1.2";
  } else if (box) close();
}, 100);
})();
