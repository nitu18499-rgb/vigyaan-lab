import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import Pressable from '../components/Tap';
import ScreenHeader from '../components/ScreenHeader';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, generateProducts } from '../data/products';
import { useLab } from '../context/LabContext';
import { colors, radius } from '../theme';

export default function StoreScreen() {
  const { lab, addToLab } = useLab();
  const { width } = useWindowDimensions();
  const [pages, setPages] = useState(2);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');

  const cols = width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const data = useMemo(() => generateProducts(pages, category, query), [pages, category, query]);
  const totalUnits = Object.values(lab.inventory).reduce((a, b) => a + b, 0);

  const handleAdd = useCallback(
    (item) => {
      const count = addToLab(item);
      setToast(`${item.name} added. You now have x${count} in the lab.`);
      setTimeout(() => setToast(''), 1800);
    },
    [addToLab]
  );

  const loadMore = useCallback(() => setPages((p) => p + 1), []);

  const selectCategory = (c) => {
    setCategory(c);
    setPages(2);
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader
        icon="storefront-outline"
        title="Infinite Science Store"
        subtitle="Everything here is FREE. Scroll for more!"
        right={
          <View style={styles.counter}>
            <Text style={styles.counterNum}>{totalUnits}</Text>
            <Text style={styles.counterLbl}>in lab</Text>
          </View>
        }
      >
        <TextInput
          style={styles.search}
          value={query}
          onChangeText={(t) => {
            setQuery(t);
            setPages(2);
          }}
          placeholder="Search any science item (magnet, acid, seed...)"
          placeholderTextColor={colors.muted}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(c) => c}
          style={{ marginTop: 10 }}
          renderItem={({ item: c }) => (
            <Pressable onPress={() => selectCategory(c)} style={[styles.cat, category === c && styles.catActive]}>
              <Text style={[styles.catText, category === c && styles.catTextActive]}>{c}</Text>
            </Pressable>
          )}
        />
      </ScreenHeader>

      <FlatList
        key={`cols-${cols}`}
        data={data}
        numColumns={cols}
        keyExtractor={(i) => i.key}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <View style={{ width: `${100 / cols}%`, padding: 6 }}>
            <ProductCard item={item} owned={lab.inventory[item.id] || 0} onAdd={handleAdd} />
          </View>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.6}
        initialNumToRender={8}
        windowSize={7}
        ListEmptyComponent={<Text style={styles.footer}>No item found. Try another word.</Text>}
        ListFooterComponent={<Text style={styles.footer}>Loading more free items...</Text>}
      />

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  grid: { padding: 8, paddingBottom: 24 },
  counter: {
    backgroundColor: colors.surface2,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignItems: 'center',
  },
  counterNum: { color: colors.primary, fontWeight: '900', fontSize: 18 },
  counterLbl: { color: colors.muted, fontSize: 10 },
  cat: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  catActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  catText: { color: colors.muted, fontWeight: '700', fontSize: 13 },
  catTextActive: { color: colors.bg },
  search: {
    marginTop: 10,
    backgroundColor: colors.bg,
    color: colors.text,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
  },
  footer: { color: colors.muted, textAlign: 'center', padding: 16 },
  toast: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
    backgroundColor: colors.primaryDark,
    borderRadius: radius.md,
    padding: 12,
  },
  toastText: { color: '#fff', fontWeight: '700', textAlign: 'center' },
});
