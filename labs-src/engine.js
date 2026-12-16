/* ===== Tiny 3D engine: canvas 2D, perspective camera, painter's algorithm ===== */
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
let W = 300, H = 300, DPR = 1;
const Cam = { yaw: 0.0, pitch: 1.0, dist: 22, fov: 550, base: 22, tx: 0, ty: 0, tz: 0 };
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = cv.clientWidth || 300; H = cv.clientHeight || 300;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  Cam.fov = Cam.base * Math.min(W, H * 0.8) * 0.064; // fit the scene on any screen size
}
window.addEventListener('resize', resize);

let MIR = false; // mirror pass: draws the scene upside-down under the floor for glossy reflections
function P(x, y, z) {
  if (MIR) y = -y;
  const px = x - Cam.tx, py = y - Cam.ty, pz = z - Cam.tz;
  const cy = Math.cos(Cam.yaw), sy = Math.sin(Cam.yaw), cp = Math.cos(Cam.pitch), sp = Math.sin(Cam.pitch);
  const x1 = px * cy - pz * sy, z1 = px * sy + pz * cy;
  const y2 = py * cp + z1 * sp, z2 = -py * sp + z1 * cp;
  const d = Cam.dist + z2, k = Cam.fov / Math.max(0.5, d);
  return { x: W / 2 + x1 * k, y: H * 0.5 - y2 * k, k: k, d: d };
}
// screen point -> world point on the horizontal plane y = yp
function unproject(sx, sy, yp) {
  const cy = Math.cos(Cam.yaw), sy_ = Math.sin(Cam.yaw), cp = Math.cos(Cam.pitch), sp = Math.sin(Cam.pitch);
  const nx = (sx - W / 2) / Cam.fov, ny = (sy - H / 2) / Cam.fov;
  const den = -ny * cp - sp;
  if (Math.abs(den) < 1e-4) return null;
  const d = (yp - Cam.ty - Cam.dist * sp) / den;
  if (d <= 0) return null;
  const x1 = nx * d, y2 = -ny * d, z2 = d - Cam.dist;
  const z1 = y2 * sp + z2 * cp;
  return [x1 * cy + z1 * sy_ + Cam.tx, yp, -x1 * sy_ + z1 * cy + Cam.tz];
}

let QH = true; // HD quality (reflections, particles, smooth cylinders). Saved on the phone.
try { QH = localStorage.getItem('vl_q') !== 'low'; } catch (e) { /* ignore */ }
let L = [];
let DB = 0; // depth bias: set to 1000 while drawing the floor/table so it is always painted first
let TF = (x, y, z) => [x, y, z];
const tp = (x, y, z) => TF(x, y, z);

function poly(pts, col, a) {
  const sp = []; let ds = 0;
  for (const p of pts) { const q = P(p[0], p[1], p[2]); sp.push(q); ds += q.d; }
  const A = pts[0], B = pts[1], C = pts[2];
  const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  const nl = Math.hypot(nx, ny, nz) || 1;
  const f = 0.34 + 0.66 * Math.abs((nx * 0.35 + ny * 0.85 + nz * 0.4) / nl);
  const sp2 = Math.pow(Math.abs((nx * 0.2 + ny * 0.92 + nz * 0.33) / nl), 26) * 0.5 * 255; // specular shine
  const cc = (v) => Math.min(255, v * f + sp2) | 0;
  L.push({ t: 0, d: ds / pts.length + DB, sp, c: 'rgba(' + cc(col[0]) + ',' + cc(col[1]) + ',' + cc(col[2]) + ',' + (a == null ? 1 : a) + ')' });
}
const Spin = { on: false };
function shadow(cx, cz, r, a, sx) { // soft, blurred contact shadow on the floor
  const q0 = P(cx + 0.3, 0.03, cz - 0.2), q1 = P(cx + 0.3 + r * (sx || 1), 0.03, cz - 0.2), q2 = P(cx + 0.3, 0.03, cz - 0.2 + r);
  L.push({ t: 6, d: q0.d + 600 + DB, x: q0.x, y: q0.y, rx: Math.max(1, Math.hypot(q1.x - q0.x, q1.y - q0.y)), ry: Math.max(1, Math.abs(q2.y - q0.y)), a: a == null ? 0.3 : a });
}
function withMirror(fn, alpha) { // reflections: run the draw function upside-down, faint, painted between floor and objects
  if (!QH) return;
  const s = L.length; MIR = true; try { fn(); } finally { MIR = false; }
  for (let i = L.length - 1; i >= s; i--) { const it = L[i]; if (it.t === 3 || it.t === 4 || it.t === 6) { L.splice(i, 1); continue; } it.m = alpha || 0.13; it.d += 700; }
}
function box(cx, cy, cz, sx, sy, sz, col, a) {
  const hx = sx / 2, hy = sy / 2, hz = sz / 2, v = [];
  for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) v.push(tp(cx + i * hx, cy + j * hy, cz + k * hz));
  [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]].forEach((q) => poly(q.map((i) => v[i]), col, a));
}
function cylX(cx, cy, cz, len, r, col, seg, a, r2) {
  seg = seg || (QH ? 24 : 14); if (r2 == null) r2 = r;
  const A = [], B = [];
  for (let i = 0; i < seg; i++) {
    const t = i / seg * 6.2832, c = Math.cos(t), s = Math.sin(t);
    A.push(tp(cx, cy + r * s, cz + r * c)); B.push(tp(cx + len, cy + r2 * s, cz + r2 * c));
  }
  for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; poly([A[i], A[j], B[j], B[i]], col, a); }
  poly(A, col, a); poly(B, col, a);
}
function cylY(cx, cy, cz, h, r, col, seg, a, r2) {
  seg = seg || (QH ? 24 : 14); if (r2 == null) r2 = r;
  const A = [], B = [];
  for (let i = 0; i < seg; i++) {
    const t = i / seg * 6.2832, c = Math.cos(t), s = Math.sin(t);
    A.push(tp(cx + r * c, cy, cz + r * s)); B.push(tp(cx + r2 * c, cy + h, cz + r2 * s));
  }
  for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; poly([A[i], A[j], B[j], B[i]], col, a); }
  poly(A, col, a); poly(B, col, a);
}
function sphere(cx, cy, cz, r, col, a) {
  const w = tp(cx, cy, cz), q = P(w[0], w[1], w[2]);
  L.push({ t: 1, d: q.d + DB, x: q.x, y: q.y, r: r * q.k, c: col, a: a == null ? 1 : a });
}
function glow(cx, cy, cz, r, col, a) {
  const w = tp(cx, cy, cz), q = P(w[0], w[1], w[2]);
  L.push({ t: 3, d: q.d - 0.6 + DB, x: q.x, y: q.y, r: r * q.k, c: col, a });
}
function dot(cx, cy, cz, r, col, a) {
  const w = tp(cx, cy, cz), q = P(w[0], w[1], w[2]);
  L.push({ t: 5, d: q.d + DB, x: q.x, y: q.y, r: r * q.k, c: col, a: a == null ? 1 : a });
}
function line3(pts, w, col, a) {
  const sp = []; let ds = 0, ks = 0;
  for (const p of pts) { const q = P(p[0], p[1], p[2]); sp.push(q); ds += q.d; ks += q.k; }
  L.push({ t: 2, d: ds / pts.length - 0.02 + DB, sp, w: w * ks / pts.length, c: col, a: a == null ? 1 : a });
}
function text3(cx, cy, cz, str, size, col) {
  const w = tp(cx, cy, cz), q = P(w[0], w[1], w[2]);
  L.push({ t: 4, d: q.d - 0.5 + DB, x: q.x, y: q.y, s: size * q.k, str, c: col || [255, 255, 255] });
}
const rgb = (c, a) => 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : a) + ')';

function render() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const now = performance.now() / 1000; // drifting light particles for depth
  if (QH) { // slow drifting light for a modern, lively look
    const gx = W * (0.5 + 0.35 * Math.sin(now * 0.15 + Cam.yaw)), gy = H * 0.34, gr = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.7);
    gr.addColorStop(0, 'rgba(120,165,255,0.11)'); gr.addColorStop(1, 'rgba(120,165,255,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  }
  for (let i = 0; i < (QH ? 34 : 10); i++) {
    const x = ((i * 97.3 + now * (4 + (i % 4) * 3)) % (W + 20)) - 10, y = ((i * 53.7 + Math.sin(now * 0.4 + i) * 14 + H * 0.2) % (H + 20)) - 10;
    ctx.fillStyle = 'rgba(' + (i % 2 ? '53,214,196' : '139,124,255') + ',' + (0.1 + 0.12 * ((i * 7) % 5) / 5) + ')';
    ctx.beginPath(); ctx.arc(x, y, 1 + (i % 3), 0, 6.2832); ctx.fill();
  }
  L.sort((a, b) => b.d - a.d);
  for (const it of L) {
    ctx.globalAlpha = it.m || 1;
    if (it.t === 6) {
      ctx.save(); ctx.translate(it.x, it.y); ctx.scale(1, it.ry / it.rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, it.rx); g.addColorStop(0, 'rgba(0,0,0,' + Math.min(0.9, it.a * 1.6) + ')'); g.addColorStop(0.6, 'rgba(0,0,0,' + it.a * 0.7 + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, it.rx, 0, 6.2832); ctx.fill(); ctx.restore(); continue;
    }
    if (it.t === 0) {
      ctx.beginPath(); ctx.moveTo(it.sp[0].x, it.sp[0].y);
      for (let i = 1; i < it.sp.length; i++) ctx.lineTo(it.sp[i].x, it.sp[i].y);
      ctx.closePath(); ctx.fillStyle = it.c; ctx.fill(); ctx.strokeStyle = it.c; ctx.lineWidth = 0.7; ctx.stroke();
    } else if (it.t === 1) {
      const g = ctx.createRadialGradient(it.x - it.r * 0.35, it.y - it.r * 0.35, it.r * 0.1, it.x, it.y, it.r);
      g.addColorStop(0, rgb([Math.min(255, it.c[0] + 90), Math.min(255, it.c[1] + 90), Math.min(255, it.c[2] + 90)], it.a));
      g.addColorStop(1, rgb([it.c[0] * 0.55, it.c[1] * 0.55, it.c[2] * 0.55], it.a));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, Math.max(0.5, it.r), 0, 6.2832); ctx.fill();
    } else if (it.t === 2) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(1, it.w); ctx.strokeStyle = rgb(it.c, it.a);
      ctx.beginPath(); ctx.moveTo(it.sp[0].x, it.sp[0].y);
      for (let i = 1; i < it.sp.length; i++) ctx.lineTo(it.sp[i].x, it.sp[i].y);
      ctx.stroke();
    } else if (it.t === 3) {
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(it.x, it.y, 0, it.x, it.y, Math.max(1, it.r));
      g.addColorStop(0, rgb(it.c, it.a)); g.addColorStop(1, rgb(it.c, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, Math.max(1, it.r), 0, 6.2832); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    } else if (it.t === 4) {
      ctx.font = 'bold ' + Math.max(8, it.s) + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = rgb(it.c, 1); ctx.fillText(it.str, it.x, it.y);
    } else if (it.t === 5) {
      ctx.fillStyle = rgb(it.c, it.a); ctx.beginPath(); ctx.arc(it.x, it.y, Math.max(0.6, it.r), 0, 6.2832); ctx.fill();
    }
  }
  ctx.globalAlpha = 1; L = [];
}

/* ===== input: 1 finger = app drag or orbit, 2 fingers = pinch zoom, wheel = zoom ===== */
const App = { down: null, move: null, up: null, tap: null };
const ptrs = new Map();
let captured = false, moved = 0, lastPinch = 0;
const pinch = () => { const a = [...ptrs.values()]; return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); };
function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
cv.addEventListener('pointerdown', (e) => {
  try { cv.setPointerCapture(e.pointerId); } catch (x) {}
  const p = pos(e); ptrs.set(e.pointerId, p);
  if (ptrs.size === 1) { moved = 0; captured = !!(App.down && App.down(p.x, p.y)); }
  else { captured = false; lastPinch = pinch(); }
});
cv.addEventListener('pointermove', (e) => {
  if (!ptrs.has(e.pointerId)) return;
  const p = pos(e), o = ptrs.get(e.pointerId);
  const dx = p.x - o.x, dy = p.y - o.y; ptrs.set(e.pointerId, p);
  moved += Math.abs(dx) + Math.abs(dy);
  if (ptrs.size >= 2) { const n = pinch(); if (lastPinch) Cam.dist = Math.max(7, Math.min(32, Cam.dist * lastPinch / n)); lastPinch = n; }
  else if (captured) { if (App.move) App.move(p.x, p.y); }
  else { Cam.yaw -= dx * 0.008; Cam.pitch = Math.max(0.2, Math.min(1.45, Cam.pitch + dy * 0.006)); }
});
function endPtr(e) {
  if (!ptrs.has(e.pointerId)) return;
  const p = ptrs.get(e.pointerId); const wasOne = ptrs.size === 1; ptrs.delete(e.pointerId);
  if (wasOne) { if (captured && App.up) App.up(p.x, p.y); if (moved < 8 && App.tap) App.tap(p.x, p.y); captured = false; }
}
cv.addEventListener('pointerup', endPtr); cv.addEventListener('pointercancel', endPtr);
cv.addEventListener('wheel', (e) => { e.preventDefault(); Cam.dist = Math.max(7, Math.min(32, Cam.dist * (1 + e.deltaY * 0.001))); }, { passive: false });

function post(m) {
  try {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(m));
    else if (window.parent !== window) window.parent.postMessage(JSON.stringify(m), '*');
  } catch (e) {}
}
(function () { const v = document.createElement('div'); v.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 52%,rgba(0,0,6,.55) 100%)'; document.body.appendChild(v); })();
(function () { // HD/SD button and a small info card that opens when tapped
  const q = document.createElement('button'); q.id = 'qbtn'; q.textContent = QH ? 'HD' : 'SD';
  q.style.cssText = 'position:fixed;right:8px;top:62px;z-index:3;border:1px solid rgba(130,160,230,.35);background:rgba(8,12,26,.7);color:#EAF0FF;border-radius:99px;padding:5px 10px;font:700 11px system-ui,sans-serif';
  q.onclick = () => { QH = !QH; q.textContent = QH ? 'HD' : 'SD'; try { localStorage.setItem('vl_q', QH ? 'high' : 'low'); } catch (e) { /* ignore */ } };
  document.body.appendChild(q);
  const info = document.getElementById('info');
  if (info) {
    const d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    Object.defineProperty(info, 'innerHTML', { set(v) { if (this.__last !== v) { this.__last = v; d.set.call(this, v); } }, get() { return d.get.call(this); } });
    info.addEventListener('click', () => info.classList.toggle('open'));
  }
})();
let toastTimer = 0;
function say(t, log) {
  const el = document.getElementById('toast'); if (el) { const tb = document.getElementById('tools'); el.style.bottom = ((tb ? tb.offsetHeight : 100) + 10) + 'px'; el.textContent = t; el.style.opacity = 1; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.style.opacity = 0; }, 2600); }
  if (log) post({ type: 'log', text: t });
}
