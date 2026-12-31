# Vigyaan Lab (विज्ञान लैब)

AI chat · Free Science Store · Practical Lab (3D Electric, Chemistry, Physics labs + Open Bench) · AdMob-ready.
React Native + Expo SDK 54. सब कुछ free tools से।

## ⚠️ Lovable में मत डालना
Lovable सिर्फ़ वेबसाइट (React + Vite) बनाता है। यह React Native / Expo ऐप नहीं चला सकता। सही रास्ता नीचे है।

## Phone से GitHub पर डालना
1. ZIP को extract करो (Files app → ZIP → Extract).
2. github.com पर नई repository बनाओ (या पुरानी खोलो) → **Add file → Upload files**.
3. extract हुए folder के **अंदर की** सारी files और folders चुनकर upload करो। `package.json` repo के सबसे ऊपर (root) दिखना चाहिए।
4. **Commit changes** दबाओ।

## EAS से APK बनाना (free plan)
1. https://expo.dev पर free account बनाओ और login करो।
2. **Create a project** → नाम `vigyaan-lab`। फिर Project settings → **GitHub** → अपनी repo जोड़ो।
3. **Builds → Create build → Android**, profile **preview** चुनो (यह APK बनाता है; पहली बार यही चलाओ)।
4. पूछे तो **Generate new Android Keystore** चुनो (APK अपने-आप signed होगा)।
5. Build पूरा होने पर APK का link मिलेगा → phone में install करो।
- अगर build फ़ेल हो, उसका **Logs** खोलकर आख़िरी 30 लाइनें मुझे भेजो।
- Play Store के लिए बाद में `eas.json` में `buildType` को `app-bundle` करना होगा।

## AdMob चालू करना (बाद में, पहला APK चलने के बाद)
1. `package.json` में `"react-native-google-mobile-ads"` जोड़ो (`npx expo install react-native-google-mobile-ads`).
2. `app.json` में plugin:
```json
"plugins": [["react-native-google-mobile-ads", {
  "androidAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY",
  "iosAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY" }]]
```
3. `src/ads/adService.js` में असली AdUnit IDs डालो और `ADMOB_ENABLED = true` करो।
4. `src/components/BannerAd.js` और `src/ads/AdProvider.js` में commented code uncomment करो।
5. AdMob वाला ऐप Expo Go में नहीं चलता, सिर्फ़ EAS के build में।

## फ़ोल्डर
```
index.js, App.js        -> शुरुआत + tabs + banner ad
src/screens             -> AIChatScreen, StoreScreen, LabScreen
src/labs                -> 3D labs (auto-generated, WebView में चलते हैं)
labs-src/               -> 3D labs का source (engine, electric, chem, physics)
src/ads                 -> AdMob placeholder + असली code के comments
```
3D labs बदलने हों तो `python3 labs-src/build_labs.py` (computer पर) फिर से चलाओ।

## नए फीचर (Progress tab + lab tools)
- **Progress tab:** XP, level, daily experiment, streak (rewarded ad से बचा सकते हो), badges, experiment map (61 तारे), class packs (6–12), settings (Hindi/English, daily reminder, report details), kits और schools।
- **हर lab के ऊपर toolbar:** Predict (क्या होगा?), Viva, Explain (AI + आवाज़), Report (school-format PDF), Share।
- **Teacher/class mode (बिना server):** Progress → My class → Teacher mode में experiments चुनकर class code बनाओ और WhatsApp पर भेजो; बच्चे code चिपकाकर जुड़ते हैं और result code वापस भेजते हैं।
- **Rewarded ads:** streak बचाना, 1 घंटे 2x XP, और ज़्यादा AI explanations। (अभी placeholder; असली AdMob के लिए `admob/README.txt`)

## आपको क्या बदलना है (कमाई वाली चीज़ें)
- `src/config.js`: `playLink` (publish के बाद Play/Indus का link) और `schoolEmail`।
- `src/data/kits.js`: हर kit में अपना affiliate/shop link (`url`)। खाली हो तो "Coming soon" दिखता है।
- `admob/ids.json`: असली AdMob IDs (पहले `useTestAds: true` रखो)।

## Note (v2)
- Daily reminder notifications are switched off in this build (a start-up crash was traced to the extra native package). They can be added back later.
- `app.json` already contains the Expo project id and uses the steadier older engine mode (`newArchEnabled: false`).
- If the app closes because of a JavaScript error, the next start shows a **crash report** screen with a Share button.

## v3 (Batch A)
- Labs: HD/SD button, small corner info card (tap to open), 11 new electric parts (4.5/6/12/16/22 V batteries, white/yellow/orange/UV LEDs, torch bulb, 12 V lamp), 8 new chemicals and reactions (NaI, NaBr, FeSO4, CuCl2, NH4Cl, MnO2, citric acid, Epsom salt), magnet size slider, 3 new chemistry experiments (64 experiments in all).
- Store: 292 items. Progress: Home labs (safe experiments) replace Coming soon. App tour with Skip (replay in Progress > Settings).
- Explain: 5 free per day, five-part answers. AI: faster route with one retry.

## v4 (AdMob + animations)
- AdMob is ON with your real IDs, but `useTestAds` is true, so the first build shows Google TEST ads only (safe). Real ads: edit `src/ads/adIds.json`, set `"useTestAds": false`, build again. Never click your own real ads.
- Every button squishes when pressed and springs back; sheets and the tour pop open; tab icons bounce; lab buttons and panels move too.
- To turn AdMob off again: `node admob/enable-admob.js --disable` (needs a terminal) or restore the placeholder files in `admob/original/`.

## v5 (build fix)
- EAS error `sax@2.0.1 ... Expected version >=22 Got 20.19.4`: fixed by pinning `sax` to 1.4.1 (`resolutions`/`overrides` in package.json) and `.yarnrc` (`ignore-engines true`).
- Later, for repeatable builds: run `npm install` once in a Codespace and commit the generated `package-lock.json`.
