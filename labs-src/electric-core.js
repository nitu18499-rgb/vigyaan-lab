/* ===== Electric lab core: component data + DC circuit solver (no DOM, testable in node) ===== */
const ENV = { light: 1 }; // 0..1, set by the Light slider (used by the LDR)
const TYPES = {
  coin3: { name: 'Coin cell 3V', kind: 'bat', V: 3, r: 0.5 },
  bat45: { name: 'Battery 4.5V', kind: 'bat', V: 4.5, r: 0.6 },
  bat6: { name: 'Battery 6V', kind: 'bat', V: 6, r: 0.7 },
  bat12: { name: 'Battery 12V', kind: 'bat', V: 12, r: 1.2, box: true },
  bat16: { name: 'Battery 16V', kind: 'bat', V: 16, r: 1.5, box: true },
  bat22: { name: 'Battery 22V', kind: 'bat', V: 22, r: 2.0, box: true },
  ledW: { name: 'White LED', kind: 'led', Vf: 3.0, Rd: 12, col: [255, 255, 235] },
  ledY: { name: 'Yellow LED', kind: 'led', Vf: 2.1, Rd: 12, col: [255, 225, 60] },
  ledO: { name: 'Orange LED', kind: 'led', Vf: 2.0, Rd: 12, col: [255, 150, 40] },
  ledV: { name: 'UV / violet LED', kind: 'led', Vf: 3.3, Rd: 12, col: [175, 100, 255] },
  torch: { name: 'Torch bulb 3V', kind: 'bulb', R: 6, maxP: 2 },
  lamp12: { name: 'Lamp 12V', kind: 'bulb', R: 24, maxP: 9 },
  lemon: { name: 'Lemon cell 0.9V', kind: 'bat', V: 0.9, r: 300 },
  fuse: { name: 'Fuse 0.5A', kind: 'fuse' },
  ldr: { name: 'LDR (light sensor)', kind: 'ldr' },
  rheo: { name: 'Rheostat', kind: 'res', vals: [10, 47, 100, 220, 470, 1000, 4700, 10000, 47000], def: 3 },
  bat15: { name: 'Battery 1.5V', kind: 'bat', V: 1.5, r: 0.3 },
  bat9: { name: 'Battery 9V', kind: 'bat', V: 9, r: 1.0, box: true },
  res: { name: 'Resistor', kind: 'res', vals: [10, 47, 100, 220, 470, 1000, 2200, 4700, 10000, 100000], def: 4 },
  ledR: { name: 'Red LED', kind: 'led', Vf: 1.9, Rd: 12, col: [255, 60, 60] },
  ledG: { name: 'Green LED', kind: 'led', Vf: 2.1, Rd: 12, col: [70, 255, 110] },
  ledB: { name: 'Blue LED', kind: 'led', Vf: 3.0, Rd: 12, col: [90, 140, 255] },
  dio: { name: 'Diode 1N4007', kind: 'dio', Vf: 0.7, Rd: 5 },
  bulb: { name: 'Bulb', kind: 'bulb', R: 15, maxP: 4 },
  sw: { name: 'Switch', kind: 'sw' },
  cap: { name: 'Capacitor 470uF', kind: 'cap', C: 470e-6 },
  buz: { name: 'Buzzer', kind: 'load', R: 60 },
  motor: { name: 'DC Motor', kind: 'load', R: 12 },
  amm: { name: 'Ammeter', kind: 'amm' },
  volt: { name: 'Voltmeter', kind: 'volt' },
};

function resistanceOf(c) {
  const t = TYPES[c.type];
  if (t.kind === 'res') return t.vals[c.val];
  if (t.kind === 'bulb' || t.kind === 'load') return t.R;
  if (t.kind === 'ldr') return 500 + 60000 * Math.pow(1 - ENV.light, 2);
  return 1;
}

function solveLinear(A, B) {
  const n = B.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    if (Math.abs(A[p][i]) < 1e-18) continue;
    if (p !== i) { const t = A[i]; A[i] = A[p]; A[p] = t; const b = B[i]; B[i] = B[p]; B[p] = b; }
    for (let r = i + 1; r < n; r++) {
      const f = A[r][i] / A[i][i];
      if (f === 0) continue;
      for (let c = i; c < n; c++) A[r][c] -= f * A[i][c];
      B[r] -= f * B[i];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = B[i];
    for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c];
    x[i] = Math.abs(A[i][i]) < 1e-18 ? 0 : s / A[i][i];
  }
  return x;
}

/* comps: [{id,type,val,closed,burned,on,vc}], wires: [{a:'id:0', b:'id:1'}] */
function solve(comps, wires, dt, commit) {
  dt = dt || 0.02;
  const out = { volt: {}, comp: {}, iout: {} };
  if (!comps.length) return out;
  const parent = {};
  const find = (k) => { if (parent[k] === undefined) parent[k] = k; while (parent[k] !== k) { parent[k] = parent[parent[k]]; k = parent[k]; } return k; };
  comps.forEach((c) => { find(c.id + ':0'); find(c.id + ':1'); });
  wires.forEach((w) => { parent[find(w.a)] = find(w.b); });
  const bat = comps.find((c) => TYPES[c.type].kind === 'bat') || comps[0];
  const idx = {}; idx[find(bat.id + ':0')] = 0; let n = 1;
  comps.forEach((c) => [0, 1].forEach((t) => { const r = find(c.id + ':' + t); if (idx[r] === undefined) idx[r] = n++; }));
  const ni = (c, t) => idx[find(c.id + ':' + t)];
  const M = n - 1;
  const on = {}; comps.forEach((c) => { on[c.id] = !!c.on; });
  let V = new Array(n).fill(0);

  for (let iter = 0; iter < 30; iter++) {
    const A = []; for (let i = 0; i < M; i++) A.push(new Array(M).fill(0));
    const B = new Array(M).fill(0);
    const G = (a, b, g) => { if (a > 0) A[a - 1][a - 1] += g; if (b > 0) A[b - 1][b - 1] += g; if (a > 0 && b > 0) { A[a - 1][b - 1] -= g; A[b - 1][a - 1] -= g; } };
    const I = (a, b, i) => { if (a > 0) B[a - 1] += i; if (b > 0) B[b - 1] -= i; };
    for (let i = 1; i < n; i++) G(i, 0, 1e-9);
    comps.forEach((c) => {
      const t = TYPES[c.type], a = ni(c, 0), b = ni(c, 1);
      if (c.burned) { G(a, b, 1e-9); return; }
      switch (t.kind) {
        case 'bat': { const g = 1 / t.r; G(b, a, g); I(b, a, t.V * g); break; }
        case 'res': case 'bulb': case 'load': case 'ldr': G(a, b, 1 / resistanceOf(c)); break;
        case 'fuse': G(a, b, 5); break;
        case 'sw': G(a, b, c.closed ? 100 : 1e-9); break;
        case 'amm': G(a, b, 100); break;
        case 'volt': G(a, b, 1e-7); break;
        case 'cap': { const g = t.C / dt; G(a, b, g); I(a, b, g * (c.vc || 0)); break; }
        case 'led': case 'dio': {
          if (on[c.id]) { const g = 1 / t.Rd; G(a, b, g); I(a, b, g * t.Vf); } else G(a, b, 1e-9);
          break;
        }
      }
    });
    const x = solveLinear(A, B);
    V = [0].concat(x);
    let changed = false;
    comps.forEach((c) => {
      const t = TYPES[c.type];
      if (t.kind !== 'led' && t.kind !== 'dio') return;
      const vd = V[ni(c, 0)] - V[ni(c, 1)];
      if (!on[c.id] && vd > t.Vf + 1e-6) { on[c.id] = true; changed = true; }
      else if (on[c.id] && vd < t.Vf - 1e-6) { on[c.id] = false; changed = true; }
    });
    if (!changed) break;
  }

  comps.forEach((c) => {
    const t = TYPES[c.type], a = ni(c, 0), b = ni(c, 1);
    const v = V[a] - V[b]; let i = 0;
    if (!c.burned) {
      switch (t.kind) {
        case 'bat': i = (t.V - (V[b] - V[a])) / t.r; break;
        case 'res': case 'bulb': case 'load': case 'ldr': i = v / resistanceOf(c); break;
        case 'fuse': i = v * 5; break;
        case 'sw': i = c.closed ? v * 100 : 0; break;
        case 'amm': i = v * 100; break;
        case 'volt': i = v * 1e-7; break;
        case 'cap': i = (t.C / dt) * (v - (c.vc || 0)); break;
        case 'led': case 'dio': i = on[c.id] ? (v - t.Vf) / t.Rd : 0; break;
      }
    }
    out.comp[c.id] = { i, v: t.kind === 'bat' ? -v : v, on: on[c.id] };
    out.iout[c.id + ':0'] = -i; out.iout[c.id + ':1'] = i;
    out.volt[c.id + ':0'] = V[a]; out.volt[c.id + ':1'] = V[b];
    if (commit) { c.on = on[c.id]; if (t.kind === 'cap') c.vc = v; }
  });
  return out;
}
if (typeof module !== 'undefined') module.exports = { TYPES, solve, resistanceOf, ENV };
