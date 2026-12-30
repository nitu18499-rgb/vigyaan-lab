// First-run tour: short cards that say "tap this -> you get that". Can be skipped and replayed from Progress > Settings.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Modal, StyleSheet, Text, View } from 'react-native';
import Pressable from './Tap';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppIcon from './AppIcon';
import { useProgress } from '../context/ProgressContext';
import { colors, glow, radius, shadow } from '../theme';

const KEY = 'vl_tour_done_v1';
// tab = the real screen shown behind the card for that step
const STEPS = [
  { id: 'welcome', icon: 'rocket-launch', tab: null },
  { id: 'ai', icon: 'robot-happy-outline', tab: 'Brain' },
  { id: 'store', icon: 'storefront-outline', tab: 'Store' },
  { id: 'lab', icon: 'flask-outline', tab: 'Lab' },
  { id: 'inlab', icon: 'cube-scan', tab: 'Lab' },
  { id: 'tools', icon: 'school', tab: 'Lab' },
  { id: 'journal', icon: 'notebook-edit-outline', tab: 'Lab' },
  { id: 'progress', icon: 'trophy-outline', tab: 'Progress' },
  { id: 'class', icon: 'account-group', tab: 'Progress' },
  { id: 'done', icon: 'check-decagram', tab: null },
];

function Line({ text }) {
  const body = text.replace(/^• /, '');
  const i = body.indexOf(' → ');
  return (
    <View style={styles.lineRow}>
      <Text style={styles.dot}>•</Text>
      {i > 0 ? <Text style={styles.lineText}><Text style={styles.bold}>{body.slice(0, i)}</Text>{' → ' + body.slice(i + 3)}</Text> : <Text style={styles.lineText}>{body}</Text>}
    </View>
  );
}

export default function Onboarding({ navRef }) {
  const { t, ready, tourTick } = useProgress();
  const [visible, setVisible] = useState(false);
  const [i, setI] = useState(0);
  const pop = useRef(new Animated.Value(0)).current;
  useEffect(() => { pop.setValue(0); Animated.spring(pop, { toValue: 1, useNativeDriver: true, speed: 16, bounciness: 10 }).start(); }, [i, visible, pop]);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.getItem(KEY).then((v) => { if (!v) { setI(0); setVisible(true); } }).catch(() => {});
  }, [ready]);
  useEffect(() => { if (tourTick > 0) { setI(0); setVisible(true); } }, [tourTick]);
  useEffect(() => { // show the real screen behind the card
    const tab = STEPS[i].tab;
    if (visible && tab && navRef && navRef.isReady && navRef.isReady()) navRef.navigate(tab);
  }, [visible, i, navRef]);

  const finish = () => { AsyncStorage.setItem(KEY, '1').catch(() => {}); setVisible(false); };
  if (!visible) return null;
  const step = STEPS[i], last = i === STEPS.length - 1;
  return (
    <Modal visible transparent animationType="fade" onRequestClose={finish}>
      <View style={styles.back}>
        <Animated.View style={[styles.card, { opacity: pop, transform: [{ translateY: pop.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }, { scale: pop.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }] }]}>
          <View style={styles.head}>
            <View style={styles.icon}><AppIcon name={step.icon} size={26} color={colors.bg} /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.step}>{t('tour_step', { a: i + 1, b: STEPS.length })}</Text>
              <Text style={styles.title}>{t(`tour_${step.id}_t`)}</Text>
            </View>
          </View>
          {t(`tour_${step.id}_b`).split('\n').map((l, k) => <Line key={k} text={l} />)}
          <View style={styles.dots}>{STEPS.map((s, k) => <View key={s.id} style={[styles.pip, k === i && styles.pipOn]} />)}</View>
          <View style={styles.row}>
            {!last ? <Pressable onPress={finish} style={styles.ghost}><Text style={styles.ghostText}>{t('tour_skip')}</Text></Pressable> : <View style={{ flex: 1 }} />}
            {i > 0 ? <Pressable onPress={() => setI(i - 1)} style={styles.ghost}><Text style={styles.ghostText}>{t('tour_back')}</Text></Pressable> : null}
            <Pressable onPress={() => (last ? finish() : setI(i + 1))} style={styles.next}><Text style={styles.nextText}>{last ? t('tour_start') : t('tour_next')}</Text></Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  back: { flex: 1, backgroundColor: 'rgba(5,8,20,0.42)', justifyContent: 'flex-end', padding: 12 },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 16, marginBottom: 70, ...shadow },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  icon: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', ...glow(colors.primary) },
  step: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  title: { color: colors.text, fontSize: 20, fontWeight: '800' },
  lineRow: { flexDirection: 'row', marginBottom: 6 },
  dot: { color: colors.primary, fontWeight: '900', width: 14 },
  lineText: { flex: 1, color: colors.text, fontSize: 14.5, lineHeight: 21 },
  bold: { fontWeight: '800', color: colors.amber },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 5, marginVertical: 10 },
  pip: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.surface2 },
  pipOn: { backgroundColor: colors.primary, width: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  ghost: { paddingHorizontal: 12, paddingVertical: 10 },
  ghostText: { color: colors.muted, fontWeight: '800' },
  next: { flex: 1, backgroundColor: colors.primary, borderRadius: radius.pill, paddingVertical: 12, alignItems: 'center', ...glow(colors.primary) },
  nextText: { color: colors.bg, fontWeight: '900', fontSize: 15 },
});
