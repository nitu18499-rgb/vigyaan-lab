import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import AppIcon from './AppIcon';
import { colors, radius, glow } from '../theme';

// Splits a message into normal text and ```code``` blocks.
function parseParts(text) {
  const parts = [];
  const re = /```([a-zA-Z0-9]*)\n?([\s\S]*?)```/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) });
    parts.push({ type: 'code', lang: m[1], value: m[2].replace(/\n$/, '') });
    last = re.lastIndex;
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
  return parts;
}

const clean = (s) => s.replace(/\*\*(.*?)\*\*/g, '$1').replace(/^#{1,6}\s*/gm, '').trim();

export default function MessageBubble({ role, text }) {
  const isUser = role === 'user';
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [fade]);

  return (
    <Animated.View style={[styles.row, isUser ? styles.rowUser : styles.rowAi, { opacity: fade }]}>
      {!isUser ? (
        <View style={styles.avatar}>
          <AppIcon name="robot-happy-outline" size={18} color={colors.bg} />
        </View>
      ) : null}
      <View style={[styles.bubble, isUser ? styles.user : styles.ai]}>
        {parseParts(text).map((p, i) =>
          p.type === 'code' ? (
            <View key={i} style={styles.codeBox}>
              {p.lang ? <Text style={styles.codeLang}>{p.lang}</Text> : null}
              <Text selectable style={styles.code}>
                {p.value}
              </Text>
            </View>
          ) : clean(p.value) ? (
            <Text key={i} selectable style={[styles.text, isUser && { color: '#fff' }]}>
              {clean(p.value)}
            </Text>
          ) : null
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { marginVertical: 5, flexDirection: 'row', alignItems: 'flex-end' },
  avatar: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 8, ...glow(colors.primary) },
  rowUser: { justifyContent: 'flex-end' },
  rowAi: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '86%', borderRadius: radius.lg, paddingHorizontal: 14, paddingVertical: 10 },
  user: { backgroundColor: colors.userBubble, borderBottomRightRadius: 4 },
  ai: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderBottomLeftRadius: 4 },
  text: { color: colors.text, fontSize: 15, lineHeight: 22 },
  codeBox: { backgroundColor: colors.code, borderRadius: radius.md, padding: 10, marginVertical: 6 },
  codeLang: { color: colors.primary, fontSize: 11, fontWeight: '700', marginBottom: 4 },
  code: { color: '#CFE8FF', fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace', fontSize: 13 },
});
