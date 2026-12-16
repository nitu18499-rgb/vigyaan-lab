/* ===== Chemistry lab core: species + reaction engine (no DOM, testable in node) ===== */
const SPECIES = {
  water:   { name: 'Water', f: 'H₂O', kind: 'liq', col: [165, 210, 255], a: 0.35 },
  hcl:     { name: 'Hydrochloric acid', f: 'HCl', kind: 'liq', acid: 1, col: [200, 230, 255], a: 0.3 },
  vinegar: { name: 'Vinegar', f: 'CH₃COOH', kind: 'liq', acid: 0.15, col: [235, 200, 140], a: 0.4 },
  naoh:    { name: 'Sodium hydroxide', f: 'NaOH', kind: 'liq', base: 1, col: [205, 225, 255], a: 0.3 },
  ammonia: { name: 'Ammonia solution', f: 'NH₃', kind: 'liq', base: 0.35, col: [210, 230, 255], a: 0.3 },
  limewater: { name: 'Lime water', f: 'Ca(OH)₂', kind: 'liq', base: 0.3, col: [215, 235, 245], a: 0.3 },
  cuso4:   { name: 'Copper sulphate', f: 'CuSO₄', kind: 'liq', col: [45, 125, 230], a: 0.8 },
  kmno4:   { name: 'Potassium permanganate', f: 'KMnO₄', kind: 'liq', col: [140, 20, 175], a: 0.9 },
  h2o2:    { name: 'Hydrogen peroxide', f: 'H₂O₂', kind: 'liq', col: [200, 225, 240], a: 0.3 },
  iodine:  { name: 'Iodine solution', f: 'I₂', kind: 'liq', col: [190, 110, 20], a: 0.75 },
  starch:  { name: 'Starch solution', f: '(C₆H₁₀O₅)n', kind: 'liq', col: [240, 240, 232], a: 0.5 },
  litmus:  { name: 'Litmus', f: 'indicator', kind: 'liq', ind: 'litmus', col: [160, 100, 200], a: 0.7 },
  phenol:  { name: 'Phenolphthalein', f: 'indicator', kind: 'liq', ind: 'phenol', col: [220, 230, 240], a: 0.3 },
  uind:    { name: 'Universal indicator', f: 'indicator', kind: 'liq', ind: 'uind', col: [70, 200, 90], a: 0.8 },
  turmeric: { name: 'Turmeric solution', f: 'indicator', kind: 'liq', ind: 'turmeric', col: [240, 190, 30], a: 0.8 },
  cabbage: { name: 'Red cabbage juice', f: 'indicator', kind: 'liq', ind: 'cabbage', col: [150, 45, 150], a: 0.8 },
  ethanol: { name: 'Ethanol', f: 'C₂H₅OH', kind: 'liq', col: [225, 235, 245], a: 0.28 },
  h2so4:   { name: 'Sulphuric acid (dilute)', f: 'H₂SO₄', kind: 'liq', acid: 1.5, col: [205, 228, 250], a: 0.3 },
  brine:   { name: 'Salt solution', f: 'NaCl(aq)', kind: 'liq', col: [200, 225, 250], a: 0.3 },
  agno3:   { name: 'Silver nitrate', f: 'AgNO₃', kind: 'liq', col: [210, 230, 250], a: 0.28 },
  bacl2:   { name: 'Barium chloride', f: 'BaCl₂', kind: 'liq', col: [210, 230, 250], a: 0.28 },
  pbno3:   { name: 'Lead nitrate', f: 'Pb(NO₃)₂', kind: 'liq', col: [215, 230, 245], a: 0.28 },
  ki:      { name: 'Potassium iodide', f: 'KI', kind: 'liq', col: [215, 230, 245], a: 0.28 },
  fecl3:   { name: 'Iron(III) chloride', f: 'FeCl₃', kind: 'liq', col: [205, 155, 45], a: 0.7 },
  kscn:    { name: 'Potassium thiocyanate', f: 'KSCN', kind: 'liq', col: [215, 230, 245], a: 0.28 },
  na2co3:  { name: 'Sodium carbonate soln', f: 'Na₂CO₃', kind: 'liq', col: [210, 230, 248], a: 0.28 },
  cacl2:   { name: 'Calcium chloride', f: 'CaCl₂', kind: 'liq', col: [210, 230, 248], a: 0.28 },
  na2s2o3: { name: 'Sodium thiosulphate', f: 'Na₂S₂O₃', kind: 'liq', col: [210, 230, 248], a: 0.28 },
  benedict: { name: "Benedict's solution", f: 'Cu²⁺ reagent', kind: 'liq', col: [60, 140, 230], a: 0.8 },
  biuret:  { name: 'Biuret reagent', f: 'Cu²⁺/OH⁻', kind: 'liq', col: [110, 170, 235], a: 0.5 },
  eggwhite: { name: 'Egg white (protein)', f: 'protein', kind: 'liq', col: [245, 245, 232], a: 0.55 },
  honey:   { name: 'Honey', f: 'honey', kind: 'liq', col: [225, 150, 30], a: 0.92 },
  oil:     { name: 'Cooking oil', f: 'oil', kind: 'liq', col: [240, 215, 90], a: 0.65 },
  glucose: { name: 'Glucose', f: 'C₆H₁₂O₆', kind: 'sol', col: [250, 250, 245] },
  alum:    { name: 'Alum (phitkari)', f: 'KAl(SO₄)₂', kind: 'sol', col: [240, 245, 250] },
  kmno4c:  { name: 'KMnO₄ crystal', f: 'KMnO₄', kind: 'sol', col: [120, 10, 150] },
  egg:     { name: 'Egg', f: 'egg', kind: 'sol', col: [245, 240, 225] },
  nai:     { name: 'Sodium iodide', f: 'NaI', kind: 'liq', col: [215, 230, 245], a: 0.28 },
  nabr:    { name: 'Sodium bromide', f: 'NaBr', kind: 'liq', col: [215, 230, 245], a: 0.28 },
  feso4:   { name: 'Iron(II) sulphate', f: 'FeSO₄', kind: 'liq', col: [150, 205, 150], a: 0.55 },
  cucl2:   { name: 'Copper chloride', f: 'CuCl₂', kind: 'liq', col: [60, 175, 150], a: 0.7 },
  nh4cl:   { name: 'Ammonium chloride', f: 'NH₄Cl', kind: 'sol', col: [245, 245, 248] },
  mgso4:   { name: 'Epsom salt', f: 'MgSO₄', kind: 'sol', col: [245, 245, 250] },
  mno2:    { name: 'Manganese dioxide', f: 'MnO₂', kind: 'sol', col: [45, 40, 40] },
  citric:  { name: 'Citric acid', f: 'C₆H₈O₇', kind: 'sol', acid: 0.4, col: [250, 250, 240] },
  soda:    { name: 'Baking soda', f: 'NaHCO₃', kind: 'sol', base: 0.3, carb: 1, col: [240, 240, 245] },
  chalk:   { name: 'Chalk', f: 'CaCO₃', kind: 'sol', carb: 1, col: [235, 235, 225] },
  zinc:    { name: 'Zinc granules', f: 'Zn', kind: 'sol', metal: 1, col: [165, 175, 190] },
  mg:      { name: 'Magnesium ribbon', f: 'Mg', kind: 'sol', metal: 2, col: [215, 215, 220] },
  iron:    { name: 'Iron nail', f: 'Fe', kind: 'sol', metal: 0.2, col: [130, 138, 150] },
  yeast:   { name: 'Yeast', f: 'catalase', kind: 'sol', col: [215, 185, 125] },
  salt:    { name: 'Salt', f: 'NaCl', kind: 'sol', col: [245, 245, 250] },
  sugar:   { name: 'Sugar', f: 'C₁₂H₂₂O₁₁', kind: 'sol', col: [250, 248, 240] },
};
const CAPS = { beaker: 250, tube: 30, flask: 150 };
const NAMES = { beaker: 'Beaker', tube: 'Test tube', flask: 'Flask' };

function makeContainer(id, type, x, z) {
  return { id, type, x, z, cap: CAPS[type], c: {}, temp: 20, heating: false, rx: { co2: 0, disp: 0, cuoh: 0, nh3: 0, mno4: 0, cat: 0, milk: 0 },
    seen: {}, fx: { bub: 0, steam: false }, foam: 0, vs: 0, lift: 0, stirT: 0, bubbles: [], rx2: {}, diff: 0, cryst: 0, shell: 0, rust: 0, hot: false, elec: false, gas: { h2: 0, o2: 0 }, eggY: 0.55, ebub: [] };
}
/* table-driven reactions: precipitates, colour changes, tests */
const RX = [
  { id: 'agcl', need: ['agno3', 'brine'], ppt: [246, 246, 246], msg: 'White precipitate of silver chloride: AgNO₃ + NaCl → AgCl↓ + NaNO₃ (chloride test)' },
  { id: 'baso4', need: ['bacl2', 'h2so4'], ppt: [250, 250, 250], msg: 'White BaSO₄ precipitate: BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl (sulphate test)' },
  { id: 'pbi2', need: ['pbno3', 'ki'], ppt: [250, 205, 30], msg: '“Golden rain”: yellow PbI₂ precipitate: Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃' },
  { id: 'feoh', need: ['fecl3', 'naoh'], ppt: [160, 70, 25], msg: 'Reddish-brown Fe(OH)₃ precipitate: FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl' },
  { id: 'caco3', need: ['na2co3', 'cacl2'], ppt: [246, 246, 240], msg: 'White CaCO₃ precipitate: Na₂CO₃ + CaCl₂ → CaCO₃↓ + 2NaCl' },
  { id: 'fescn', need: ['fecl3', 'kscn'], color: [170, 15, 25], a: 0.92, msg: 'Blood-red colour: Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (test for iron(III))' },
  { id: 'thio', need: ['na2s2o3', 'hcl'], color: [235, 225, 150], a: 0.95, rate: 0.08, msg: 'The solution slowly turns cloudy yellow as sulphur forms: Na₂S₂O₃ + 2HCl → S↓ + SO₂ + H₂O + 2NaCl' },
  { id: 'kih2o2', need: ['ki', 'h2o2'], color: [150, 80, 20], a: 0.8, bub: 1, msg: 'Brown iodine forms: 2KI + H₂O₂ → I₂ + 2KOH. Add starch for a blue-black colour.' },
  { id: 'benedict', need: ['benedict', 'glucose'], heat: 70, ppt: [205, 75, 25], color: [200, 120, 50], a: 0.85, rate: 0.15, msg: 'Brick-red precipitate on heating: a reducing sugar is present (Benedict’s test).' },
  { id: 'biuret', need: ['biuret', 'eggwhite'], color: [135, 55, 190], a: 0.9, msg: 'Violet colour: protein is present (Biuret test).' },
  { id: 'agi', need: ['agno3', 'nai'], ppt: [245, 235, 150], msg: 'Pale-yellow silver iodide precipitate: AgNO₃ + NaI → AgI↓ + NaNO₃ (iodide test)' },
  { id: 'agbr', need: ['agno3', 'nabr'], ppt: [245, 240, 205], msg: 'Cream silver bromide precipitate: AgNO₃ + NaBr → AgBr↓ + NaNO₃ (bromide test)' },
  { id: 'pbnai', need: ['pbno3', 'nai'], ppt: [250, 205, 30], msg: 'Golden-yellow PbI₂ again: Pb(NO₃)₂ + 2NaI → PbI₂↓ + 2NaNO₃' },
  { id: 'naih2o2', need: ['nai', 'h2o2'], color: [150, 80, 20], a: 0.8, bub: 1, msg: 'Brown iodine forms: 2NaI + H₂O₂ → I₂ + 2NaOH. Add starch for a blue-black colour.' },
  { id: 'mgoh', need: ['mgso4', 'naoh'], ppt: [245, 245, 250], msg: 'White Mg(OH)₂ precipitate: MgSO₄ + 2NaOH → Mg(OH)₂↓ + Na₂SO₄' },
  { id: 'feso4mn', need: ['feso4', 'kmno4'], color: [215, 215, 190], a: 0.35, msg: 'The purple permanganate is decolourised by Fe²⁺ (it gets reduced).' },
];
const amt = (c, k) => c.c[k] || 0;
const iodineOn = (c) => amt(c, 'iodine') > 0.05 || (c.rx2.kih2o2 || 0) > 0.5 || (c.rx2.naih2o2 || 0) > 0.5;
function volume(c) { let v = 0; for (const k in c.c) v += SPECIES[k].kind === 'liq' ? c.c[k] : c.c[k] * 0.4; return v; }
function add(c, k, a) {
  const room = c.cap - volume(c), sp = SPECIES[k];
  const use = sp.kind === 'liq' ? Math.min(a, room) : Math.min(a, room / 0.4);
  if (use <= 0.001) return 0;
  c.c[k] = (c.c[k] || 0) + use; return use;
}
function acidEq(c) { let s = 0; for (const k in c.c) if (SPECIES[k].acid) s += c.c[k] * SPECIES[k].acid; return s; }
function baseEq(c, liquidOnly) { let s = 0; for (const k in c.c) { const sp = SPECIES[k]; if (sp.base && (!liquidOnly || sp.kind === 'liq')) s += c.c[k] * sp.base * (sp.kind === 'sol' ? 4 : 1); } return s; }
function eat(c, ids, x) { // remove x units spread over species ids
  for (const k of ids) { if (x <= 0) break; const t = Math.min(c.c[k] || 0, x); if (t > 0) { c.c[k] -= t; x -= t; if (c.c[k] < 0.001) delete c.c[k]; } }
}
function eatAcid(c, x) { for (const k in c.c) { const sp = SPECIES[k]; if (!sp.acid || x <= 0) continue; const t = Math.min(c.c[k], x / sp.acid); c.c[k] -= t; x -= t * sp.acid; if (c.c[k] < 0.001) delete c.c[k]; } }
function eatBase(c, x) { for (const k of ['naoh', 'ammonia', 'limewater']) { if (x <= 0 || !c.c[k]) continue; const t = Math.min(c.c[k], x / SPECIES[k].base); c.c[k] -= t; x -= t * SPECIES[k].base; if (c.c[k] < 0.001) delete c.c[k]; } }
function pHOf(c) {
  const v = Math.max(1, volume(c)), s = (acidEq(c) - baseEq(c, false)) / v;
  return Math.max(0.5, Math.min(13.5, 7 - 6 * Math.tanh(s * 2.5)));
}

/* advance one container by dt seconds; returns list of observation messages */
function step(c, dt) {
  const ev = [], fx = { bub: 0, steam: false };
  const note = (id, m) => { if (!c.seen[id]) { c.seen[id] = 1; ev.push(m); } };
  const rx = c.rx;
  const carb = amt(c, 'soda') + amt(c, 'chalk');
  if (acidEq(c) > 0.05 && carb > 0.02) {
    const r = Math.min(carb, dt * 0.4); eat(c, ['chalk', 'soda'], r); eatAcid(c, r * 6);
    fx.bub = Math.max(fx.bub, 2.4); rx.co2 += dt;
    note('carb', 'Fizz! CO₂ gas bubbles: acid + carbonate → salt + water + CO₂↑');
  }
  ['zinc', 'mg', 'iron'].forEach((m) => {
    if (acidEq(c) > 0.05 && amt(c, m) > 0.02) {
      const sp = SPECIES[m], r = Math.min(amt(c, m), dt * 0.12 * sp.metal);
      c.c[m] -= r; eatAcid(c, r * 8); fx.bub = Math.max(fx.bub, m === 'iron' ? 0.5 : 1.6);
      if (m === 'mg') c.temp = Math.min(70, c.temp + dt * 3);
      note('metal' + m, m === 'iron' ? 'Tiny H₂ bubbles on the iron: Fe + 2HCl → FeCl₂ + H₂↑ (slow).' : 'Hydrogen gas bubbles: ' + sp.f + ' + 2HCl → ' + sp.f + 'Cl₂ + H₂↑' + (m === 'mg' ? ' (very vigorous, warms up)' : ''));
    }
  });
  if (acidEq(c) > 0.05 && baseEq(c, true) > 0.05) {
    const r = dt * Math.min(acidEq(c), baseEq(c, true)) * 0.5 + 0.0001;
    eatAcid(c, r); eatBase(c, r); c.temp = Math.min(48, c.temp + dt * 4);
    note('neut', 'Neutralisation: acid + base → salt + water. The mixture warms up (exothermic).');
  }
  if (amt(c, 'cuso4') > 0.1 && (amt(c, 'iron') > 0 || amt(c, 'zinc') > 0)) {
    rx.disp = Math.min(1, rx.disp + dt * 0.07 * (amt(c, 'zinc') > 0 ? 2 : 1));
    note('disp', amt(c, 'zinc') > 0 ? 'Zn + CuSO₄ → ZnSO₄ + Cu: reddish copper deposits and the blue fades.' : 'Fe + CuSO₄ → FeSO₄ + Cu: the nail gets a reddish copper coat and the blue fades.');
  }
  if (amt(c, 'cuso4') > 0.1 && amt(c, 'naoh') > 0.1) {
    rx.cuoh = Math.min(1, rx.cuoh + dt * 0.5);
    note('cuoh', 'Pale blue solid forms: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄');
  }
  if (amt(c, 'cuso4') > 0.1 && amt(c, 'ammonia') > 0.1) {
    rx.nh3 = Math.min(1, rx.nh3 + dt * 0.4);
    note('nh3', 'Deep blue colour: copper ions + ammonia → [Cu(NH₃)₄]²⁺ complex.');
  }
  if (amt(c, 'kmno4') > 0.05 && amt(c, 'h2o2') > 0.05) {
    rx.mno4 = Math.min(1, rx.mno4 + dt * 0.12); fx.bub = Math.max(fx.bub, 1.4);
    c.c.h2o2 = Math.max(0, c.c.h2o2 - dt * 0.1);
    note('mno4', 'Purple KMnO₄ fades while O₂ bubbles: H₂O₂ reduces permanganate.');
  }
  if (amt(c, 'h2o2') > 0.1 && (amt(c, 'yeast') > 0.02 || amt(c, 'mno2') > 0.02)) {
    rx.cat = Math.min(1, rx.cat + dt * 0.2); fx.bub = Math.max(fx.bub, 3);
    c.foam = rx.cat * Math.min(1, amt(c, 'h2o2') / 8); c.temp = Math.min(55, c.temp + dt * 0.8);
    c.c.h2o2 = Math.max(0, c.c.h2o2 - dt * 0.4);
    note('cat', 'Foam! A catalyst (yeast enzyme or MnO₂) breaks 2H₂O₂ → 2H₂O + O₂↑. The catalyst is not used up.');
  } else c.foam = Math.max(0, c.foam - dt * 0.2);
  if (iodineOn(c) && amt(c, 'starch') > 0.05) note('is', 'Blue-black colour: the iodine–starch test is POSITIVE (starch present).');
  if (amt(c, 'limewater') > 0.2 && rx.co2 > 0.3) {
    rx.milk = Math.min(1, rx.milk + dt * 0.3);
    note('milk', 'Lime water turns milky: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O (the test for CO₂).');
  }
  if (amt(c, 'nh4cl') > 0.3 && amt(c, 'water') > 5 && !c.heating) { c.temp = Math.max(3, c.temp - dt * 0.6); note('cold', 'It gets cold! Dissolving ammonium chloride absorbs heat (endothermic), like an instant cold pack.'); }
  if (amt(c, 'water') > 0 && (amt(c, 'salt') > 0 || amt(c, 'sugar') > 0)) note('diss', 'The solid dissolves in water and makes a solution.');
  RX.forEach((r) => {
    const ok = r.need.every((k) => amt(c, k) > (SPECIES[k].kind === 'sol' ? 0.02 : 0.1)) && (!r.heat || c.temp >= r.heat);
    if (ok) { c.rx2[r.id] = Math.min(1, (c.rx2[r.id] || 0) + dt * (r.rate || 0.4)); if (r.bub) fx.bub = Math.max(fx.bub, r.bub); note(r.id, r.msg); }
  });
  if (c.elec) {
    const ions = amt(c, 'salt') > 0.5 || amt(c, 'hcl') > 1 || amt(c, 'h2so4') > 1 || amt(c, 'naoh') > 1 || amt(c, 'brine') > 3;
    if (amt(c, 'water') > 5 && ions) {
      c.gas.h2 += dt * 0.8; c.gas.o2 += dt * 0.4; fx.bub = Math.max(fx.bub, 1.2);
      note('elec', 'Electrolysis: water → hydrogen at the − electrode (2 parts) + oxygen at the + electrode (1 part). 2H₂O → 2H₂ + O₂');
    } else note('elec0', 'Pure water barely conducts electricity. Add some salt (or an acid) first.');
  }
  if (amt(c, 'kmno4c') > 0.02 && amt(c, 'water') > 5) {
    c.diff = Math.min(1, c.diff + dt * (c.stirT > 0 ? 0.04 : 0.012));
    note('diff', 'Purple colour slowly spreads through the water: this is diffusion.');
  }
  if (amt(c, 'alum') > 0.5 && amt(c, 'water') > 10) {
    if (c.temp >= 70) { c.hot = true; note('alumhot', 'Alum dissolves well in hot water.'); }
    else if (c.hot && c.temp < 35) { c.cryst = Math.min(1, c.cryst + dt * 0.015); note('cryst', 'Crystals grow as the hot solution cools (less alum can stay dissolved).'); }
  }
  if (amt(c, 'egg') > 0 && acidEq(c) > 0.05) {
    c.shell = Math.min(1, c.shell + dt * 0.02); fx.bub = Math.max(fx.bub, 0.7);
    note('shell', 'Bubbles cover the egg: acid + eggshell (CaCO₃) → CO₂. The shell slowly dissolves.');
  }
  if (amt(c, 'egg') > 0 && amt(c, 'salt') >= 4 && volume(c) >= 25) note('float', 'The egg floats! Salt water is denser than the egg.');
  if (c.heating) {
    c.temp = Math.min(110, c.temp + dt * 5);
    if (amt(c, 'ethanol') > 0.5) note('eth', 'Ethanol is flammable! Never heat it over an open flame in a real lab.');
  } else c.temp = 20 + (c.temp - 20) * Math.exp(-dt * 0.04);
  if (c.temp >= 99 && amt(c, 'water') > 0) {
    c.c.water = Math.max(0, c.c.water - dt * 0.5); fx.bub = Math.max(fx.bub, 1.6);
    note('boil', 'Water boils at 100 °C and turns into steam.');
  }
  fx.steam = c.temp > 65 && volume(c) > 0.5;
  if (c.stirT > 0) c.stirT = Math.max(0, c.stirT - dt);
  c.fx = fx; return ev;
}

const lerp = (a, b, t) => a + (b - a) * t;
const lerpC = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
function stops(list, x) {
  if (x <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) if (x <= list[i][0]) return lerpC(list[i - 1][1], list[i][1], (x - list[i - 1][0]) / (list[i][0] - list[i - 1][0]));
  return list[list.length - 1][1];
}
function indColor(kind, pH) {
  switch (kind) {
    case 'litmus': return stops([[6.2, [230, 50, 50]], [7, [150, 70, 190]], [7.8, [60, 80, 235]]], pH);
    case 'phenol': return pH < 8.2 ? [225, 232, 240] : stops([[8.2, [255, 170, 220]], [10, [255, 40, 150]]], pH);
    case 'uind': return stops([[1, [230, 30, 40]], [3, [245, 110, 40]], [5, [250, 215, 50]], [7, [70, 200, 90]], [9, [50, 110, 230]], [12, [120, 50, 190]]], pH);
    case 'turmeric': return stops([[8, [245, 195, 30]], [9.2, [215, 70, 20]]], pH);
    case 'cabbage': return stops([[2, [225, 40, 90]], [4, [170, 50, 150]], [7, [110, 70, 200]], [9, [50, 150, 190]], [11, [60, 175, 110]], [13, [225, 215, 60]]], pH);
  }
  return [200, 200, 200];
}
/* what the liquid looks like right now */
function dayStep(c) { // +1 day: rusting
  const ev = [];
  if (amt(c, 'iron') > 0 && amt(c, 'water') > 1 && acidEq(c) < 0.05) {
    const oily = amt(c, 'oil') > 2, rate = oily ? 0.03 : amt(c, 'salt') > 0.5 || amt(c, 'brine') > 1 ? 0.45 : 0.25;
    c.rust = Math.min(1, c.rust + rate);
    ev.push(oily ? 'Oil keeps air away, so the nail barely rusts.' : rate > 0.4 ? 'Salty water: the nail rusts FAST (salt speeds up rusting).' : 'Rust (iron oxide) is forming: iron + oxygen + water.');
  }
  c.days = (c.days || 0) + 1; return ev;
}
function view(c) {
  const rx = c.rx, pH = pHOf(c); let r = 0, g = 0, b = 0, a = 0, w = 0, ind = 0, indCol = null, indAmt = 0, hAmt = 0, oAmt = 0;
  for (const k in c.c) {
    const sp = SPECIES[k]; if (sp.kind !== 'liq') continue;
    if (k === 'honey') { hAmt = c.c[k]; continue; } if (k === 'oil') { oAmt = c.c[k]; continue; }
    let col = sp.col, al = sp.a;
    if (k === 'cuso4') {
      col = lerpC(col, [190, 225, 200], rx.disp); al = lerp(al, 0.3, rx.disp);
      col = lerpC(col, [130, 185, 245], rx.cuoh * 0.7); al = lerp(al, 0.45, rx.cuoh * 0.6);
      col = lerpC(col, [20, 35, 190], rx.nh3); al = lerp(al, 0.92, rx.nh3);
    }
    if (k === 'kmno4') { col = lerpC(col, [225, 230, 235], rx.mno4); al = lerp(al, 0.2, rx.mno4); }
    if (sp.ind) { indAmt += c.c[k]; indCol = indColor(sp.ind, pH); }
    const wt = c.c[k]; r += col[0] * wt; g += col[1] * wt; b += col[2] * wt; a += al * wt; w += wt;
  }
  let col = w > 0 ? [r / w, g / w, b / w] : [200, 220, 240], al = w > 0 ? a / w : 0;
  if (indCol && w > 0) { const t = Math.min(0.92, Math.max(0.55, indAmt / w * 9)); col = lerpC(col, indCol, t); al = Math.max(al, 0.55); }
  if (iodineOn(c) && amt(c, 'starch') > 0.05) { col = [25, 12, 60]; al = 0.92; }
  if (rx.milk > 0) { col = lerpC(col, [238, 242, 246], rx.milk * 0.9); al = lerp(al, 0.9, rx.milk); }
  const ppts = [];
  RX.forEach((q) => { const p = c.rx2[q.id] || 0; if (p <= 0.01) return; if (q.color && !((q.id === 'kih2o2' || q.id === 'naih2o2') && amt(c, 'starch') > 0.05)) { col = lerpC(col, q.color, p); al = lerp(al, q.a || 0.8, p); } if (q.ppt) ppts.push({ col: q.ppt, h: p }); });
  if (c.diff > 0 && amt(c, 'kmno4c') > 0) { col = lerpC(col, [150, 25, 175], c.diff * 0.9); al = Math.max(al, 0.15 + 0.7 * c.diff); }
  if (rx.cuoh > 0.02) ppts.push({ col: [90, 150, 235], h: rx.cuoh }); if (rx.milk > 0.3) ppts.push({ col: [240, 240, 245], h: rx.milk * 0.4 });
  let liq = 0; for (const k in c.c) if (SPECIES[k].kind === 'liq') liq += c.c[k];
  const aqV = liq - hAmt - oAmt, layers = [];
  if (hAmt > 0) layers.push({ col: [225, 150, 30], a: 0.92, v: hAmt });
  if (aqV > 0.05 || (!hAmt && !oAmt)) layers.push({ col, a: Math.min(0.95, al), v: Math.max(0, aqV) });
  if (oAmt > 0) layers.push({ col: [240, 215, 90], a: 0.65, v: oAmt });
  const acidic = acidEq(c) > 0.01 || baseEq(c, false) > 0.01;
  return { col, a: Math.min(0.95, al), pH, showPH: acidic, liq, vol: volume(c), precip: ppts.length ? ppts : null, layers, eggFloat: amt(c, 'egg') > 0 && amt(c, 'salt') >= 4 && volume(c) >= 25 };
}
function describe(c) {
  const parts = []; for (const k in c.c) parts.push(SPECIES[k].f.length < 9 ? SPECIES[k].f + ' ' + c.c[k].toFixed(c.c[k] < 10 ? 1 : 0) + (SPECIES[k].kind === 'liq' ? ' mL' : ' g') : SPECIES[k].name + ' ' + c.c[k].toFixed(1) + (SPECIES[k].kind === 'liq' ? ' mL' : ' g'));
  return parts.join(' + ') || 'empty';
}
if (typeof module !== 'undefined') module.exports = { SPECIES, step, makeContainer, pHOf, add, view, volume, describe, CAPS, NAMES, dayStep, RX };
