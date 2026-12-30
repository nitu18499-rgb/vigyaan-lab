import React, { useCallback, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Pressable from '../components/Tap';
import ScreenHeader from '../components/ScreenHeader';
import MessageBubble from '../components/MessageBubble';
import TypingDots from '../components/TypingDots';
import AppIcon from '../components/AppIcon';
import { askAI, offlineReply } from '../services/aiService';
import { useLab } from '../context/LabContext';
import { PRODUCT_MAP } from '../data/products';
import { colors, radius } from '../theme';

const SUGGESTIONS = [
  'Chana kaise ugta hai? Experiment batao',
  'Explain rusting of iron simply',
  'Acid aur base ka fizz experiment',
  'Mere lab ka journal draft karo',
];

const GREETING = {
  id: 'hello',
  role: 'ai',
  text: 'Namaste! Main Vigyaan Lab AI hoon. Aap Hindi, English ya Hinglish mein baat kar sakte ho, main usi language mein jawab dunga. Experiments, science concepts aur lab journal mein help ke liye taiyaar hoon. Kya try karein aaj?',
};

export default function AIChatScreen() {
  const { lab } = useLab();
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);
  const idRef = useRef(1);

  const inventorySummary = Object.keys(lab.inventory)
    .filter((id) => lab.inventory[id] > 0 && PRODUCT_MAP[id])
    .map((id) => `${PRODUCT_MAP[id].name} x${lab.inventory[id]}`)
    .join(', ');

  const send = useCallback(
    async (textArg) => {
      const text = (textArg ?? input).trim();
      if (!text || loading) return;
      const userMsg = { id: `u${idRef.current++}`, role: 'user', text };
      const history = [...messages, userMsg];
      setMessages(history);
      setInput('');
      setLoading(true);
      let reply;
      try {
        reply = await askAI(history.filter((m) => m.id !== 'hello'), inventorySummary);
      } catch (e) {
        reply = offlineReply(text);
      }
      setMessages((prev) => [...prev, { id: `a${idRef.current++}`, role: 'ai', text: reply }]);
      setLoading(false);
    },
    [input, loading, messages, inventorySummary]
  );

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScreenHeader
        icon="robot-happy-outline"
        title="Vigyaan Lab AI"
        subtitle="Hindi - English - Hinglish, jaisa aap bolo"
        right={
          <View style={styles.badge}>
            <View style={[styles.dot, { backgroundColor: loading ? colors.amber : colors.primary }]} />
            <Text style={styles.badgeText}>{loading ? 'Thinking' : 'Online'}</Text>
          </View>
        }
      />

      <FlatList
        ref={listRef}
        style={styles.flex}
        contentContainerStyle={styles.list}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MessageBubble role={item.role} text={item.text} />}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={
          loading ? (
            <View style={[styles.typing]}>
              <TypingDots />
            </View>
          ) : null
        }
        keyboardShouldPersistTaps="handled"
      />

      {messages.length <= 1 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow} contentContainerStyle={{ paddingHorizontal: 10 }}>
          {SUGGESTIONS.map((s) => (
            <Pressable key={s} style={styles.chip} onPress={() => send(s)}>
              <Text style={styles.chipText}>{s}</Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Kuch bhi poocho..."
          placeholderTextColor={colors.muted}
          multiline
          onSubmitEditing={() => send()}
        />
        <Pressable
          onPress={() => send()}
          disabled={loading || !input.trim()}
          style={[styles.sendBtn, (loading || !input.trim()) && { opacity: 0.4 }]}
        >
          <AppIcon name="send" size={20} color={colors.bg} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  list: { padding: 12, paddingBottom: 6 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface2,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 6,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  badgeText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  typing: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    marginTop: 4,
  },
  chipsRow: { maxHeight: 48, flexGrow: 0, marginBottom: 6 },
  chip: {
    backgroundColor: colors.surface2,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginRight: 8,
    height: 38,
  },
  chipText: { color: colors.text, fontSize: 13 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    maxHeight: 110,
    minHeight: 44,
    backgroundColor: colors.bg,
    color: colors.text,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingTop: 11,
    paddingBottom: 11,
    fontSize: 15,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
