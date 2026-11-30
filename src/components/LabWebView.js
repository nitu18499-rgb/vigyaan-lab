import React, { useEffect, useMemo } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { colors } from '../theme';

function parse(raw, onMessage) {
  try {
    const m = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (m && typeof m.type === 'string') onMessage(m);
  } catch (e) {
    // ignore messages that are not ours
  }
}

// Tells the lab which experiment to open first (index in that lab's experiment list)
const withStart = (html, start) => (typeof start === 'number' ? html.replace('<script>', '<script>window.__START=' + start + ';') : html);

// Web preview only: show the lab in an iframe
function WebFrame({ html, onMessage }) {
  useEffect(() => {
    const fn = (e) => parse(e.data, onMessage);
    window.addEventListener('message', fn);
    return () => window.removeEventListener('message', fn);
  }, [onMessage]);
  return React.createElement('iframe', { srcDoc: html, title: 'lab', style: { flex: 1, border: 0, width: '100%', height: '100%' } });
}

// Android / iOS: the 3D lab is one self-contained HTML page inside a WebView (works offline)
export default function LabWebView({ html, onMessage, start }) {
  const page = useMemo(() => withStart(html, start), [html, start]);
  if (Platform.OS === 'web') return <WebFrame html={page} onMessage={onMessage} />;
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <WebView
        originWhitelist={['*']}
        source={{ html: page }}
        javaScriptEnabled
        domStorageEnabled
        onMessage={(e) => parse(e.nativeEvent.data, onMessage)}
        style={{ flex: 1, backgroundColor: colors.bg }}
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        startInLoadingState
        renderLoading={() => (
          <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
            <ActivityIndicator color={colors.primary} />
          </View>
        )}
      />
    </View>
  );
}
