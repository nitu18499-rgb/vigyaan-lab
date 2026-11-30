// Banner ad container shown above the bottom tab bar on every main screen.
import React, { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

// ---------------------------------------------------------------------------
// REAL ADMOB VERSION (uncomment after: npx expo install react-native-google-mobile-ads)
// ---------------------------------------------------------------------------
// import { BannerAd as GmaBanner, BannerAdSize } from 'react-native-google-mobile-ads';
// import { AD_UNIT_IDS } from '../ads/adService';
//
// Replace the placeholder <View> below with:
//   <GmaBanner
//     unitId={AD_UNIT_IDS.banner}   // <-- put your real Banner AdUnitID in src/ads/adService.js
//     size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
//     requestOptions={{ requestNonPersonalizedAdsOnly: true }}
//   />
// ---------------------------------------------------------------------------

export default function BannerAd() {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardOpen(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  if (keyboardOpen) return null; // hide banner while typing

  return (
    <View style={styles.wrap}>
      <Text style={styles.tag}>Ad</Text>
      <Text style={styles.text}>AdMob Banner Placeholder (320 x 50)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 50,
    backgroundColor: colors.surface2,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  tag: {
    color: colors.bg,
    backgroundColor: colors.amber,
    fontSize: 10,
    fontWeight: '800',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginRight: 8,
  },
  text: { color: colors.muted, fontSize: 12 },
});
