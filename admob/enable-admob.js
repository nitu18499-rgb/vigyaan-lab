#!/usr/bin/env node
/* Turns REAL AdMob on (or off) in one command.
   1) npx expo install react-native-google-mobile-ads
   2) edit admob/ids.json (test IDs are already in it)
   3) node admob/enable-admob.js          (turn ON)
      node admob/enable-admob.js --disable (go back to the placeholder ads)       */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, s) => fs.writeFileSync(p, s);
const disable = process.argv.includes('--disable');
const targets = {
  'BannerAd.js': path.join(root, 'src', 'components', 'BannerAd.js'),
  'AdProvider.js': path.join(root, 'src', 'ads', 'AdProvider.js'),
  'adService.js': path.join(root, 'src', 'ads', 'adService.js'),
};
const PLUGIN = 'react-native-google-mobile-ads';

function setPlugin(on, ids) {
  const appPath = path.join(root, 'app.json');
  const app = JSON.parse(read(appPath));
  app.expo.plugins = (app.expo.plugins || []).filter((p) => (Array.isArray(p) ? p[0] : p) !== PLUGIN);
  if (on) app.expo.plugins.push([PLUGIN, { androidAppId: ids.androidAppId, iosAppId: ids.iosAppId }]);
  if (!app.expo.plugins.length) delete app.expo.plugins;
  write(appPath, JSON.stringify(app, null, 2) + '\n');
}

if (disable) {
  Object.keys(targets).forEach((name) => {
    const backup = path.join(__dirname, 'original', name);
    if (fs.existsSync(backup)) fs.copyFileSync(backup, targets[name]);
  });
  const idsFile = path.join(root, 'src', 'ads', 'adIds.json');
  if (fs.existsSync(idsFile)) fs.unlinkSync(idsFile);
  setPlugin(false);
  console.log('AdMob turned OFF (placeholder ads restored). Commit and push.');
  process.exit(0);
}

const pkg = JSON.parse(read(path.join(root, 'package.json')));
if (!pkg.dependencies || !pkg.dependencies[PLUGIN]) {
  console.error('STOP: first run this command:  npx expo install ' + PLUGIN);
  process.exit(1);
}
const ids = JSON.parse(read(path.join(__dirname, 'ids.json')));
const need = ['androidAppId', 'iosAppId', 'bannerUnitId', 'interstitialUnitId', 'rewardedUnitId'];
const missing = need.filter((k) => !ids[k] || !/^ca-app-pub-\d+[~/]\d+$/.test(ids[k]));
if (missing.length) {
  console.error('STOP: these values in admob/ids.json look wrong: ' + missing.join(', '));
  process.exit(1);
}
fs.mkdirSync(path.join(__dirname, 'original'), { recursive: true }); // empty folders are not saved in a ZIP, so create it here
Object.keys(targets).forEach((name) => {
  const backup = path.join(__dirname, 'original', name);
  if (!fs.existsSync(backup)) fs.copyFileSync(targets[name], backup); // keep the placeholder version once
  fs.copyFileSync(path.join(__dirname, 'files', name), targets[name]);
});
write(path.join(root, 'src', 'ads', 'adIds.json'), JSON.stringify(ids, null, 2) + '\n');
setPlugin(true, ids);
console.log('AdMob turned ON (' + (ids.useTestAds ? 'TEST ads' : 'REAL ads') + '). Now commit, push and build.');
if (!ids.useTestAds) console.log('WARNING: real ads are on. Never click your own ads.');
