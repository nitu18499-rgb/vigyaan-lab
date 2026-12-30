import React, { useCallback, useEffect, useState } from 'react';
import { BackHandler, Linking, ScrollView, Share, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import Pressable from '../components/Tap';
import ScreenHeader from '../components/ScreenHeader';
import Appear from '../components/Appear';
import AppIcon from '../components/AppIcon';
import { useProgress } from '../context/ProgressContext';
import { useAds } from '../ads/AdProvider';
import { CLASS_PACKS, EXPERIMENTS, LABS, packExperiments } from '../data/experiments';
import { KITS } from '../data/kits';
import { HOME_LABS } from '../data/homeLabs';
import { BADGES } from '../utils/progress';
import { makeAssignment, parseResult } from '../utils/codes';
import { CONFIG } from '../config';
import { colors, glow, radius, shadow } from '../theme';

const MENU = [
  ['map', 'map-marker-path', 'pg_menu_map', '#35D6C4'], ['packs', 'school', 'pg_menu_packs', '#8B7CFF'], ['class', 'account-group', 'pg_menu_class', '#FFC247'],
  ['badges', 'medal', 'pg_menu_badges', '#FF8A5C'], ['settings', 'cog-outline', 'pg_menu_settings', '#4DB6FF'], ['kits', 'cart-outline', 'pg_menu_kits', '#7BCB5B'],
];

function ExpRow({ e, done, onPress, extra }) {
  const lab = LABS[e.lab];
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.expRow, pressed && { opacity: 0.8 }]}>
      <AppIcon name={done ? 'star' : 'star-outline'} size={20} color={done ? colors.amber : colors.muted} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.expName} numberOfLines={2}>{e.name}</Text>
        <Text style={styles.expSub}>{lab.name}{extra ? ` · ${extra}` : ''}</Text>
      </View>
      <AppIcon name={lab.icon} size={18} color={lab.color} />
    </Pressable>
  );
}
const Section = ({ title, children }) => (<View style={{ marginBottom: 14 }}>{title ? <Text style={styles.h2}>{title}</Text> : null}{children}</View>);

function ClassPage({ P, openExp }) {
    const { t, p } = P;
    const doneIds = p.done;
    const [code, setCode] = useState('');
    const [err, setErr] = useState('');
    const [teacher, setTeacher] = useState(false);
    const [tt, setTt] = useState({ title: '', name: p.profile.name, note: '' });
    const [picked, setPicked] = useState({});
    const [made, setMade] = useState('');
    const [resCode, setResCode] = useState('');
    const [results, setResults] = useState([]);
    const join = () => {
      try { const a = P.joinAssignment(code); setCode(''); setErr(''); P.say(t('class_joined', { t: a.title })); } catch (e) { setErr(t('class_bad', { e: String((e && e.message) || e) })); }
    };
    const ids = Object.keys(picked).filter((k) => picked[k]);
    const make = () => { if (!ids.length) { setErr(t('t_need')); return; } setErr(''); setMade(makeAssignment({ title: tt.title || 'Assignment', teacher: tt.name, note: tt.note, ids })); };
    const addResult = () => { try { setResults((r) => [parseResult(resCode, P.VALID), ...r]); setResCode(''); setErr(''); } catch (e) { setErr(t('class_bad', { e: String((e && e.message) || e) })); } };
    const shareText = (m) => Share.share({ message: m }).catch(() => {});
    return (
      <>
        <Section title={t('class_join')}>
          <TextInput style={styles.input} value={code} onChangeText={setCode} placeholder={t('class_paste')} placeholderTextColor={colors.muted} autoCapitalize="none" autoCorrect={false} />
          <Pressable style={styles.startBtn} onPress={join}><Text style={styles.startText}>{t('class_join_btn')}</Text></Pressable>
          {err ? <Text style={styles.err}>{err}</Text> : null}
        </Section>
        <Section title={t('class_my')}>
          {p.assignments.length === 0 ? <Text style={styles.hint}>{t('class_none')}</Text> : p.assignments.map((a) => {
            const list = a.ids.map((id) => EXPERIMENTS.find((e) => e.id === id)).filter(Boolean);
            const dn = list.filter((e) => doneIds[e.id]).length;
            return (
              <View key={a.code} style={styles.assign}>
                <Text style={styles.expName}>{a.title}</Text>
                <Text style={styles.expSub}>{a.teacher ? `${a.teacher} · ` : ''}{t('pg_done_count', { a: dn, b: list.length })}</Text>
                {a.note ? <Text style={styles.dailyGoal}>{a.note}</Text> : null}
                {list.map((e) => <ExpRow key={e.id} e={e} done={!!doneIds[e.id]} onPress={() => openExp(e)} />)}
                <View style={styles.row}>
                  <Pressable style={styles.pill} onPress={() => shareText(`${t('class_share_result')}: ${a.title}\n${P.resultCodeFor(a)}`)}><Text style={styles.pillText}>{t('class_share_result')}</Text></Pressable>
                  <Pressable style={styles.pill} onPress={() => P.leaveAssignment(a.code)}><Text style={styles.pillText}>{t('class_leave')}</Text></Pressable>
                </View>
              </View>
            );
          })}
        </Section>
        <Pressable style={styles.toggleRow} onPress={() => setTeacher((v) => !v)}>
          <AppIcon name="account-tie" size={22} color={colors.amber} /><Text style={[styles.h2, { flex: 1, marginBottom: 0, marginLeft: 8 }]}>{t('class_teacher')}</Text><AppIcon name={teacher ? 'chevron-up' : 'chevron-down'} size={22} color={colors.muted} />
        </Pressable>
        {teacher ? (
          <View style={{ marginTop: 8 }}>
            <TextInput style={styles.input} value={tt.title} onChangeText={(v) => setTt((o) => ({ ...o, title: v }))} placeholder={t('t_title')} placeholderTextColor={colors.muted} />
            <TextInput style={[styles.input, { marginTop: 8 }]} value={tt.name} onChangeText={(v) => setTt((o) => ({ ...o, name: v }))} placeholder={t('t_name')} placeholderTextColor={colors.muted} />
            <TextInput style={[styles.input, { marginTop: 8 }]} value={tt.note} onChangeText={(v) => setTt((o) => ({ ...o, note: v }))} placeholder={t('t_note')} placeholderTextColor={colors.muted} />
            <Text style={[styles.h2, { marginTop: 12 }]}>{t('t_pick', { n: ids.length })}</Text>
            {EXPERIMENTS.map((e) => (
              <Pressable key={e.id} style={styles.expRow} onPress={() => setPicked((o) => ({ ...o, [e.id]: !o[e.id] }))}>
                <AppIcon name={picked[e.id] ? 'checkbox-marked' : 'checkbox-blank-outline'} size={22} color={picked[e.id] ? colors.primary : colors.muted} />
                <View style={{ flex: 1, marginLeft: 10 }}><Text style={styles.expName}>{e.name}</Text><Text style={styles.expSub}>{LABS[e.lab].name}</Text></View>
              </Pressable>
            ))}
            <Pressable style={styles.startBtn} onPress={make}><Text style={styles.startText}>{t('t_make')}</Text></Pressable>
            {made ? (
              <View style={styles.assign}>
                <Text style={styles.expSub}>{t('t_code')}</Text>
                <Text selectable style={styles.codeText}>{made}</Text>
                <Pressable style={styles.pill} onPress={() => shareText(made)}><Text style={styles.pillText}>{t('t_share')}</Text></Pressable>
              </View>
            ) : null}
            <Text style={[styles.h2, { marginTop: 16 }]}>{t('t_check')}</Text>
            <TextInput style={styles.input} value={resCode} onChangeText={setResCode} placeholder={t('t_paste')} placeholderTextColor={colors.muted} autoCapitalize="none" autoCorrect={false} />
            <Pressable style={styles.startBtn} onPress={addResult}><Text style={styles.startText}>{t('t_add')}</Text></Pressable>
            {results.length === 0 ? <Text style={styles.hint}>{t('t_empty')}</Text> : results.map((r, i) => (
              <View key={i} style={styles.assign}>
                <Text style={styles.expName}>{r.name || '?'} {r.cls ? `(${r.cls})` : ''}</Text>
                <Text style={styles.expSub}>{r.title} · {r.doneIds.length} done · Level {r.level} · {r.xp} XP · {r.streak} day streak</Text>
              </View>
            ))}
          </View>
        ) : null}
      </>
    );
  }

export default function ProgressScreen({ navigation }) {
  const P = useProgress();
  const { t, p, level, streak, dailyExp, today, boostLeftMs } = P;
  const { showRewarded } = useAds();
  const [page, setPage] = useState('home');
  const doneIds = p.done;
  const doneCount = Object.keys(doneIds).length;
  const goHome = useCallback(() => setPage('home'), []);

  useEffect(() => {
    if (page === 'home') return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { if (navigation && navigation.isFocused && navigation.isFocused()) { setPage('home'); return true; } return false; });
    return () => sub.remove();
  }, [page, navigation]);

  const openExp = (e) => navigation.navigate('Lab', { open: { lab: e.lab, index: e.index } });
  const withAd = (onGranted) => showRewarded((granted) => { if (granted) onGranted(); else P.say(t('ex_noad')); });
  const titleOf = { home: t('pg_title') };
  MENU.forEach((m) => { titleOf[m[0]] = t(m[2]); });

  /* ---------------- pages ---------------- */
  const Home = () => {
    const dailyDone = !!p.dailyDone[today];
    const pct = Math.min(1, level.into / level.need);
    return (
      <>
        <View style={styles.levelCard}>
          <View style={styles.levelTop}>
            <View style={styles.levelBadge}><Text style={styles.levelNum}>{level.level}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.levelName}>{level.name}</Text>
              <Text style={styles.levelSub}>{t('pg_level', { n: level.level })} · {p.xp} XP</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <View style={styles.fireRow}><AppIcon name="fire" size={20} color={streak.shown > 0 ? '#FF8A5C' : colors.muted} /><Text style={styles.fireNum}>{streak.shown}</Text></View>
              <Text style={styles.levelSub}>{t('pg_best', { n: p.best })}</Text>
            </View>
          </View>
          <View style={styles.barBack}><View style={[styles.barFill, { width: `${Math.round(pct * 100)}%` }]} /></View>
          <Text style={styles.levelSub}>{t('pg_to_next', { n: level.need - level.into })}</Text>
          <Text style={[styles.levelSub, { marginTop: 4 }]}>{streak.shown > 0 ? t('pg_streak', { n: streak.shown }) : t('pg_no_streak')}</Text>
        </View>

        {streak.canRestore ? (
          <View style={[styles.alert, { borderColor: colors.danger }]}>
            <Text style={styles.alertTitle}>{t('pg_restore_title')}</Text>
            <Pressable style={styles.adBtn} onPress={() => withAd(P.restoreStreak)}><Text style={styles.adBtnText}>{t('pg_restore_btn')}</Text></Pressable>
          </View>
        ) : null}

        {boostLeftMs > 0 ? (
          <View style={[styles.alert, { borderColor: colors.primary }]}><Text style={styles.alertTitle}>{t('pg_boost_on', { m: Math.ceil(boostLeftMs / 60000) })}</Text></View>
        ) : (
          <Pressable style={styles.boost} onPress={() => withAd(P.startBoost)}>
            <AppIcon name="lightning-bolt" size={18} color={colors.amber} /><Text style={styles.boostText}>{t('pg_boost_btn')}</Text>
          </Pressable>
        )}

        <View style={styles.daily}>
          <Text style={styles.dailyTag}>{t('pg_daily')}</Text>
          <Text style={styles.dailyName}>{dailyExp.name}</Text>
          <Text style={styles.expSub}>{LABS[dailyExp.lab].name}</Text>
          <Text style={styles.dailyGoal} numberOfLines={3}>{dailyExp.goal}</Text>
          {dailyDone ? <Text style={styles.doneTxt}>{t('pg_daily_done')}</Text> : <Text style={styles.expSub}>{t('pg_do3')}</Text>}
          <Pressable style={styles.startBtn} onPress={() => openExp(dailyExp)}><Text style={styles.startText}>{t('pg_start')}</Text></Pressable>
        </View>

        <View style={styles.grid}>
          {MENU.map((m) => (
            <Pressable key={m[0]} style={({ pressed }) => [styles.tile, pressed && { opacity: 0.8 }]} onPress={() => setPage(m[0])}>
              <View style={[styles.tileIcon, { backgroundColor: m[3] + '26' }]}><AppIcon name={m[1]} size={26} color={m[3]} /></View>
              <Text style={styles.tileText}>{t(m[2])}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.expSub}>{t('pg_done_count', { a: doneCount, b: EXPERIMENTS.length })} · {p.badges.length}/{BADGES.length} {t('pg_menu_badges')}</Text>
      </>
    );
  };

  const MapPage = () => (
    <>
      <Text style={styles.hint}>{t('map_hint')}</Text>
      {Object.values(LABS).map((lab) => {
        const list = EXPERIMENTS.filter((e) => e.lab === lab.key);
        return (
          <Section key={lab.key} title={`${lab.name} (${list.filter((e) => doneIds[e.id]).length}/${list.length})`}>
            {list.map((e) => <ExpRow key={e.id} e={e} done={!!doneIds[e.id]} onPress={() => openExp(e)} />)}
          </Section>
        );
      })}
    </>
  );
  const PacksPage = () => (
    <>
      <Text style={styles.hint}>{t('packs_hint')}</Text>
      {CLASS_PACKS.map((pack) => {
        const list = packExperiments(pack);
        return (
          <Section key={pack.id} title={`${pack.title} (${list.filter((e) => doneIds[e.id]).length}/${list.length})`}>
            {list.map((e) => <ExpRow key={e.id} e={e} done={!!doneIds[e.id]} onPress={() => openExp(e)} extra={`Class ${e.classes.join(', ')}`} />)}
          </Section>
        );
      })}
    </>
  );
  const BadgesPage = () => (
    <>
      <Text style={styles.hint}>{t('badges_hint')}</Text>
      <View style={styles.badgeGrid}>
        {BADGES.map((b) => {
          const got = p.badges.includes(b.id);
          return (
            <View key={b.id} style={[styles.badge, !got && { opacity: 0.4 }]}>
              <View style={[styles.badgeIcon, got && { backgroundColor: colors.amber + '33', borderColor: colors.amber }]}><AppIcon name={b.icon} size={26} color={got ? colors.amber : colors.muted} /></View>
              <Text style={styles.badgeName}>{b.name}</Text>
              <Text style={styles.badgeDesc}>{b.desc}</Text>
            </View>
          );
        })}
      </View>
    </>
  );

  const SettingsPage = () => (
    <>
      <Section title={t('set_lang')}>
        <View style={styles.row}>
          {[['en', 'English'], ['hi', 'हिंदी']].map(([k, label]) => (
            <Pressable key={k} style={[styles.pill, p.lang === k && styles.pillOn]} onPress={() => P.setLang(k)}><Text style={[styles.pillText, p.lang === k && { color: colors.bg }]}>{label}</Text></Pressable>
          ))}
        </View>
        <Text style={styles.hint}>{t('set_lang_note')}</Text>
      </Section>
      <Section title={t('set_reminder')}>
        <View style={styles.toggleRow}>
          <Text style={[styles.expName, { flex: 1 }]}>{t('set_reminder')}</Text>
          <Switch value={p.reminder.on} onValueChange={(v) => P.setReminder({ on: v })} trackColor={{ true: colors.primaryDark, false: colors.surface2 }} thumbColor={p.reminder.on ? colors.primary : colors.muted} />
        </View>
        <View style={[styles.row, { marginTop: 8, alignItems: 'center' }]}>
          <Pressable style={styles.pill} onPress={() => P.setReminder({ hour: (p.reminder.hour + 23) % 24 })}><Text style={styles.pillText}>-</Text></Pressable>
          <Text style={styles.expName}>{t('set_hour', { h: p.reminder.hour })}</Text>
          <Pressable style={styles.pill} onPress={() => P.setReminder({ hour: (p.reminder.hour + 1) % 24 })}><Text style={styles.pillText}>+</Text></Pressable>
        </View>
      </Section>
      <Section title={t('tour_replay')}>
        <Pressable style={styles.pill} onPress={P.replayTour}><Text style={styles.pillText}>{t('tour_replay')}</Text></Pressable>
      </Section>
      <Section title={t('set_profile')}>
        {[['name', 'f_name'], ['cls', 'f_class'], ['roll', 'f_roll'], ['school', 'f_school']].map(([k, label]) => (
          <TextInput key={k} style={[styles.input, { marginBottom: 8 }]} value={p.profile[k]} onChangeText={(v) => P.setProfile({ [k]: v })} placeholder={t(label)} placeholderTextColor={colors.muted} />
        ))}
      </Section>
    </>
  );

  const KitsPage = () => {
    const shop = KITS.filter((k) => k.url);
    return (
      <>
        <Text style={styles.hint}>{t('home_safe')}</Text>
        <Section title={t('home_title')}>
          {HOME_LABS.map((h) => (
            <View key={h.id} style={styles.assign}>
              <View style={styles.row}><AppIcon name="beaker-outline" size={22} color={colors.primary} /><Text style={[styles.expName, { marginLeft: 10, flex: 1 }]}>{h.title}</Text><Text style={styles.expSub}>{h.time}</Text></View>
              <Text style={styles.dailyGoal}><Text style={{ fontWeight: '800' }}>{t('home_mat')}: </Text>{h.mat.join(', ')}</Text>
              {h.steps.map((s, i) => <Text key={i} style={styles.homeStep}>{i + 1}. {s}</Text>)}
              <Text style={styles.doneTxt}>{t('home_look')}: {h.look}</Text>
            </View>
          ))}
        </Section>
        {shop.length ? (
          <Section title={t('kits_hint')}>
            {shop.map((k) => (
              <View key={k.id} style={styles.assign}>
                <View style={styles.row}><AppIcon name={k.icon} size={24} color={colors.primary} /><Text style={[styles.expName, { marginLeft: 10, flex: 1 }]}>{k.title}</Text></View>
                <Text style={styles.dailyGoal}>{k.desc}</Text>
                <Pressable style={styles.pill} onPress={() => Linking.openURL(k.url).catch(() => {})}><Text style={styles.pillText}>{t('kits_buy')}</Text></Pressable>
              </View>
            ))}
            <Text style={styles.small}>{CONFIG.affiliateNote}</Text>
          </Section>
        ) : null}
        <Section title={t('kits_schools')}>
          <Text style={styles.dailyGoal}>{t('kits_schools_txt')}</Text>
          {CONFIG.schoolEmail ? <Pressable style={styles.startBtn} onPress={() => Linking.openURL(`mailto:${CONFIG.schoolEmail}`).catch(() => {})}><Text style={styles.startText}>{t('kits_contact')}</Text></Pressable> : null}
        </Section>
        <Pressable style={styles.startBtn} onPress={() => Share.share({ message: CONFIG.playLink ? `${t('share_app')} ${CONFIG.playLink}` : t('share_app') }).catch(() => {})}><Text style={styles.startText}>{t('kits_share')}</Text></Pressable>
      </>
    );
  };

  // plain render functions (no hooks) are called, not mounted, so inputs keep focus while the context updates
  const render = { home: Home, map: MapPage, packs: PacksPage, badges: BadgesPage, settings: SettingsPage, kits: KitsPage }[page];
  const content = page === 'class' ? <ClassPage P={P} openExp={openExp} /> : (render || Home)();
  return (
    <View style={styles.flex}>
      <ScreenHeader icon="trophy-outline" title={titleOf[page]} subtitle={page === 'home' ? `${level.name} · ${p.xp} XP` : t('pg_title')}
        right={page !== 'home' ? <Pressable onPress={goHome} style={styles.backBtn}><AppIcon name="arrow-left" size={18} color={colors.primary} /></Pressable> : null} />
      <ScrollView contentContainerStyle={styles.pad} keyboardShouldPersistTaps="handled">
        <Appear key={page}>{content}</Appear>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  pad: { padding: 14, paddingBottom: 40 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center' },
  h2: { color: colors.text, fontSize: 16, fontWeight: '800', marginBottom: 8 },
  hint: { color: colors.muted, fontSize: 13, marginBottom: 10, lineHeight: 19 },
  homeStep: { color: colors.text, fontSize: 13.5, lineHeight: 20, marginBottom: 2 },
  small: { color: colors.muted, fontSize: 11.5, marginVertical: 8 },
  err: { color: colors.danger, marginTop: 8 },
  levelCard: { backgroundColor: colors.surface2, borderRadius: radius.lg, padding: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12, ...shadow },
  levelTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  levelBadge: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', ...glow(colors.primary) },
  levelNum: { color: colors.bg, fontSize: 24, fontWeight: '900' },
  levelName: { color: colors.text, fontSize: 18, fontWeight: '800' },
  levelSub: { color: colors.muted, fontSize: 12.5 },
  fireRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  fireNum: { color: colors.text, fontSize: 22, fontWeight: '900' },
  barBack: { height: 10, borderRadius: 5, backgroundColor: colors.bg, overflow: 'hidden', marginBottom: 6 },
  barFill: { height: 10, borderRadius: 5, backgroundColor: colors.primary },
  alert: { borderWidth: 1.5, borderRadius: radius.md, padding: 12, marginBottom: 10, backgroundColor: colors.surface },
  alertTitle: { color: colors.text, fontWeight: '800' },
  adBtn: { marginTop: 8, backgroundColor: colors.amber, borderRadius: radius.pill, paddingVertical: 10, alignItems: 'center' },
  adBtnText: { color: colors.bg, fontWeight: '900' },
  boost: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12, marginBottom: 12 },
  boostText: { color: colors.text, fontWeight: '700', flex: 1 },
  daily: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: 14, borderWidth: 1.5, borderColor: colors.amber, marginBottom: 14, ...shadow },
  dailyTag: { color: colors.amber, fontWeight: '900', fontSize: 12, letterSpacing: 0.6, marginBottom: 4 },
  dailyName: { color: colors.text, fontSize: 18, fontWeight: '800' },
  dailyGoal: { color: colors.text, fontSize: 13.5, lineHeight: 19, marginTop: 6, marginBottom: 6 },
  doneTxt: { color: colors.primary, fontWeight: '800', marginVertical: 4 },
  startBtn: { backgroundColor: colors.primary, borderRadius: radius.pill, paddingVertical: 12, alignItems: 'center', marginTop: 10, ...glow(colors.primary) },
  startText: { color: colors.bg, fontWeight: '900', fontSize: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 12 },
  tile: { width: '31%', flexGrow: 1, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 12, alignItems: 'center', ...shadow },
  tileIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  tileText: { color: colors.text, fontWeight: '700', fontSize: 12.5, textAlign: 'center' },
  expRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 11, marginBottom: 7 },
  expName: { color: colors.text, fontWeight: '700', fontSize: 14 },
  expSub: { color: colors.muted, fontSize: 12, marginTop: 1 },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badge: { width: '47%', flexGrow: 1, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 12, alignItems: 'center' },
  badgeIcon: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.surface2, borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  badgeName: { color: colors.text, fontWeight: '800', fontSize: 13, textAlign: 'center' },
  badgeDesc: { color: colors.muted, fontSize: 11.5, textAlign: 'center', marginTop: 2 },
  input: { backgroundColor: colors.surface, color: colors.text, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14.5 },
  assign: { backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 12, marginBottom: 10 },
  codeText: { color: colors.primary, fontSize: 12.5, marginVertical: 8, lineHeight: 18 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginTop: 6 },
  pill: { backgroundColor: colors.surface2, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 9, borderWidth: 1, borderColor: colors.border },
  pillOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  pillText: { color: colors.text, fontWeight: '800', fontSize: 13 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12 },
});
