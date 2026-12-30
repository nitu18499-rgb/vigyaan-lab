import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, BackHandler, Modal, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Pressable from '../components/Tap';
import ScreenHeader from '../components/ScreenHeader';
import LabWebView from '../components/LabWebView';
import electricLabHtml from '../labs/electricLabHtml';
import chemLabHtml from '../labs/chemLabHtml';
import physicsLabHtml from '../labs/physicsLabHtml';
import AppIcon from '../components/AppIcon';
import LabTools from '../components/LabTools';
import { useLab } from '../context/LabContext';
import { useProgress } from '../context/ProgressContext';
import { EXP_BY_ID } from '../data/experiments';
import { useAds } from '../ads/AdProvider';
import { PRODUCT_MAP } from '../data/products';
import { defaultItemState, describeState } from '../utils/simulation';
import { buildJournalHtml, buildJournalText } from '../utils/journal';
import { exportPdf, exportTxt } from '../services/exportService';
import { colors, glow, radius, shadow } from '../theme';

const ACTIONS = [
  { key: 'mix', label: 'Mix', icon: 'blur', color: '#8B7CFF' },
  { key: 'cut', label: 'Cut / Dissect', icon: 'content-cut', color: '#FF8A5C' },
  { key: 'pour', label: 'Pour Water', icon: 'water', color: '#4DB6FF' },
  { key: 'heat', label: 'Apply Heat', icon: 'fire', color: '#FF6B4A' },
  { key: 'time', label: 'Time Travel +24h', icon: 'clock-fast', color: '#35D6C4' },
];

const EFFECT_EMOJI = { mix: '\uD83E\uDEE7', cut: '\u2702\uFE0F', pour: '\uD83D\uDCA7', heat: '\uD83D\uDD25', time: '\u23F3' };

const MODE_OF = { elec: 'electric', chem: 'chem', phy: 'physics' };
const IGNORE_LOG = /^(Goal:|Experiment:|Physics experiment:)/;

export default function LabScreen({ navigation, route }) {
  const { lab, saveLab, runAction, addLog, getLog } = useLab();
  const { completeExperiment, t } = useProgress();
  const [mode, setMode] = useState('hub'); // hub | electric | chem | physics | bench
  const [start, setStart] = useState(null); // experiment index to open first
  const [nonce, setNonce] = useState(0); // changes when a lab must be reloaded
  const [session, setSession] = useState(null); // the experiment that is open right now
  const sessionRef = useRef(null);

  const goHub = useCallback(() => { sessionRef.current = null; setSession(null); setStart(null); setMode('hub'); }, []);
  const openLab = useCallback((m, index) => { sessionRef.current = null; setSession(null); setStart(typeof index === 'number' ? index : null); setNonce((n) => n + 1); setMode(m); }, []);

  // opened from the Progress tab (daily experiment, experiment map, class assignment)
  const openParam = route && route.params && route.params.open;
  useEffect(() => {
    if (!openParam) return;
    openLab(MODE_OF[openParam.lab] || 'hub', openParam.index);
    if (navigation && navigation.setParams) navigation.setParams({ open: undefined });
  }, [openParam, openLab, navigation]);

  // messages from the 3D labs: which experiment is open, and what the student does
  const handleMessage = useCallback((m) => {
    if (m.type === 'exp') {
      if (typeof m.index === 'number' && m.index >= 0) {
        const meta = EXP_BY_ID[`${m.lab}-${m.index}`];
        sessionRef.current = meta ? { id: meta.id, lab: m.lab, index: m.index, name: meta.name, goal: meta.goal, logStart: getLog().length, actions: 0, counted: false } : null;
      } else sessionRef.current = null;
      setSession(sessionRef.current);
      return;
    }
    if (m.type === 'log' && m.text) {
      addLog(m.text);
      const s = sessionRef.current;
      if (s && !s.counted && !IGNORE_LOG.test(m.text)) {
        s.actions += 1;
        if (s.actions >= 3) { s.counted = true; completeExperiment(s.id); }
      }
    }
  }, [addLog, getLog, completeExperiment]);
  const { showInterstitial } = useAds();

  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState('Tap 1-2 items in the inventory, then choose an action.');
  const [resultOk, setResultOk] = useState(true);
  const [journalOpen, setJournalOpen] = useState(false);
  const [journalText, setJournalText] = useState('');
  const [toast, setToast] = useState('');
  const [effect, setEffect] = useState('mix');
  const anim = useRef(new Animated.Value(0)).current;

  const ids = Object.keys(lab.inventory).filter((id) => lab.inventory[id] > 0 && PRODUCT_MAP[id]);
  const totalUnits = ids.reduce((a, id) => a + lab.inventory[id], 0);
  const benchItems = selected.filter((id) => ids.includes(id));

  // Android back button: leave a lab and return to the lab menu instead of closing the app
  useEffect(() => {
    if (mode === 'hub') return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (navigation && navigation.isFocused && navigation.isFocused()) { goHub(); return true; }
      return false;
    });
    return () => sub.remove();
  }, [mode, navigation, goHub]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const toggle = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(-2)));

  const playEffect = (kind) => {
    setEffect(kind);
    anim.setValue(0);
    Animated.sequence([
      Animated.timing(anim, { toValue: 1, duration: 280, useNativeDriver: Platform.OS !== 'web' }),
      Animated.delay(500),
      Animated.timing(anim, { toValue: 0, duration: 500, useNativeDriver: Platform.OS !== 'web' }),
    ]).start();
  };

  const doAction = (key) => {
    const r = runAction(key, benchItems);
    setResult(r.message);
    setResultOk(r.ok);
    if (r.ok) playEffect(r.effect || key);
  };

  /* ---------- header buttons ---------- */
  const onSave = async () => {
    const ok = await saveLab(); // save first so data is safe
    if (!ok) {
      setToast('Could not save. Please try again.');
      return;
    }
    showInterstitial(() => setToast('Lab state saved on this device'));
  };

  const onJournal = () => {
    setJournalText(buildJournalText(lab));
    setJournalOpen(true);
  };

  const doExport = (kind) => {
    showInterstitial(async () => {
      try {
        const r = kind === 'txt' ? await exportTxt(buildJournalText(lab)) : await exportPdf(buildJournalHtml(lab));
        setToast(r.ok ? (kind === 'txt' ? 'Journal (.txt) ready' : 'Journal (PDF) ready') : r.message || 'Export failed');
      } catch (e) {
        setToast(`Export failed: ${e?.message || 'unknown error'}`);
      }
    });
  };

  const exportFromModal = (kind) => {
    setJournalOpen(false);
    setTimeout(() => doExport(kind), 350);
  };

  const HeaderBtn = ({ icon, label, onPress }) => (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.hBtn, pressed && { opacity: 0.7 }]}>
      <AppIcon name={icon} size={20} color={colors.primary} />
      <Text style={styles.hBtnText}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={styles.flex}>
      <ScreenHeader
        icon="flask-outline"
        title="Practical Lab"
        subtitle={`Day ${lab.day} - ${ids.length} item types - ${totalUnits} units`}
        right={
          <View style={styles.dayBadge}>
            <AppIcon name="calendar-clock" size={16} color={colors.bg} />
            <Text style={styles.dayText}>Day {lab.day}</Text>
          </View>
        }
      >
        <View style={styles.hRow}>
          <HeaderBtn icon="content-save-outline" label="Save" onPress={onSave} />
          <HeaderBtn icon="notebook-edit-outline" label="Journal" onPress={onJournal} />
          <HeaderBtn icon="file-document-outline" label="TXT" onPress={() => doExport('txt')} />
          <HeaderBtn icon="file-pdf-box" label="PDF" onPress={() => doExport('pdf')} />
        </View>
      </ScreenHeader>

      {mode === 'electric' || mode === 'chem' || mode === 'physics' ? <LabTools session={session} onBack={goHub} /> : null}
      {mode === 'bench' ? (
        <Pressable style={styles.backBar} onPress={goHub}>
          <AppIcon name="arrow-left" size={18} color={colors.primary} />
          <Text style={styles.backText}>{t('all_labs')}</Text>
        </Pressable>
      ) : null}

      {mode === 'hub' ? (
        <ScrollView contentContainerStyle={styles.body}>
          <View style={styles.hero}>
            <View style={[styles.orb, { right: -30, top: -40, width: 150, height: 150, backgroundColor: 'rgba(53,214,196,0.16)' }]} />
            <View style={[styles.orb, { right: 50, bottom: -50, width: 110, height: 110, backgroundColor: 'rgba(139,124,255,0.18)' }]} />
            <AppIcon name="atom" size={34} color={colors.amber} />
            <Text style={styles.heroTitle}>{t('hub_hero_t')}</Text>
            <Text style={styles.heroSub}>{t('hub_hero_s')}</Text>
          </View>
          <Text style={styles.hubTitle}>{t('hub_choose')}</Text>
          {[
            { key: 'electric', icon: 'flash', color: '#FFC247', title: 'Electric Lab', sub: t('hub_elec_s') },
            { key: 'chem', icon: 'flask', color: '#35D6C4', title: 'Chemistry Lab', sub: t('hub_chem_s') },
            { key: 'physics', icon: 'atom', color: '#8B7CFF', title: 'Physics Lab', sub: t('hub_phy_s') },
            { key: 'bench', icon: 'seed-outline', color: '#7BCB5B', title: 'Open Bench', sub: t('hub_bench_s') },
          ].map((m) => (
            <Pressable key={m.key} onPress={() => openLab(m.key, null)} style={({ pressed }) => [styles.hubCard, { borderColor: m.color }, pressed && { opacity: 0.8 }]}>
              <View style={[styles.hubIcon, { backgroundColor: m.color + '2A' }]}>
                <AppIcon name={m.icon} size={34} color={m.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.hubName}>{m.title}</Text>
                <Text style={styles.hubSub}>{m.sub}</Text>
              </View>
              <AppIcon name="chevron-right" size={24} color={colors.muted} />
            </Pressable>
          ))}
          <Text style={styles.hubNote}>{t('hub_note')}</Text>
        </ScrollView>
      ) : mode === 'electric' ? (
        <LabWebView key={`electric-${nonce}`} html={electricLabHtml} start={start} onMessage={handleMessage} />
      ) : mode === 'chem' ? (
        <LabWebView key={`chem-${nonce}`} html={chemLabHtml} start={start} onMessage={handleMessage} />
      ) : mode === 'physics' ? (
        <LabWebView key={`physics-${nonce}`} html={physicsLabHtml} start={start} onMessage={handleMessage} />
      ) : (
      <ScrollView contentContainerStyle={styles.body}>
        {/* ---------- virtual room ---------- */}
        <View style={styles.room}>
          <View style={styles.shelf}>
            {ids.slice(0, 9).map((id) => (
              <AppIcon key={id} name={PRODUCT_MAP[id].icon} size={18} color={PRODUCT_MAP[id].color} style={{ marginHorizontal: 5 }} />
            ))}
            {ids.length === 0 ? <Text style={styles.shelfEmpty}>Empty shelf</Text> : null}
          </View>

          <View style={styles.benchArea}>
            {benchItems.length === 0 ? (
              <Text style={styles.benchHint}>Workbench is empty. Tap items below to place them here.</Text>
            ) : (
              benchItems.map((id) => {
                const p = PRODUCT_MAP[id];
                return (
                  <View key={id} style={styles.benchItem}>
                    <AppIcon name={p.icon} size={44} color={p.color} />
                    <Text style={styles.benchName} numberOfLines={1}>
                      {p.name}
                    </Text>
                    <Text style={styles.benchState}>{describeState(p, lab.itemStates[id] || defaultItemState())}</Text>
                  </View>
                );
              })
            )}
          </View>

          <View style={styles.table} />

          <Animated.View
            pointerEvents="none"
            style={[
              styles.effect,
              { opacity: anim, transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1.4] }) }] },
            ]}
          >
            <Text style={styles.effectEmoji}>{EFFECT_EMOJI[effect]}</Text>
          </Animated.View>
        </View>

        {/* ---------- result ---------- */}
        <View style={[styles.result, !resultOk && { borderColor: colors.danger }]}>
          <AppIcon name={resultOk ? 'microscope' : 'alert-circle-outline'} size={20} color={resultOk ? colors.primary : colors.danger} />
          <Text style={styles.resultText}>{result}</Text>
        </View>

        {/* ---------- actions ---------- */}
        <Text style={styles.section}>Actions</Text>
        <View style={styles.actions}>
          {ACTIONS.map((a) => (
            <Pressable
              key={a.key}
              onPress={() => doAction(a.key)}
              style={({ pressed }) => [styles.actBtn, { borderColor: a.color }, pressed && { opacity: 0.7 }]}
            >
              <AppIcon name={a.icon} size={22} color={a.color} />
              <Text style={styles.actText}>{a.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* ---------- inventory ---------- */}
        <Text style={styles.section}>Active Laboratory Inventory</Text>
        {ids.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Your lab is empty. Grab some free items from the Store.</Text>
            <Pressable style={styles.goStore} onPress={() => navigation.navigate('Store')}>
              <Text style={styles.goStoreText}>Open Science Store</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.inv}>
            {ids.map((id) => {
              const p = PRODUCT_MAP[id];
              const on = benchItems.includes(id);
              return (
                <Pressable key={id} onPress={() => toggle(id)} style={[styles.invItem, on && styles.invItemOn]}>
                  <AppIcon name={p.icon} size={24} color={p.color} />
                  <View style={{ flex: 1, marginLeft: 8 }}>
                    <Text style={styles.invName} numberOfLines={1}>
                      {p.name}
                    </Text>
                    <Text style={styles.invState} numberOfLines={1}>
                      {describeState(p, lab.itemStates[id] || defaultItemState())}
                    </Text>
                  </View>
                  <Text style={styles.invCount}>x{lab.inventory[id]}</Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>
      )}

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}

      {/* ---------- journal modal ---------- */}
      <Modal visible={journalOpen} animationType="slide" transparent onRequestClose={() => setJournalOpen(false)}>
        <View style={styles.modalBack}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Lab Journal</Text>
            <ScrollView style={styles.journalBox}>
              <Text selectable style={styles.journalText}>
                {journalText}
              </Text>
            </ScrollView>
            <View style={styles.modalRow}>
              <Pressable style={styles.mBtn} onPress={() => exportFromModal('txt')}>
                <Text style={styles.mBtnText}>Export .txt</Text>
              </Pressable>
              <Pressable style={styles.mBtn} onPress={() => exportFromModal('pdf')}>
                <Text style={styles.mBtnText}>Export PDF</Text>
              </Pressable>
              <Pressable style={[styles.mBtn, styles.mBtnGhost]} onPress={() => setJournalOpen(false)}>
                <Text style={[styles.mBtnText, { color: colors.text }]}>Close</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const mono = Platform.OS === 'ios' ? 'Menlo' : 'monospace';

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  backBar: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  backText: { color: colors.primary, fontWeight: '800' },
  hero: { backgroundColor: colors.surface2, borderRadius: radius.lg, padding: 18, marginBottom: 16, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, ...shadow },
  orb: { position: 'absolute', borderRadius: 999 },
  heroTitle: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 8 },
  heroSub: { color: colors.muted, fontSize: 13, marginTop: 4, lineHeight: 19 },
  hubTitle: { color: colors.text, fontSize: 18, fontWeight: '800', marginBottom: 10 },
  hubCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1.5, padding: 14, marginBottom: 12, ...shadow },
  hubIcon: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  hubName: { color: colors.text, fontSize: 17, fontWeight: '800' },
  hubSub: { color: colors.muted, fontSize: 12.5, marginTop: 3, lineHeight: 17 },
  hubNote: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 6 },
  body: { padding: 12, paddingBottom: 30 },
  dayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  dayText: { color: colors.bg, fontWeight: '800', fontSize: 12 },
  hRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  hBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: colors.surface2,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  hBtnText: { color: colors.text, fontSize: 11, fontWeight: '700', marginTop: 2 },

  room: {
    height: 250,
    backgroundColor: '#1A2748',
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  shelf: {
    height: 38,
    marginTop: 14,
    marginHorizontal: 14,
    borderBottomWidth: 4,
    borderBottomColor: '#5B4330',
    flexDirection: 'row',
    alignItems: 'center',
  },
  shelfEmpty: { color: colors.muted, fontSize: 12 },
  benchArea: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 22, paddingBottom: 4 },
  benchHint: { color: colors.muted, textAlign: 'center', paddingHorizontal: 30, alignSelf: 'center' },
  benchItem: { alignItems: 'center', width: 130 },
  benchName: { color: colors.text, fontWeight: '800', fontSize: 12, marginTop: 4 },
  benchState: { color: colors.amber, fontSize: 11, textAlign: 'center', marginTop: 2 },
  table: { height: 26, backgroundColor: '#7A5230', borderTopWidth: 4, borderTopColor: '#936438' },
  effect: { position: 'absolute', top: 70, left: 0, right: 0, alignItems: 'center' },
  effectEmoji: { fontSize: 64 },

  result: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginTop: 12,
  },
  resultText: { color: colors.text, flex: 1, fontSize: 14, lineHeight: 20 },
  section: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 18, marginBottom: 8 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  actBtn: {
    flexGrow: 1,
    flexBasis: '30%',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
  },
  actText: { color: colors.text, fontWeight: '700', fontSize: 12, textAlign: 'center' },

  inv: { gap: 8 },
  invItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 10,
  },
  invItemOn: { borderColor: colors.primary, backgroundColor: colors.surface2 },
  invName: { color: colors.text, fontWeight: '800', fontSize: 14 },
  invState: { color: colors.muted, fontSize: 12, marginTop: 1 },
  invCount: { color: colors.primary, fontWeight: '900', fontSize: 16 },
  empty: { backgroundColor: colors.surface, borderRadius: radius.md, padding: 16, alignItems: 'center' },
  emptyText: { color: colors.muted, textAlign: 'center' },
  goStore: { marginTop: 12, backgroundColor: colors.primary, borderRadius: radius.pill, paddingHorizontal: 18, paddingVertical: 10 },
  goStoreText: { color: colors.bg, fontWeight: '800' },

  toast: { position: 'absolute', bottom: 14, left: 16, right: 16, backgroundColor: colors.primaryDark, borderRadius: radius.md, padding: 12 },
  toastText: { color: '#fff', fontWeight: '700', textAlign: 'center' },

  modalBack: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: 16,
    maxHeight: '88%',
  },
  modalTitle: { color: colors.text, fontSize: 18, fontWeight: '800', marginBottom: 10 },
  journalBox: { backgroundColor: colors.code, borderRadius: radius.md, padding: 12, maxHeight: 380 },
  journalText: { color: '#CFE8FF', fontFamily: mono, fontSize: 12, lineHeight: 18 },
  modalRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  mBtn: { flex: 1, backgroundColor: colors.primary, borderRadius: radius.pill, paddingVertical: 12, alignItems: 'center' },
  mBtnGhost: { backgroundColor: colors.surface2 },
  mBtnText: { color: colors.bg, fontWeight: '800', fontSize: 13 },
});
