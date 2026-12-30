import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Pressable from './Tap';
import AppIcon from './AppIcon';
import { colors, radius, shadow } from '../theme';
import { CATEGORY_ICON } from '../data/products';

function ProductCard({ item, owned, onAdd }) {
  return (
    <View style={styles.card}>
      <View style={styles.freeBadge}>
        <Text style={styles.freeText}>FREE</Text>
      </View>
      <View style={[styles.iconWrap, { backgroundColor: item.color + '26', borderColor: item.color }]}>
        <AppIcon name={item.icon} fallback={CATEGORY_ICON[item.category]} size={38} color={item.color} />
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={styles.meta}>
        {item.category} - Lot #{item.lot}
      </Text>
      <Text style={styles.price}>$0.00</Text>
      <Pressable onPress={() => onAdd(item)} style={({ pressed }) => [styles.btn, pressed && { opacity: 0.8 }]}>
        <AppIcon name="plus-circle-outline" size={18} color={colors.bg} />
        <Text style={styles.btnText}>Add to Practical Lab</Text>
      </Pressable>
      {owned > 0 ? <Text style={styles.owned}>In your lab: x{owned}</Text> : <Text style={styles.owned}> </Text>}
    </View>
  );
}

export default memo(ProductCard);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
    ...shadow,
  },
  freeBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: colors.amber,
    borderRadius: radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 2,
    zIndex: 2,
  },
  freeText: { color: colors.bg, fontWeight: '900', fontSize: 11 },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 10,
  },
  name: { color: colors.text, fontWeight: '800', fontSize: 14, textAlign: 'center', minHeight: 36 },
  meta: { color: colors.muted, fontSize: 11, marginTop: 2 },
  price: { color: colors.primary, fontWeight: '800', fontSize: 16, marginTop: 6 },
  btn: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingVertical: 9,
    paddingHorizontal: 10,
    alignSelf: 'stretch',
  },
  btnText: { color: colors.bg, fontWeight: '800', fontSize: 12 },
  owned: { color: colors.amber, fontSize: 11, marginTop: 6, fontWeight: '700' },
});
