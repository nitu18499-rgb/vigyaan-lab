// AdMob configuration (REAL mode). Edit admob/ids.json, then run: node admob/enable-admob.js
import IDS from './adIds.json';

export const ADMOB_ENABLED = true;

const TEST = {
  banner: 'ca-app-pub-3940256099942544/6300978111',
  interstitial: 'ca-app-pub-3940256099942544/1033173712',
  rewarded: 'ca-app-pub-3940256099942544/5224354917',
};

// While "useTestAds" is true only Google's TEST ads are shown (safe while developing).
// Set it to false in admob/ids.json ONLY for the final store build.
export const AD_UNIT_IDS = IDS.useTestAds
  ? TEST
  : { banner: IDS.bannerUnitId, interstitial: IDS.interstitialUnitId, rewarded: IDS.rewardedUnitId };
