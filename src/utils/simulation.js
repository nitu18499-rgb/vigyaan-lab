// Simple virtual-science rules for the Practical Lab. No network, no randomness.
import { PRODUCT_MAP } from '../data/products';

const has = (p, tag) => p.tags.includes(tag);

export const defaultItemState = () => ({
  moisture: 0,
  heat: 0,
  cut: false,
  sprout: 0,
  rust: 0,
  wilt: 0,
  decay: 0,
  dead: false,
  burnt: false,
  damaged: false,
});

export function describeState(p, st = defaultItemState()) {
  const out = [];
  if (st.damaged) out.push('damaged');
  if (has(p, 'seed')) {
    if (st.dead) out.push('not viable (cooked or dried out)');
    else if (st.cut) out.push('cut open');
    else if (st.sprout >= 5) out.push('young plant with green leaves');
    else if (st.sprout >= 3) out.push(`sprout about ${(st.sprout * 1.5).toFixed(1)} cm`);
    else if (st.sprout >= 1) out.push('germinating (root tip visible)');
    else if (st.moisture > 0) out.push('soaked and swollen');
    else out.push('dry and dormant');
  }
  if (has(p, 'iron')) {
    if (st.rust === 0) out.push('shiny');
    else if (st.rust < 3) out.push('light rust patches');
    else out.push('heavily rusted (reddish-brown)');
  }
  if (st.cut && !has(p, 'seed')) out.push('cut');
  if (st.burnt) out.push('burnt');
  if (st.decay >= 4 && has(p, 'bio') && !has(p, 'seed')) out.push('rotting');
  if (st.moisture > 0 && !has(p, 'seed') && p.id !== 'water' && !has(p, 'iron')) out.push('wet');
  if (st.heat > 0) out.push(`heated x${st.heat}`);
  if (out.length === 0) out.push('unchanged');
  return out.join(', ');
}

/* ---------- single-item actions ---------- */

function pour(p, st) {
  const n = { ...st };
  if (p.id === 'water') return { state: n, message: 'You added more water. It is still just water, now a bigger puddle!' };
  if (has(p, 'electric')) {
    n.moisture += 1;
    n.damaged = true;
    return { state: n, message: `Warning: water can damage the ${p.name}. It would stop working (virtual damage).` };
  }
  if (has(p, 'seed')) {
    if (st.dead || st.cut) return { state: n, message: `${p.name} got wet, but a cut or cooked seed cannot sprout.` };
    n.moisture = Math.min(5, n.moisture + 3);
    return { state: n, message: `${p.name} soaked up water and swelled (imbibition). Moisture is the first step of germination.` };
  }
  if (has(p, 'iron')) {
    n.moisture = Math.min(5, n.moisture + 3);
    return { state: n, message: `${p.name} is wet. Iron + water + air slowly makes rust. Try advancing time.` };
  }
  if (has(p, 'acid') || has(p, 'base')) {
    n.moisture = Math.min(5, n.moisture + 1);
    return { state: n, message: `${p.name} got diluted with water, so it becomes weaker.` };
  }
  if (has(p, 'salt')) {
    n.moisture += 1;
    return { state: n, message: 'Salt dissolves in water. Salt water now conducts electricity better.' };
  }
  if (has(p, 'oil')) return { state: n, message: `${p.name} floats on water. Oil and water do not mix (oil is less dense).` };
  if (has(p, 'powder')) {
    n.moisture = Math.min(5, n.moisture + 1);
    return { state: n, message: `${p.name} mixes into the water and dissolves or turns cloudy.` };
  }
  if (has(p, 'liquid')) return { state: n, message: `${p.name} mixes with the water.` };
  if (has(p, 'flammable') || has(p, 'soft')) {
    n.moisture = Math.min(5, n.moisture + 2);
    return { state: n, message: `${p.name} soaks up water and gets soggy.` };
  }
  if (has(p, 'metal')) return { state: n, message: `${p.name} is wet. Most metals are fine, but iron slowly rusts.` };
  n.moisture = Math.min(5, n.moisture + 2);
  return { state: n, message: `${p.name} is now wet.` };
}

function heat(p, st) {
  const n = { ...st, heat: Math.min(5, st.heat + 1) };
  if (p.id === 'battery') {
    n.damaged = true;
    return { state: n, message: 'DANGER: never heat a battery. It can leak or burst. Marked as damaged (virtual).' };
  }
  if (has(p, 'seed')) {
    n.dead = true;
    return {
      state: n,
      message: st.moisture > 0
        ? `${p.name} boiled and softened. Heat destroys the embryo, so it will never sprout.`
        : `${p.name} roasted dry and crunchy. Heat destroys the embryo, so it will never sprout.`,
    };
  }
  if (p.id === 'water') {
    const msg = n.heat === 1 ? 'Water became warm.' : n.heat === 2 ? 'Water is hot and steaming.' : 'Water boils at 100 C and turns into vapour.';
    return { state: n, message: msg };
  }
  if (p.id === 'soda') return { state: n, message: 'Baking soda releases CO2 gas when heated: 2NaHCO3 -> Na2CO3 + H2O + CO2.' };
  if (p.id === 'salt') return { state: n, message: 'No change. Salt melts only at about 801 C.' };
  if (p.id === 'candle') return { state: n, message: 'The wax melts into a liquid and the flame burns steadily.' };
  if (p.id === 'leaf') {
    n.burnt = true;
    return { state: n, message: 'The leaf dries, curls and burns. Chlorophyll is destroyed.' };
  }
  if (p.id === 'potato') return { state: n, message: 'The potato cooks. Starch granules swell and soften.' };
  if (has(p, 'acid')) return { state: n, message: 'Warm acid reacts faster, and it gives off irritating fumes. Use a fume hood in real labs.' };
  if (has(p, 'iron')) return { state: n, message: 'The nail gets hot and expands slightly. Cools back down later.' };
  if (p.id === 'magnet') {
    n.damaged = true;
    return { state: n, message: 'Strong heating destroys a magnet\'s magnetism (Curie temperature). Marked as weakened.' };
  }
  if (p.id === 'thermo') return { state: n, message: 'The thermometer liquid rises. Do not exceed its scale!' };
  if (has(p, 'flammable')) {
    n.burnt = true;
    return { state: n, message: `${p.name} catches fire and burns (virtual). In real life keep flammable things away from flames.` };
  }
  if (has(p, 'plastic')) return { state: n, message: `${p.name} softens and starts to melt. Real plastic gives off bad fumes.` };
  if (has(p, 'liquid')) return { state: n, message: `${p.name} warms up. If boiled it would evaporate.` };
  if (has(p, 'glass')) return { state: n, message: `${p.name} gets warm. Sudden heating can crack real glass.` };
  if (has(p, 'metal')) return { state: n, message: `${p.name} gets hot quickly. Metals conduct heat well.` };
  if (has(p, 'food') || has(p, 'bio')) return { state: n, message: `${p.name} gets cooked and changes texture and smell.` };
  return { state: n, message: `${p.name} gets warm.` };
}

function cut(p, st) {
  const n = { ...st };
  if (has(p, 'seed')) {
    n.cut = true;
    return { state: n, message: `${p.name} cut open: you can see the embryo and the two cotyledons (food store). A cut seed cannot sprout.` };
  }
  if (p.id === 'potato') {
    n.cut = true;
    return { state: n, message: 'Cross-section shows white starchy flesh. Test it with Iodine!' };
  }
  if (p.id === 'lemon') {
    n.cut = true;
    return { state: n, message: 'Juice drips out. It contains citric acid and tastes sour.' };
  }
  if (p.id === 'leaf') {
    n.cut = true;
    return { state: n, message: 'The leaf shows a network of veins that carry water and food.' };
  }
  if (p.id === 'copper') {
    n.cut = true;
    return { state: n, message: 'Copper wire cut into two pieces. Copper is soft and ductile.' };
  }
  if (p.id === 'candle') {
    n.cut = true;
    return { state: n, message: 'Wax cut easily. It is soft and melts at a low temperature.' };
  }
  if (p.id === 'magnet') {
    return { state: n, message: 'Too hard to cut safely. Fun fact: if a magnet breaks, each piece gets its own north and south pole.' };
  }
  if (has(p, 'soft') || has(p, 'bio') || has(p, 'food')) {
    n.cut = true;
    return { state: n, message: `${p.name} cut into pieces. Look at the inside carefully.` };
  }
  return { state: n, message: `Cannot cut ${p.name}. Try a different item.` };
}

/* ---------- mixing two items ---------- */

function mixPair(a, b) {
  const both = (x, y) => (a.id === x && b.id === y) || (a.id === y && b.id === x);
  const tagPair = (t1, t2) => (has(a, t1) && has(b, t2)) || (has(a, t2) && has(b, t1));
  const patches = {};

  if (tagPair('acid', 'base')) return { message: 'Fizz! Bubbles of CO2 gas appear as the acid and base neutralise each other.', patches };
  if (tagPair('indicator', 'acid')) return { message: 'Litmus paper turns RED. That shows an acid.', patches };
  if (tagPair('indicator', 'base')) return { message: 'Litmus paper turns BLUE. That shows a base.', patches };
  if (tagPair('iodine', 'starch')) return { message: 'Blue-black colour appears. Starch is present!', patches };
  if (tagPair('salt', 'water')) return { message: 'Salt dissolves in water and makes a salt solution (brine).', patches };
  if (tagPair('earth', 'water')) return { message: 'Soil + water makes mud. Good for planting seeds.', patches };
  if (both('nail', 'water')) {
    patches.nail = { moisture: 3 };
    return { message: 'The nail sits in water. Rust will start to form with time.', patches };
  }
  if (both('nail', 'vinegar') || both('nail', 'hcl')) return { message: 'A few hydrogen bubbles form on the nail. The acid cleans off surface rust.', patches };
  if (both('copper', 'battery')) return { message: 'Current flows through the wire and it warms up slightly. Add a bulb to light it!', patches };
  if (both('bulb', 'battery')) return { message: 'The bulb needs a wire to complete the circuit. Try adding Copper Wire.', patches };
  if (tagPair('seed', 'water')) {
    const seed = has(a, 'seed') ? a : b;
    patches[seed.id] = { moisture: 3 };
    return { message: `${seed.name} soaked in water and started swelling.`, patches };
  }
  if (tagPair('acid', 'reactive') || (tagPair('acid', 'iron'))) return { message: 'Tiny hydrogen gas bubbles form on the metal. The metal slowly dissolves in the acid.', patches };
  if (both('cuso4', 'nail')) return { message: 'The nail gets a reddish-brown copper coating and the blue solution fades (displacement reaction).', patches };
  if (tagPair('h2o2', 'bio') || tagPair('h2o2', 'yeast')) return { message: 'Oxygen bubbles foam up! Enzymes (catalase) break hydrogen peroxide into water and oxygen.', patches };
  if (tagPair('milk', 'acid')) return { message: 'The milk curdles into lumps (curd) and watery whey.', patches };
  if (both('yeast', 'sugar') || both('yeast', 'jaggery') || both('yeast', 'glucose')) return { message: 'Yeast feeds on sugar and releases CO2 bubbles. This is fermentation.', patches };
  if (tagPair('magnet', 'iron')) return { message: 'The magnet strongly attracts iron. Iron filings line up along the magnetic field lines.', patches };
  if (tagPair('lens', 'light')) return { message: 'The light bends (refraction) and a convex lens focuses it to a bright point.', patches };
  if (tagPair('mirror', 'light')) return { message: 'The light reflects. Angle of incidence = angle of reflection.', patches };
  if (tagPair('prism', 'light')) return { message: 'The prism splits light into a rainbow of colours (dispersion).', patches };
  if (tagPair('oil', 'water')) return { message: 'Oil floats on top of water. They do not mix.', patches };
  if ((has(a, 'liquid') && has(b, 'powder')) || (has(b, 'liquid') && has(a, 'powder'))) return { message: 'The powder mixes into the liquid. It dissolves or makes it cloudy.', patches };
  if (has(a, 'liquid') && has(b, 'liquid')) return { message: 'The two liquids mix together. No bubbles or colour change.', patches };
  return { message: 'Mixed them together. No visible reaction.', patches };
}

export function applyAction(action, items, states) {
  const get = (id) => states[id] || defaultItemState();

  if (action === 'mix') {
    if (items.length !== 2) {
      return { ok: false, message: 'Mix needs exactly 2 items. Tap two items in the inventory first.' };
    }
    const r = mixPair(items[0], items[1]);
    const patches = {};
    Object.keys(r.patches).forEach((id) => {
      patches[id] = { ...get(id), ...r.patches[id] };
    });
    return { ok: true, message: r.message, patches };
  }

  const fn = { pour, heat, cut }[action];
  if (!fn) return { ok: false, message: 'Unknown action.' };
  const patches = {};
  const msgs = [];
  items.forEach((p) => {
    const r = fn(p, get(p.id));
    patches[p.id] = r.state;
    msgs.push(r.message);
  });
  return { ok: true, message: msgs.join('\n'), patches };
}

/* ---------- time travel (+24 hours) ---------- */

const SPROUT_NOTES = [
  '',
  'root tip (radicle) appears',
  'shoot (plumule) begins to rise',
  'sprout is about 4.5 cm tall',
  'first small leaves open',
  'green leaves, a young plant',
  'a healthy seedling',
];

function advanceItem(p, st) {
  const n = { ...st };
  let note = '';

  if (has(p, 'seed') && !n.dead && !n.cut) {
    if (n.moisture > 0) {
      n.sprout = Math.min(6, n.sprout + 1);
      n.wilt = 0;
      note = SPROUT_NOTES[n.sprout];
    } else if (n.sprout > 0) {
      n.wilt += 1;
      if (n.wilt >= 2) {
        n.dead = true;
        note = 'dried out and died. Seedlings need water';
      } else {
        note = 'wilting. Pour water soon';
      }
    }
  }

  if (has(p, 'iron') && n.moisture > 0) {
    n.rust = Math.min(5, n.rust + 1);
    note = n.rust < 3 ? 'reddish rust patches (iron oxide) forming' : 'rust is spreading across the nail';
  }

  if (has(p, 'bio') && !has(p, 'seed')) {
    n.decay += 1;
    if (n.cut && n.decay === 1) note = 'the cut surface turns brown (oxidation)';
    else if (p.id === 'leaf' && n.moisture === 0 && n.decay >= 2) note = 'drying and curling';
    else if (n.decay >= 4) note = 'starting to rot (microbes at work)';
  }

  if (p.id !== 'water') n.moisture = Math.max(0, n.moisture - 1);
  n.heat = 0;
  return { state: n, note };
}

export function advanceOneDay(inventory, states) {
  const next = { ...states };
  const notes = [];
  Object.keys(inventory).forEach((id) => {
    if (!(inventory[id] > 0)) return;
    const p = PRODUCT_MAP[id];
    if (!p) return;
    const r = advanceItem(p, states[id] || defaultItemState());
    next[id] = r.state;
    if (r.note) notes.push(`${p.name}: ${r.note}`);
  });
  return { states: next, notes };
}
