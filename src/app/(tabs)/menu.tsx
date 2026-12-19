import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { MENU_CATEGORIES, menuItems, popularDishNames, type MenuCategory } from '@/data/menuItems';
import { hasActiveBookingDraft } from '@/data/bookings';
import { loadMenuOrderDraft, saveMenuOrderDraft } from '@/data/menuOrderDraft';
import { medeUColors } from '@/theme/colors';

const popularDishNameSet = new Set<string>(popularDishNames);
const popularDishes = menuItems.filter((dish) => popularDishNameSet.has(dish.name));
const pastelColors = ['#F7E6E8', '#E5F0E5', '#FFF0D8', '#E7EAF7', '#F4E6F4', '#E2F1EF', '#F8EADD', '#E8EDF3'];

function formatPrice(price: number) {
  return `${price.toLocaleString('en-US').replace(/,/g, ' ')} UZS`;
}

function readQuantities(value?: string) {
  try {
    const parsed: unknown = JSON.parse(value ?? '{}');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed as Record<string, number>;
  } catch { /* Keep an empty order when the route has no selection. */ }
  return {};
}

export default function MenuScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ bookingFlow?: string; date?: string; time?: string; guests?: string; table?: string; items?: string; category?: string }>();
  const [draftActive, setDraftActive] = useState(params.bookingFlow === 'true');
  const bookingMode = params.bookingFlow === 'true' && draftActive;
  const slotTimestamp = new Date(`${params.date ?? ''}T${params.time ?? '00:00'}:00`).getTime();
  const preorderAllowed = Number.isFinite(slotTimestamp) && slotTimestamp - Date.now() >= 2 * 60 * 60 * 1000;
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Popular');
  const [quantities, setQuantities] = useState<Record<string, number>>(() => readQuantities(params.items));

  useEffect(() => {
    setQuantities(readQuantities(params.items));
  }, [params.items]);

  useEffect(() => {
    if (params.bookingFlow === 'true' && !preorderAllowed) setQuantities({});
  }, [params.bookingFlow, params.date, params.time, preorderAllowed]);

  useEffect(() => {
    if (MENU_CATEGORIES.includes(params.category as MenuCategory)) setSelectedCategory(params.category as MenuCategory);
  }, [params.category]);

  useFocusEffect(useCallback(() => {
    let active = true;
    if (params.bookingFlow === 'true') {
      hasActiveBookingDraft().then(async (exists) => {
        if (!active) return;
        setDraftActive(exists);
        if (exists) {
          const items = await loadMenuOrderDraft();
          if (active) setQuantities(items);
        }
      });
    } else {
      setDraftActive(false);
    }
    return () => { active = false; };
  }, [params.bookingFlow]));

  const visibleDishes = selectedCategory === 'Popular'
    ? popularDishes
    : menuItems.filter((dish) => dish.category === selectedCategory);
  const selected = useMemo(() => menuItems
    .filter((dish) => preorderAllowed && (quantities[dish.name] ?? 0) > 0)
    .map((dish) => ({ name: dish.name, quantity: quantities[dish.name], price: dish.price, prepTime: dish.prepTime, status: 'ordered' as const })), [preorderAllowed, quantities]);
  const total = selected.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const flowParams = {
    bookingFlow: bookingMode ? 'true' : 'false',
    date: params.date ?? '', time: params.time ?? '', guests: params.guests ?? '', table: params.table ?? '',
    items: JSON.stringify(quantities), category: selectedCategory,
  };

  function openDish(dishName: string) {
    router.push({ pathname: '/dish-details', params: { ...flowParams, dishName } });
  }

  function changeQuantity(dishName: string, change: number) {
    setQuantities((current) => {
      const next = { ...current, [dishName]: Math.max(0, (current[dishName] ?? 0) + change) };
      if (bookingMode && preorderAllowed) void saveMenuOrderDraft(next);
      return next;
    });
  }

  function continueBooking() {
    router.push({ pathname: '/booking-submit', params: {
      date: params.date ?? '', time: params.time ?? '', guests: params.guests ?? '', table: params.table ?? '', items: JSON.stringify(selected),
    } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView style={styles.list} contentContainerStyle={styles.content}>
        <View style={styles.header}><Text style={styles.title}>Menu</Text></View>
        {bookingMode ? <Text style={styles.bookingContext}>Pre-order for {params.date} at {params.time} · {params.guests} guests · Table {params.table}</Text> : null}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroller} contentContainerStyle={styles.categoryList}>
          {MENU_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return <Pressable key={category} style={[styles.categoryButton, isSelected && styles.selectedCategoryButton]} onPress={() => setSelectedCategory(category)} accessibilityRole="tab" accessibilityState={{ selected: isSelected }}>
              <Text style={[styles.categoryText, isSelected && styles.selectedCategoryText]}>{category}</Text>
            </Pressable>;
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>{selectedCategory}</Text>
        <View style={styles.grid}>
          {visibleDishes.map((dish) => {
            const quantity = quantities[dish.name] ?? 0;
            const dishIndex = menuItems.findIndex((item) => item.name === dish.name);
            return <View key={dish.name} style={[styles.card, { backgroundColor: pastelColors[dishIndex % pastelColors.length] }]}>
              <Pressable onPress={() => openDish(dish.name)} accessibilityRole="button" accessibilityLabel={`View details for ${dish.name}`} style={StyleSheet.absoluteFill} />
              <View pointerEvents="none" style={styles.dishInfo}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <Text style={styles.price}>{formatPrice(dish.price)}</Text>
              </View>
              {bookingMode ? <View style={styles.orderControls}>
                <Pressable hitSlop={8} style={styles.countButton} onPress={() => changeQuantity(dish.name, -1)} accessibilityLabel={`Remove one ${dish.name}`} accessibilityRole="button"><Text style={styles.countText}>−</Text></Pressable>
                <Text style={styles.quantity} accessibilityLabel={`${quantity} ${dish.name} selected`}>{quantity}</Text>
                <Pressable hitSlop={8} disabled={!preorderAllowed} style={[styles.countButton, !preorderAllowed && styles.disabled]} onPress={() => changeQuantity(dish.name, 1)} accessibilityLabel={`Add one ${dish.name}`} accessibilityRole="button"><Text style={styles.countText}>+</Text></Pressable>
              </View> : null}
            </View>;
          })}
        </View>
      </ScrollView>

      {bookingMode ? <View style={styles.orderFooter}>
        {!preorderAllowed ? <Text style={styles.cutoff}>Pre-orders need two hours to prepare. You can still book this table without dishes.</Text> : null}
        {selected.map((item) => <Text key={item.name} style={styles.subtotal}>{item.quantity} × {item.name}: {formatPrice(item.quantity * item.price)}</Text>)}
        <Text style={styles.total}>Total: {formatPrice(total)}</Text>
        <Pressable style={styles.continueButton} onPress={continueBooking} accessibilityRole="button"><Text style={styles.continueText}>{selected.length ? 'Continue with pre-order' : 'Book without pre-order'}</Text></Pressable>
      </View> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: medeUColors.cream }, list: { flex: 1 }, content: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20 },
  header: { alignItems: 'center', marginBottom: 14 }, title: { color: '#2B1718', fontSize: 32, fontWeight: '700' }, bookingContext: { color: '#40333A', fontSize: 15, lineHeight: 21, marginBottom: 12, padding: 10, borderRadius: 8, backgroundColor: '#F3E8EE' },
  categoryScroller: { marginHorizontal: -16, marginBottom: 12 }, categoryList: { paddingHorizontal: 16, gap: 8 }, categoryButton: { minHeight: 56, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 28, backgroundColor: medeUColors.lightTurquoise }, selectedCategoryButton: { backgroundColor: medeUColors.turquoise }, categoryText: { color: medeUColors.turquoise, fontSize: 16, fontWeight: '700' }, selectedCategoryText: { color: '#FFFFFF' },
  sectionTitle: { color: '#523B50', fontSize: 24, fontWeight: '700', marginBottom: 12 }, grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }, card: { width: '48%', minHeight: 150, padding: 12, justifyContent: 'flex-end', borderRadius: 12, borderWidth: 1, borderColor: '#E3D6DE', overflow: 'hidden' }, dishInfo: { minHeight: 68, justifyContent: 'flex-end', paddingHorizontal: 4, paddingTop: 6 }, dishName: { color: '#2B2530', fontSize: 16, fontWeight: '700' }, price: { color: '#443844', fontSize: 14, fontWeight: '600', marginTop: 4 },
  orderControls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6, marginTop: 8 }, countButton: { width: 34, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: medeUColors.turquoise }, disabled: { opacity: 0.4 }, countText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' }, quantity: { minWidth: 22, textAlign: 'center', color: '#2B2530', fontSize: 16, fontWeight: '700' },
  orderFooter: { gap: 6, paddingHorizontal: 16, paddingTop: 10, paddingBottom: 10, backgroundColor: medeUColors.cream, borderTopWidth: 1, borderTopColor: medeUColors.lightTurquoise }, cutoff: { color: '#6E4318', fontSize: 13, lineHeight: 18, paddingVertical: 4 }, subtotal: { color: '#443844', fontSize: 13 }, total: { color: '#2B2530', fontSize: 17, fontWeight: '700', textAlign: 'right' }, continueButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, borderRadius: 8, backgroundColor: medeUColors.turquoise }, continueText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
});
