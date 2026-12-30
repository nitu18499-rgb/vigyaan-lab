// Banner ad above the tab bar (REAL AdMob version).
import React, { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { BannerAd as GmaBanner, BannerAdSize } from 'react-native-google-mobile-ads';
import { AD_UNIT_IDS } from '../ads/adService';
import { colors } from '../theme';

export default function BannerAd() {
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardOpen(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  if (keyboardOpen || failed) return null; // no blank bar when there is no ad

  return (
    <View style={styles.wrap}>
      <GmaBanner
        unitId={AD_UNIT_IDS.banner}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        onAdFailedToLoad={() => setFailed(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.surface2, borderTopWidth: 1, borderTopColor: colors.border, alignItems: 'center', justifyContent: 'center' },
});
