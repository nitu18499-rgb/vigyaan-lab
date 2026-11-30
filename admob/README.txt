AdMob (real ads) - one-command setup. See the PDF guide, Phase 4.
  1) npx expo install react-native-google-mobile-ads
  2) edit admob/ids.json (your AdMob App ID + 2 ad unit IDs). Keep "useTestAds": true until the final store build.
  3) node admob/enable-admob.js
Undo: node admob/enable-admob.js --disable
