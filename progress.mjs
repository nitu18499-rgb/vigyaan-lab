// Pure logic for XP, levels, streaks, badges and the daily experiment (no React, so it is easy to test).
export const XP = { EXPERIMENT: 20, DAILY: 15, PREDICT_OK: 10, VIVA_KNEW: 3, REPORT: 10, STREAK_STEP: 5, STREAK_CAP: 35 };
export const FREE_EXPLAINS_PER_DAY = 5;
export const BOOST_MS = 60 * 60 * 1000;

const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dayNum = (key) => { const [y, m, d] = key.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 86400000); };
export const gapDays = (a, b) => dayNum(b) - dayNum(a);
export const addDays = (key, n) => { const t = new Date((dayNum(key) + n) * 86400000); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`; };
export const dailyIndex = (key, count) => ((dayNum(key) % count) + count) % count;

export const LEVEL_NAMES = ['Curious Kid', 'Young Explorer', 'Lab Assistant', 'Junior Scientist', 'Experimenter', 'Lab Master', 'Science Star', 'Professor', 'Nobel Dreamer'];
export function levelInfo(xp) {
  let level = 1, need = 100, rem = Math.max(0, xp);
  while (rem >= need && level < 99) { rem -= need; level += 1; need = Math.round(need * 1.35); }
  return { level, into: rem, need, name: LEVEL_NAMES[Math.min(level - 1, LEVEL_NAMES.length - 1)] };
}

export const emptyProgress = () => ({
  xp: 0, streak: 0, best: 0, lastDay: null, restoredFor: null,
  done: {}, dailyDone: {}, predictions: {}, viva: {}, reports: {}, badges: [],
  boostUntil: 0, explain: { day: null, used: 0, bonus: 0 },
  profile: { name: '', cls: '', roll: '', school: '' },
  lang: 'en', reminder: { on: false, hour: 18 }, assignments: [],
});

export function streakStatus(p, today) {
  if (!p.lastDay) return { alive: false, practicedToday: false, gap: null, canRestore: false, shown: 0 };
  const gap = gapDays(p.lastDay, today);
  if (gap <= 0) return { alive: true, practicedToday: true, gap: 0, canRestore: false, shown: p.streak };
  if (gap === 1) return { alive: true, practicedToday: false, gap: 1, canRestore: false, shown: p.streak };
  return { alive: false, practicedToday: false, gap, canRestore: gap === 2 && p.streak > 0 && p.restoredFor !== p.lastDay, shown: 0 };
}

// Missed exactly one day? A rewarded ad can save the streak (once per break).
export function restoreStreak(p, today) {
  const st = streakStatus(p, today);
  if (!st.canRestore) return p;
  return { ...p, restoredFor: p.lastDay, lastDay: addDays(today, -1) };
}

export function registerPractice(p, today) {
  const st = streakStatus(p, today);
  if (st.practicedToday) return { p, newDay: false, streakBonus: 0 };
  const streak = st.alive ? p.streak + 1 : 1;
  return { p: { ...p, streak, best: Math.max(p.best, streak), lastDay: today }, newDay: true, streakBonus: Math.min(XP.STREAK_CAP, XP.STREAK_STEP * streak) };
}

const mult = (p, now) => (p.boostUntil > now ? 2 : 1);

// Called once a student has really done something in an experiment (3+ actions).
export function completeExperiment(p, id, ctx) {
  let q = { ...p }, xp = 0; const notes = [];
  const reg = registerPractice(q, ctx.today); q = reg.p;
  if (reg.newDay) { xp += reg.streakBonus; notes.push('streak'); }
  if (!q.done[id]) { q.done = { ...q.done, [id]: ctx.today }; xp += XP.EXPERIMENT; notes.push('first'); }
  if (ctx.dailyId === id && !q.dailyDone[ctx.today]) { q.dailyDone = { ...q.dailyDone, [ctx.today]: true }; xp += XP.DAILY; notes.push('daily'); }
  const m = mult(q, ctx.now); xp *= m; q.xp += xp;
  return { p: q, xp, notes, mult: m };
}
export function recordPrediction(p, id, ok, now) {
  if (p.predictions[id] !== undefined) return { p, xp: 0 };
  const xp = ok ? XP.PREDICT_OK * mult(p, now) : 0;
  return { p: { ...p, predictions: { ...p.predictions, [id]: !!ok }, xp: p.xp + xp }, xp };
}
export function recordViva(p, key, knew, now) {
  if (p.viva[key] !== undefined) return { p, xp: 0 };
  const xp = knew ? XP.VIVA_KNEW * mult(p, now) : 0;
  return { p: { ...p, viva: { ...p.viva, [key]: !!knew }, xp: p.xp + xp }, xp };
}
export function recordReport(p, id, now) {
  const first = !p.reports[id], xp = first ? XP.REPORT * mult(p, now) : 0;
  return { p: { ...p, reports: { ...p.reports, [id]: true }, xp: p.xp + xp }, xp };
}

export function explainLeft(p, today) {
  const e = p.explain;
  if (e.day !== today) return FREE_EXPLAINS_PER_DAY;
  return Math.max(0, FREE_EXPLAINS_PER_DAY + e.bonus - e.used);
}
export function consumeExplain(p, today) {
  const e = p.explain.day === today ? p.explain : { day: today, used: 0, bonus: 0 };
  return { ...p, explain: { ...e, used: e.used + 1 } };
}
export function addExplainBonus(p, today, n = 3) {
  const e = p.explain.day === today ? p.explain : { day: today, used: 0, bonus: 0 };
  return { ...p, explain: { ...e, bonus: e.bonus + n } };
}

export function metrics(p, experiments) {
  const done = Object.keys(p.done);
  const by = (lab) => ({ done: experiments.filter((e) => e.lab === lab && p.done[e.id]).length, total: experiments.filter((e) => e.lab === lab).length });
  return {
    count: experiments.length, total: done.length, elec: by('elec'), chem: by('chem'), phy: by('phy'),
    predictOk: Object.values(p.predictions).filter(Boolean).length,
    vivaKnew: Object.values(p.viva).filter(Boolean).length,
    reports: Object.keys(p.reports).length, level: levelInfo(p.xp).level,
  };
}
export const BADGES = [
  { id: 'first', icon: 'star-four-points', name: 'First Spark', desc: 'Finish your first experiment', test: (p, m) => m.total >= 1 },
  { id: 'five', icon: 'numeric-5-circle', name: 'Getting Warm', desc: 'Finish 5 experiments', test: (p, m) => m.total >= 5 },
  { id: 'ten', icon: 'numeric-10-circle', name: 'Lab Regular', desc: 'Finish 10 experiments', test: (p, m) => m.total >= 10 },
  { id: 'twentyfive', icon: 'medal', name: 'Silver Scientist', desc: 'Finish 25 experiments', test: (p, m) => m.total >= 25 },
  { id: 'all', icon: 'trophy', name: 'Completionist', desc: 'Finish every experiment', test: (p, m) => m.total >= m.count },
  { id: 'elec', icon: 'flash', name: 'Circuit Master', desc: 'Finish every Electric Lab experiment', test: (p, m) => m.elec.done >= m.elec.total },
  { id: 'chem', icon: 'flask', name: 'Chem Wizard', desc: 'Finish every Chemistry Lab experiment', test: (p, m) => m.chem.done >= m.chem.total },
  { id: 'phy', icon: 'atom', name: 'Physics Pro', desc: 'Finish every Physics Lab experiment', test: (p, m) => m.phy.done >= m.phy.total },
  { id: 'streak3', icon: 'fire', name: 'On Fire', desc: '3 days in a row', test: (p) => p.best >= 3 },
  { id: 'streak7', icon: 'fire-circle', name: 'Weekly Warrior', desc: '7 days in a row', test: (p) => p.best >= 7 },
  { id: 'streak30', icon: 'calendar-star', name: 'Unstoppable', desc: '30 days in a row', test: (p) => p.best >= 30 },
  { id: 'predict10', icon: 'crystal-ball', name: 'Fortune Teller', desc: 'Predict 10 results correctly', test: (p, m) => m.predictOk >= 10 },
  { id: 'viva30', icon: 'school', name: 'Viva Star', desc: 'Know 30 viva answers', test: (p, m) => m.vivaKnew >= 30 },
  { id: 'report1', icon: 'file-document-edit', name: 'Report Maker', desc: 'Create a lab report', test: (p, m) => m.reports >= 1 },
  { id: 'level5', icon: 'rocket-launch', name: 'Level 5', desc: 'Reach level 5', test: (p, m) => m.level >= 5 },
];
export function newBadges(p, experiments) {
  const m = metrics(p, experiments);
  return BADGES.filter((b) => !p.badges.includes(b.id) && b.test(p, m)).map((b) => b.id);
}
export function upcomingDaily(today, experiments, n = 7) {
  return Array.from({ length: n }, (_, i) => { const day = addDays(today, i); return { day, exp: experiments[dailyIndex(day, experiments.length)] }; });
}
