import { registerRootComponent } from 'expo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import App from './App';

// If the app ever dies because of a JavaScript error, save the error so the next start can show it (see CrashNotice in App.js).
try {
  const eu = global.ErrorUtils;
  const previous = eu && eu.getGlobalHandler ? eu.getGlobalHandler() : null;
  if (eu && eu.setGlobalHandler) {
    eu.setGlobalHandler((error, isFatal) => {
      try {
        AsyncStorage.setItem('vl_last_crash', JSON.stringify({ t: Date.now(), fatal: !!isFatal, msg: String(error && error.message), stack: String((error && error.stack) || '').slice(0, 1600) }));
      } catch (e) { /* ignore */ }
      // give the phone a moment to write the report before the normal handler closes the app
      setTimeout(() => { if (previous) previous(error, isFatal); }, isFatal ? 600 : 0);
    });
  }
} catch (e) { /* ignore */ }

// Works on every Expo SDK (do not use node_modules/expo/AppEntry.js)
registerRootComponent(App);
