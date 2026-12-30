// Ad logic (REAL AdMob version).
//  showInterstitial(callback)       : shows an ad if one is ready, then runs callback (runs at once if no ad is ready)
//  showRewarded((granted) => {...}) : granted=true only if the user watched the ad and earned the reward
import React, { createContext, useCallback, useContext, useEffect } from 'react';
import mobileAds, { AdEventType, InterstitialAd, RewardedAd, RewardedAdEventType } from 'react-native-google-mobile-ads';
import { AD_UNIT_IDS } from './adService';

const MIN_GAP_MS = 45000; // never show two interstitials within 45 seconds
const opts = { requestNonPersonalizedAdsOnly: true };
let interstitial = null;
let interstitialLoaded = false;
let lastShown = 0;
let rewarded = null;
let rewardedLoaded = false;

function loadInterstitial() {
  try {
    interstitial = InterstitialAd.createForAdRequest(AD_UNIT_IDS.interstitial, opts);
    interstitialLoaded = false;
    interstitial.addAdEventListener(AdEventType.LOADED, () => { interstitialLoaded = true; });
    interstitial.addAdEventListener(AdEventType.ERROR, () => { interstitialLoaded = false; });
    interstitial.load();
  } catch (e) {
    interstitial = null;
    interstitialLoaded = false;
  }
}
function loadRewarded() {
  try {
    rewarded = RewardedAd.createForAdRequest(AD_UNIT_IDS.rewarded, opts);
    rewardedLoaded = false;
    rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => { rewardedLoaded = true; });
    rewarded.addAdEventListener(AdEventType.ERROR, () => { rewardedLoaded = false; });
    rewarded.load();
  } catch (e) {
    rewarded = null;
    rewardedLoaded = false;
  }
}

const AdContext = createContext({ showInterstitial: (cb) => cb && cb(), showRewarded: (cb) => cb && cb(false) });

export function AdProvider({ children }) {
  useEffect(() => {
    mobileAds()
      .initialize()
      .then(() => { loadInterstitial(); loadRewarded(); })
      .catch(() => {});
  }, []);

  const showInterstitial = useCallback((onClosed) => {
    const cb = onClosed || (() => {});
    if (!interstitial || !interstitialLoaded || Date.now() - lastShown < MIN_GAP_MS) { cb(); return; }
    let done = false;
    const unsubs = [];
    const finish = () => {
      if (done) return;
      done = true;
      unsubs.forEach((u) => { try { u(); } catch (e) { /* ignore */ } });
      lastShown = Date.now();
      setTimeout(cb, 300);
      loadInterstitial();
    };
    try {
      unsubs.push(interstitial.addAdEventListener(AdEventType.CLOSED, finish));
      unsubs.push(interstitial.addAdEventListener(AdEventType.ERROR, finish));
      interstitial.show().catch(finish);
    } catch (e) {
      finish();
    }
  }, []);

  const showRewarded = useCallback((onDone) => {
    const cb = onDone || (() => {});
    if (!rewarded || !rewardedLoaded) { loadRewarded(); cb(false); return; }
    let granted = false;
    let done = false;
    const unsubs = [];
    const finish = () => {
      if (done) return;
      done = true;
      unsubs.forEach((u) => { try { u(); } catch (e) { /* ignore */ } });
      setTimeout(() => cb(granted), 300);
      loadRewarded();
    };
    try {
      unsubs.push(rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => { granted = true; }));
      unsubs.push(rewarded.addAdEventListener(AdEventType.CLOSED, finish));
      unsubs.push(rewarded.addAdEventListener(AdEventType.ERROR, finish));
      rewarded.show().catch(finish);
    } catch (e) {
      finish();
    }
  }, []);

  return <AdContext.Provider value={{ showInterstitial, showRewarded }}>{children}</AdContext.Provider>;
}

export const useAds = () => useContext(AdContext);
