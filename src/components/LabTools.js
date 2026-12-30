// Toolbar shown above every 3D lab: back, Predict, Viva, Explain, Report, Share.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ActivityIndicator, Modal, ScrollView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import Pressable from './Tap';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import AppIcon from './AppIcon';
import { useSpeech } from './TTSProvider';
import { QUIZ } from '../data/quizData';
import { LABS } from '../data/experiments';
import { useProgress } from '../context/ProgressContext';
import { useLab } from '../context/LabContext';
import { useAds } from '../ads/AdProvider';
import { askAI } from '../services/aiService';
import { buildReport } from '../utils/report';
import { CONFIG } from '../config';
import { colors, glow, radius, shadow } from '../theme';

function Sheet({ title, onClose, children, closeLabel }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.spring(a, { toValue: 1, useNativeDriver: true, speed: 14, bounciness: 9 }).start(); }, [a]);
  const close = () => Animated.timing(a, { toValue: 0, duration: 170, useNativeDriver: true }).start(() => onClose());
  const scale = a.interpolate({ inputRange: [0, 1], outputRange: [0.86, 1] });
  const ty = a.interpolate({ inputRange: [0, 1], outputRange: [70, 0] });
  return (
    <Modal visible transparent animationType="none" onRequestClose={close}>
      <Animated.View style={[styles.back, { opacity: a }]}>
        <Animated.View style={[styles.sheet, { transform: [{ translateY: ty }, { scale }] }]}>
          <View style={styles.sheetHead}>
            <Text style={styles.sheetTitle} numberOfLines={2}>{title}</Text>
            <Pressable onPress={close} style={styles.xBtn}><AppIcon name="close" size={20} color={colors.text} /></Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 18 }}>{children}</ScrollView>
          <Pressable onPress={close} style={styles.closeBtn}><Text style={styles.closeText}>{closeLabel}</Text></Pressable>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

function PredictSheet({ session, onClose }) {
  const { t, predict } = useProgress();
  const quiz = QUIZ[session.id];
  const [picked, setPicked] = useState(null);
  const [xp, setXp] = useState(0);
  const pick = (i) => { if (picked !== null) return; setPicked(i); setXp(predict(session.id, i === quiz.a)); };
  return (
    <Sheet title={t('pr_title')} onClose={onClose} closeLabel={t('close')}>
      <Text style={styles.expName}>{session.name}</Text>
      <Text style={styles.q}>{quiz.q}</Text>
      {quiz.o.map((o, i) => {
        const right = picked !== null && i === quiz.a, wrong = picked === i && i !== quiz.a;
        return (
          <Pressable key={i} onPress={() => pick(i)} style={[styles.opt, right && styles.optRight, wrong && styles.optWrong]}>
            <Text style={styles.optText}>{o}</Text>
          </Pressable>
        );
      })}
      {picked !== null ? (
        <View style={styles.resultBox}>
          <Text style={[styles.resTitle, { color: picked === quiz.a ? colors.primary : colors.amber }]}>{picked === quiz.a ? t('pr_right', { n: xp }) : t('pr_wrong')}</Text>
          <Text style={styles.body}><Text style={styles.bold}>{t('pr_why')} </Text>{quiz.w}</Text>
          <Text style={styles.hint}>{t('pr_run')}</Text>
        </View>
      ) : null}
    </Sheet>
  );
}

function VivaSheet({ session, onClose }) {
  const { t, viva } = useProgress();
  const quiz = QUIZ[session.id];
  const [shown, setShown] = useState({});
  const [answered, setAnswered] = useState({});
  return (
    <Sheet title={t('viva_title')} onClose={onClose} closeLabel={t('close')}>
      <Text style={styles.expName}>{session.name}</Text>
      {quiz.v.map((qa, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.q}>{i + 1}. {qa[0]}</Text>
          {shown[i] ? (
            <>
              <Text style={styles.answer}>{qa[1]}</Text>
              <View style={styles.row2}>
                {[[true, t('viva_knew')], [false, t('viva_not')]].map(([knew, label]) => (
                  <Pressable key={label} disabled={answered[i]} onPress={() => { viva(`${session.id}:${i}`, knew); setAnswered((a) => ({ ...a, [i]: true })); }} style={[styles.pill, answered[i] && { opacity: 0.45 }, knew && { backgroundColor: colors.primary }]}>
                    <Text style={[styles.pillText, knew && { color: colors.bg }]}>{label}</Text>
                  </Pressable>
                ))}
              </View>
            </>
          ) : (
            <Pressable onPress={() => setShown((s) => ({ ...s, [i]: true }))} style={styles.pill}><Text style={styles.pillText}>{t('viva_show')}</Text></Pressable>
          )}
        </View>
      ))}
    </Sheet>
  );
}

function ExplainSheet({ session, getLines, onClose }) {
  const { t, lang, explainLeft, consumeExplain, addExplainBonus, say } = useProgress();
  const { showRewarded } = useAds();
  const { speak, stop } = useSpeech();
  const quiz = QUIZ[session.id];
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [tick, setTick] = useState(0);
  const left = useMemo(() => explainLeft(), [tick, explainLeft]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = async () => {
    if (!consumeExplain()) { setTick((x) => x + 1); return; }
    setTick((x) => x + 1);
    setLoading(true);
    const did = getLines().slice(-8).join(' | ');
    const prompt = `You are a friendly science teacher. Explain this experiment result to a school student in ${lang === 'hi' ? 'simple Hindi (Devanagari script, keep science words in English)' : 'simple English with a few Hinglish words'}. Experiment: ${session.name}. Goal: ${session.goal}. What the student did and saw: ${did || 'just opened it'}. Use exactly these five short parts, each starting on a new line with its label: 1) What happened: one or two sentences. 2) Why it happens: the science, step by step, in plain words. 3) Everyday example: one real-life example from India. 4) Safety tip: one line. 5) Try next: one new thing to test in the lab. Maximum 170 words in total.`;
    let reply;
    try { reply = await askAI([{ role: 'user', text: prompt }], ''); } catch (e) { reply = `${t('ex_offline')}\n${quiz.w}`; }
    setText(reply);
    setLoading(false);
  };
  const watch = () => showRewarded((granted) => { if (granted) { addExplainBonus(); setTick((x) => x + 1); } else say(t('ex_noad')); });
  return (
    <Sheet title={t('ex_title')} onClose={() => { stop(); onClose(); }} closeLabel={t('close')}>
      <Text style={styles.expName}>{session.name}</Text>
      <Text style={styles.hint}>{t('ex_left', { n: left })}</Text>
      {left > 0 ? (
        <Pressable onPress={go} disabled={loading} style={[styles.big, loading && { opacity: 0.6 }]}><Text style={styles.bigText}>{loading ? t('ex_loading') : t('ex_go')}</Text></Pressable>
      ) : (
        <Pressable onPress={watch} style={[styles.big, { backgroundColor: colors.amber }]}><Text style={styles.bigText}>{t('ex_watch')}</Text></Pressable>
      )}
      {loading ? <ActivityIndicator color={colors.primary} style={{ marginTop: 14 }} /> : null}
      {text ? (
        <View style={styles.resultBox}>
          <Text selectable style={styles.body}>{text}</Text>
          <View style={styles.row2}>
            <Pressable onPress={() => speak(text, lang)} style={styles.pill}><Text style={styles.pillText}>{t('ex_speak')}</Text></Pressable>
            <Pressable onPress={stop} style={styles.pill}><Text style={styles.pillText}>{t('ex_stop')}</Text></Pressable>
          </View>
        </View>
      ) : null}
    </Sheet>
  );
}

function ReportSheet({ session, getLines, onClose }) {
  const { t, p, setProfile, reportMade, say } = useProgress();
  const quiz = QUIZ[session.id];
  const [f, setF] = useState({ name: p.profile.name, cls: p.profile.cls, roll: p.profile.roll, school: p.profile.school });
  const [conclusion, setConclusion] = useState(quiz.w);
  const [busy, setBusy] = useState(false);
  const make = () => buildReport({ student: f, exp: session, labName: LABS[session.lab].name, lines: getLines(), conclusion, date: new Date().toLocaleDateString() });
  const pdf = async () => {
    setBusy(true);
    try {
      setProfile(f);
      const { html } = make();
      const { uri } = await Print.printToFileAsync({ html });
      reportMade(session.id);
      say(t('rp_made'));
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: t('rp_title'), UTI: 'com.adobe.pdf' });
    } catch (e) {
      say(String((e && e.message) || e));
    }
    setBusy(false);
  };
  const text = async () => {
    setProfile(f);
    reportMade(session.id);
    try { await Share.share({ message: make().text }); } catch (e) { /* user closed the sheet */ }
  };
  const field = (key, label) => (
    <View key={key} style={{ marginBottom: 8 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} value={f[key]} onChangeText={(v) => setF((o) => ({ ...o, [key]: v }))} placeholder={label} placeholderTextColor={colors.muted} />
    </View>
  );
  const few = getLines().filter((x) => !/^(Goal:|Experiment:|Physics experiment:)/.test(x)).length < 2;
  return (
    <Sheet title={t('rp_title')} onClose={onClose} closeLabel={t('close')}>
      <Text style={styles.expName}>{session.name}</Text>
      {few ? <Text style={[styles.hint, { color: colors.amber }]}>{t('rp_need')}</Text> : null}
      {field('name', t('f_name'))}{field('cls', t('f_class'))}{field('roll', t('f_roll'))}{field('school', t('f_school'))}
      <Text style={styles.label}>{t('rp_conc')}</Text>
      <TextInput style={[styles.input, { minHeight: 90, textAlignVertical: 'top' }]} multiline value={conclusion} onChangeText={setConclusion} placeholderTextColor={colors.muted} />
      <Pressable onPress={pdf} disabled={busy} style={[styles.big, busy && { opacity: 0.6 }]}><Text style={styles.bigText}>{busy ? '...' : t('rp_pdf')}</Text></Pressable>
      <Pressable onPress={text} style={[styles.pill, { alignSelf: 'stretch', alignItems: 'center', marginTop: 10 }]}><Text style={styles.pillText}>{t('rp_text')}</Text></Pressable>
    </Sheet>
  );
}

export default function LabTools({ session, onBack }) {
  const { t, level, streak, say } = useProgress();
  const { getLog } = useLab();
  const [open, setOpen] = useState(null);
  const getLines = () => (session ? getLog().slice(session.logStart).map((e) => e.text) : []);
  const need = (kind) => { if (!session || !QUIZ[session.id]) { say(t('tool_pick')); return; } setOpen(kind); };
  const share = async () => {
    const msg = session ? t('fl_share', { name: session.name, l: level.level, s: streak.shown }) : t('share_app');
    try { await Share.share({ message: CONFIG.playLink ? `${msg} ${CONFIG.playLink}` : msg }); } catch (e) { /* closed */ }
  };
  const btns = [['predict', 'crystal-ball', t('tool_predict')], ['viva', 'school', t('tool_viva')], ['explain', 'robot-happy-outline', t('tool_explain')], ['report', 'file-document-edit', t('tool_report')]];
  return (
    <View style={styles.bar}>
      <Pressable style={styles.backPill} onPress={onBack}>
        <AppIcon name="arrow-left" size={18} color={colors.primary} />
        <Text style={styles.backText}>{t('all_labs')}</Text>
      </Pressable>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingLeft: 8, alignItems: 'center' }}>
        {btns.map(([k, icon, label]) => (
          <Pressable key={k} onPress={() => need(k)} style={[styles.tool, !session && { opacity: 0.55 }]}>
            <AppIcon name={icon} size={16} color={colors.amber} />
            <Text style={styles.toolText}>{label}</Text>
          </Pressable>
        ))}
        <Pressable onPress={share} style={styles.tool}><AppIcon name="share-variant" size={16} color={colors.primary} /><Text style={styles.toolText}>{t('tool_share')}</Text></Pressable>
      </ScrollView>
      {open === 'predict' && session ? <PredictSheet key={session.id} session={session} onClose={() => setOpen(null)} /> : null}
      {open === 'viva' && session ? <VivaSheet key={session.id} session={session} onClose={() => setOpen(null)} /> : null}
      {open === 'explain' && session ? <ExplainSheet key={session.id} session={session} getLines={getLines} onClose={() => setOpen(null)} /> : null}
      {open === 'report' && session ? <ReportSheet key={session.id} session={session} getLines={getLines} onClose={() => setOpen(null)} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 7, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  backPill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 6, paddingRight: 4 },
  backText: { color: colors.primary, fontWeight: '800', fontSize: 13 },
  tool: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.surface2, borderRadius: radius.pill, paddingHorizontal: 11, paddingVertical: 7, borderWidth: 1, borderColor: colors.border },
  toolText: { color: colors.text, fontWeight: '700', fontSize: 12 },
  back: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.surface, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, padding: 16, maxHeight: '88%', ...shadow },
  sheetHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  sheetTitle: { flex: 1, color: colors.text, fontSize: 18, fontWeight: '800' },
  xBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center' },
  closeBtn: { marginTop: 6, backgroundColor: colors.surface2, borderRadius: radius.pill, paddingVertical: 11, alignItems: 'center' },
  closeText: { color: colors.text, fontWeight: '800' },
  expName: { color: colors.primary, fontWeight: '800', marginBottom: 6 },
  q: { color: colors.text, fontSize: 15.5, fontWeight: '700', lineHeight: 22, marginBottom: 10 },
  opt: { backgroundColor: colors.surface2, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, padding: 12, marginBottom: 8 },
  optRight: { borderColor: colors.primary, backgroundColor: '#0F4B45' },
  optWrong: { borderColor: colors.danger, backgroundColor: '#4B1A27' },
  optText: { color: colors.text, fontSize: 14.5 },
  resultBox: { backgroundColor: colors.bg, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12, marginTop: 6 },
  resTitle: { fontSize: 16, fontWeight: '800', marginBottom: 6 },
  body: { color: colors.text, fontSize: 14.5, lineHeight: 21 },
  bold: { fontWeight: '800' },
  hint: { color: colors.muted, marginTop: 6, fontSize: 13 },
  card: { backgroundColor: colors.bg, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12, marginBottom: 10 },
  answer: { color: colors.text, fontSize: 14.5, lineHeight: 21, marginBottom: 8 },
  row2: { flexDirection: 'row', gap: 8, marginTop: 8, flexWrap: 'wrap' },
  pill: { backgroundColor: colors.surface2, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 9, borderWidth: 1, borderColor: colors.border },
  pillText: { color: colors.text, fontWeight: '800', fontSize: 13 },
  big: { backgroundColor: colors.primary, borderRadius: radius.pill, paddingVertical: 13, alignItems: 'center', marginTop: 12, ...glow(colors.primary) },
  bigText: { color: colors.bg, fontWeight: '900', fontSize: 15 },
  label: { color: colors.muted, fontSize: 12, fontWeight: '700', marginBottom: 3 },
  input: { backgroundColor: colors.bg, color: colors.text, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 9, fontSize: 14.5 },
});
