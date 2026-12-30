// Ad logic (PLACEHOLDER mode).
//  showInterstitial(callback)        : runs callback after the ad closes (used on Save / Export)
//  showRewarded((granted) => {...})  : user chooses to watch an ad; granted=true when the reward is earned
// Real AdMob versions of this file live in admob/files (enabled with node admob/enable-admob.js).
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Pressable from '../components/Tap';
import { colors, radius } from '../theme';

const AdContext = createContext({ showInterstitial: (cb) => cb && cb(), showRewarded: (cb) => cb && cb(true) });

export function AdProvider({ children }) {
  const [visible, setVisible] = useState(false);
  const [seconds, setSeconds] = useState(3);
  const callbackRef = useRef(null);
  const [rVisible, setRVisible] = useState(false);
  const [rSeconds, setRSeconds] = useState(5);
  const rewardedRef = useRef(null);

  const showInterstitial = useCallback((onClosed) => {
    callbackRef.current = onClosed || null;
    setSeconds(3);
    setVisible(true);
  }, []);
  const showRewarded = useCallback((onDone) => {
    rewardedRef.current = onDone || null;
    setRSeconds(5);
    setRVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || seconds <= 0) return undefined;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [visible, seconds]);
  useEffect(() => {
    if (!rVisible || rSeconds <= 0) return undefined;
    const t = setTimeout(() => setRSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [rVisible, rSeconds]);

  const close = () => {
    if (seconds > 0) return;
    setVisible(false);
    const cb = callbackRef.current;
    callbackRef.current = null;
    if (cb) setTimeout(cb, 400);
  };
  const finishRewarded = (granted) => {
    setRVisible(false);
    const cb = rewardedRef.current;
    rewardedRef.current = null;
    if (cb) setTimeout(() => cb(granted), 300);
  };

  return (
    <AdContext.Provider value={{ showInterstitial, showRewarded }}>
      {children}
      <Modal visible={visible} animationType="fade" onRequestClose={close}>
        <View style={styles.wrap}>
          <Text style={styles.tag}>Ad</Text>
          <Text style={styles.title}>Interstitial Ad Placeholder</Text>
          <Text style={styles.sub}>A full-screen AdMob interstitial will appear here.</Text>
          <Pressable onPress={close} disabled={seconds > 0} style={[styles.btn, seconds > 0 && styles.btnDisabled]}>
            <Text style={styles.btnText}>{seconds > 0 ? `Close in ${seconds}s` : 'Close and continue'}</Text>
          </Pressable>
        </View>
      </Modal>
      <Modal visible={rVisible} animationType="fade" onRequestClose={() => finishRewarded(false)}>
        <View style={styles.wrap}>
          <Text style={styles.tag}>Rewarded Ad</Text>
          <Text style={styles.title}>Rewarded Ad Placeholder</Text>
          <Text style={styles.sub}>Watch the whole ad to earn your reward.</Text>
          <Pressable onPress={() => finishRewarded(true)} disabled={rSeconds > 0} style={[styles.btn, rSeconds > 0 && styles.btnDisabled]}>
            <Text style={styles.btnText}>{rSeconds > 0 ? `Reward in ${rSeconds}s` : 'Claim reward'}</Text>
          </Pressable>
          <Pressable onPress={() => finishRewarded(false)} style={styles.cancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      </Modal>
    </AdContext.Provider>
  );
}

export const useAds = () => useContext(AdContext);

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', padding: 24 },
  tag: { color: colors.bg, backgroundColor: colors.amber, paddingHorizontal: 10, paddingVertical: 3, borderRadius: radius.sm, fontWeight: '800', marginBottom: 16, overflow: 'hidden' },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', textAlign: 'center' },
  sub: { color: colors.muted, marginTop: 8, textAlign: 'center' },
  btn: { marginTop: 28, backgroundColor: colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: radius.pill },
  btnDisabled: { backgroundColor: colors.surface2 },
  btnText: { color: colors.bg, fontWeight: '800', fontSize: 16 },
  cancel: { marginTop: 16, padding: 10 },
  cancelText: { color: colors.muted, fontWeight: '700' },
});
