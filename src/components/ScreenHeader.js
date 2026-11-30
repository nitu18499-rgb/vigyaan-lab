import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppIcon from './AppIcon';
import { colors, glow, radius } from '../theme';

// Branded header used by every tab: logo tile, title, subtitle, optional right-side widget and extra rows
export default function ScreenHeader({ title, subtitle, icon = 'flask-outline', right, children }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 10 }]}>
      <View style={styles.row}>
        <View style={styles.logo}>
          <AppIcon name={icon} size={22} color={colors.bg} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          {subtitle ? <Text style={styles.sub} numberOfLines={1}>{subtitle}</Text> : null}
        </View>
        {right}
      </View>
      {children}
      <View style={styles.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.surface, paddingHorizontal: 14, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 40, height: 40, borderRadius: radius.md, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', ...glow(colors.primary) },
  title: { color: colors.text, fontSize: 19, fontWeight: '800', letterSpacing: 0.2 },
  sub: { color: colors.muted, fontSize: 12, marginTop: 1 },
  accent: { position: 'absolute', left: 0, right: 0, bottom: -1, height: 2, backgroundColor: colors.primary, opacity: 0.55 },
});
