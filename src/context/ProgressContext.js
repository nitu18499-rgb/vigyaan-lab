// XP, levels, streak, badges, quizzes, class assignments, settings. Saved on the phone (AsyncStorage).
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EXPERIMENTS, EXP_BY_ID } from '../data/experiments';
import * as PG from '../utils/progress';
import { makeResult, parseAssignment } from '../utils/codes';
import { makeT } from '../i18n';
import { cancelReminders, ensureNotificationPermission, notificationsAvailable, scheduleReminders } from '../services/notify';
import { colors, glow, radius } from '../theme';

const KEY = 'vigyaan_progress_v1';
const Ctx = createContext(null);
const VALID = EXPERIMENTS.reduce((a, e) => { a[e.id] = 1; return a; }, {});

function merge(saved) {
  const e = PG.emptyProgress();
  if (!saved || typeof saved !== 'object') return e;
  return { ...e, ...saved, profile: { ...e.profile, ...(saved.profile || {}) }, reminder: { ...e.reminder, ...(saved.reminder || {}) }, explain: { ...e.explain, ...(saved.explain || {}) },
    done: saved.done || {}, dailyDone: saved.dailyDone || {}, predictions: saved.predictions || {}, viva: saved.viva || {}, reports: saved.reports || {}, badges: saved.badges || [], assignments: saved.assignments || [] };
}

function FlashToast({ flash }) {
  const insets = useSafeAreaInsets();
  if (!flash) return null;
  return (
    <View pointerEvents="none" style={[styles.flashWrap, { top: insets.top + 8 }]}>
      <View style={styles.flash}><Text style={styles.flashText}>{flash.text}</Text></View>
    </View>
  );
}

export function ProgressProvider({ children }) {
  const [p, setP] = useState(PG.emptyProgress());
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState(PG.dayKey());
  const [flash, setFlash] = useState(null);
  const [tourTick, setTourTick] = useState(0);
  const replayTour = useCallback(() => setTourTick((x) => x + 1), []);
  const ref = useRef(p);
  const t = useMemo(() => makeT(p.lang), [p.lang]);

  const commit = useCallback((next) => {
    ref.current = next;
    setP(next);
    AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
  }, []);
  const say = useCallback((text) => setFlash({ id: Date.now(), text }), []);
  useEffect(() => {
    if (!flash) return undefined;
    const id = setTimeout(() => setFlash(null), 3000);
    return () => clearTimeout(id);
  }, [flash]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) { const m = merge(JSON.parse(raw)); ref.current = m; setP(m); }
      } catch (e) { /* start fresh */ } finally { setReady(true); }
    })();
  }, []);
  useEffect(() => { // new day while the app stays open
    const id = setInterval(() => { const k = PG.dayKey(); setToday((old) => (old === k ? old : k)); }, 60000);
    return () => clearInterval(id);
  }, []);

  const dailyExp = useMemo(() => EXPERIMENTS[PG.dailyIndex(today, EXPERIMENTS.length)], [today]);

  // after any XP change: level-up message + new badges
  const finish = useCallback((prev, next, gained) => {
    const nb = PG.newBadges(next, EXPERIMENTS);
    let out = next;
    if (nb.length) out = { ...next, badges: [...next.badges, ...nb] };
    commit(out);
    const lines = [];
    if (gained > 0) lines.push(t('fl_xp', { n: gained }));
    const lv = PG.levelInfo(out.xp).level;
    if (lv > PG.levelInfo(prev.xp).level) lines.push(t('fl_level', { n: lv }));
    nb.forEach((id) => { const b = PG.BADGES.find((x) => x.id === id); if (b) lines.push(t('badge_new', { n: b.name })); });
    if (lines.length) say(lines.join('  '));
    return nb;
  }, [commit, say, t]);

  const completeExperiment = useCallback((id) => {
    const prev = ref.current;
    const k = PG.dayKey();
    const r = PG.completeExperiment(prev, id, { today: k, now: Date.now(), dailyId: EXPERIMENTS[PG.dailyIndex(k, EXPERIMENTS.length)].id });
    finish(prev, r.p, r.xp);
    return r;
  }, [finish]);
  const predict = useCallback((id, ok) => { const prev = ref.current; const r = PG.recordPrediction(prev, id, ok, Date.now()); finish(prev, r.p, r.xp); return r.xp; }, [finish]);
  const viva = useCallback((key, knew) => { const prev = ref.current; const r = PG.recordViva(prev, key, knew, Date.now()); finish(prev, r.p, r.xp); return r.xp; }, [finish]);
  const reportMade = useCallback((id) => { const prev = ref.current; const r = PG.recordReport(prev, id, Date.now()); finish(prev, r.p, r.xp); return r.xp; }, [finish]);

  const explainLeft = useCallback(() => PG.explainLeft(ref.current, PG.dayKey()), []);
  const consumeExplain = useCallback(() => {
    if (PG.explainLeft(ref.current, PG.dayKey()) <= 0) return false;
    commit(PG.consumeExplain(ref.current, PG.dayKey()));
    return true;
  }, [commit]);
  const addExplainBonus = useCallback(() => { commit(PG.addExplainBonus(ref.current, PG.dayKey(), 3)); say(t('ex_got')); }, [commit, say, t]);
  const startBoost = useCallback(() => { commit({ ...ref.current, boostUntil: Date.now() + PG.BOOST_MS }); }, [commit]);
  const restoreStreak = useCallback(() => { commit(PG.restoreStreak(ref.current, PG.dayKey())); say(t('pg_restored')); }, [commit, say, t]);

  const setProfile = useCallback((part) => commit({ ...ref.current, profile: { ...ref.current.profile, ...part } }), [commit]);
  const setLang = useCallback((lang) => commit({ ...ref.current, lang }), [commit]);
  const setReminder = useCallback(async (part) => {
    const next = { ...ref.current.reminder, ...part };
    if (part.on === true) {
      if (!notificationsAvailable()) { say(t('set_notif_na')); return false; }
      const ok = await ensureNotificationPermission();
      if (!ok) { say(t('set_notif_denied')); return false; }
    }
    commit({ ...ref.current, reminder: next });
    return true;
  }, [commit, say, t]);

  const joinAssignment = useCallback((code) => {
    const a = parseAssignment(code, VALID); // throws on a bad code
    const c = String(code).trim().replace(/\s+/g, '');
    const list = ref.current.assignments.filter((x) => x.code !== c);
    commit({ ...ref.current, assignments: [{ code: c, ...a, joinedAt: Date.now() }, ...list] });
    return a;
  }, [commit]);
  const leaveAssignment = useCallback((code) => commit({ ...ref.current, assignments: ref.current.assignments.filter((x) => x.code !== code) }), [commit]);
  const resultCodeFor = useCallback((a) => {
    const cur = ref.current;
    return makeResult({ name: cur.profile.name, cls: cur.profile.cls, title: a.title, doneIds: a.ids.filter((id) => cur.done[id]), xp: cur.xp, streak: cur.streak, level: PG.levelInfo(cur.xp).level });
  }, []);

  // daily reminders: schedule the next 7 days with the right experiment name
  useEffect(() => {
    if (!ready) return;
    if (!p.reminder.on) { cancelReminders(); return; }
    const items = PG.upcomingDaily(today, EXPERIMENTS, 7).map((d) => {
      const [y, m, dd] = d.day.split('-').map(Number);
      return { date: new Date(y, m - 1, dd, p.reminder.hour, 0, 0), title: t('notif_title'), body: t('notif_body', { name: d.exp.name }) };
    });
    scheduleReminders(items);
  }, [ready, p.reminder.on, p.reminder.hour, p.lang, today, t]);

  const value = {
    ready, p, t, lang: p.lang, today, dailyExp, level: PG.levelInfo(p.xp), streak: PG.streakStatus(p, today), boostLeftMs: Math.max(0, p.boostUntil - Date.now()),
    completeExperiment, predict, viva, reportMade, explainLeft, consumeExplain, addExplainBonus, startBoost, restoreStreak,
    tourTick, replayTour, setProfile, setLang, setReminder, joinAssignment, leaveAssignment, resultCodeFor, say, EXP_BY_ID, VALID,
  };
  return (
    <Ctx.Provider value={value}>
      {children}
      <FlashToast flash={flash} />
    </Ctx.Provider>
  );
}

export function useProgress() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useProgress must be used inside <ProgressProvider>');
  return c;
}

const styles = StyleSheet.create({
  flashWrap: { position: 'absolute', left: 16, right: 16, alignItems: 'center', zIndex: 50 },
  flash: { backgroundColor: colors.primaryDark, borderRadius: radius.pill, paddingHorizontal: 16, paddingVertical: 9, borderWidth: 1, borderColor: colors.primary, ...glow(colors.primary) },
  flashText: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});
