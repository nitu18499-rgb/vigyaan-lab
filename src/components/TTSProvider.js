// Reads text aloud using the phone's own text-to-speech through a tiny hidden WebView (no extra native package).
// The hidden WebView is created only the first time the user taps "Read aloud", so it can never affect app start-up.
import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Platform, View } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML = '<!DOCTYPE html><html><body><script>window.speakText=function(t,l){try{window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang=l;u.rate=0.95;window.speechSynthesis.speak(u);}catch(e){}};window.stopSpeak=function(){try{window.speechSynthesis.cancel();}catch(e){}};</script></body></html>';
const TTSContext = createContext({ speak: () => {}, stop: () => {} });

export function TTSProvider({ children }) {
  const ref = useRef(null);
  const loaded = useRef(false);
  const pending = useRef(null);
  const [mounted, setMounted] = useState(false);

  const speak = useCallback((text, lang) => {
    const t = String(text || '').slice(0, 1200);
    const l = lang === 'hi' ? 'hi-IN' : 'en-IN';
    if (Platform.OS === 'web') {
      try { window.speechSynthesis.cancel(); const u = new window.SpeechSynthesisUtterance(t); u.lang = l; window.speechSynthesis.speak(u); } catch (e) { /* ignore */ }
      return;
    }
    const js = `window.speakText(${JSON.stringify(t)},${JSON.stringify(l)});true;`;
    if (ref.current && loaded.current) ref.current.injectJavaScript(js);
    else { pending.current = js; setMounted(true); }
  }, []);
  const stop = useCallback(() => {
    pending.current = null;
    if (Platform.OS === 'web') { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } return; }
    if (ref.current && loaded.current) ref.current.injectJavaScript('window.stopSpeak();true;');
  }, []);
  const onLoadEnd = useCallback(() => {
    loaded.current = true;
    if (pending.current && ref.current) { ref.current.injectJavaScript(pending.current); pending.current = null; }
  }, []);

  return (
    <TTSContext.Provider value={{ speak, stop }}>
      {children}
      {mounted && Platform.OS !== 'web' ? (
        <View pointerEvents="none" style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }}>
          <WebView ref={ref} source={{ html: HTML }} originWhitelist={['*']} javaScriptEnabled mediaPlaybackRequiresUserAction={false} onLoadEnd={onLoadEnd} />
        </View>
      ) : null}
    </TTSContext.Provider>
  );
}
export const useSpeech = () => useContext(TTSContext);
