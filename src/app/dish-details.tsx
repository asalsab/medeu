import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { menuItems } from '@/data/menuItems';
import { saveMenuOrderDraft } from '@/data/menuOrderDraft';
import { medeUColors } from '@/theme/colors';

function formatPrice(price: number) {
  return `${price.toLocaleString('en-US').replace(/,/g, ' ')} UZS`;
}

function readQuantities(value?: string): Record<string, number> {
  try {
    const parsed: unknown = JSON.parse(value ?? '{}');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed as Record<string, number>;
  } catch { /* Use an empty selection if no order is attached to this route. */ }
  return {};
}

export default function DishDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ dishName?: string; bookingFlow?: string; date?: string; time?: string; guests?: string; table?: string; items?: string; category?: string }>();
  const bookingMode = params.bookingFlow === 'true';
  const slotTimestamp = new Date(`${params.date ?? ''}T${params.time ?? '00:00'}:00`).getTime();
  const preorderAllowed = Number.isFinite(slotTimestamp) && slotTimestamp - Date.now() >= 2 * 60 * 60 * 1000;
  const dish = menuItems.find((item) => item.name === params.dishName);
  const [quantity, setQuantity] = useState(() => {
    if (!dish) return 0;
    return readQuantities(params.items)[dish.name] ?? 0;
  });
  const colors = ['#F7E6E8', '#E5F0E5', '#FFF0D8', '#E7EAF7', '#F4E6F4', '#E2F1EF', '#F8EADD', '#E8EDF3'];
  const dishIndex = dish ? menuItems.findIndex((item) => item.name === dish.name) : 0;

  useEffect(() => {
    if (bookingMode && !preorderAllowed) {
      setQuantity(0);
      void saveMenuOrderDraft({});
    }
  }, [bookingMode, preorderAllowed]);

  function changePreorderQuantity(change: number) {
    if (!dish) return;
    const quantities = readQuantities(params.items);
    const nextQuantity = Math.max(0, quantity + change);
    setQuantity(nextQuantity);
    quantities[dish.name] = nextQuantity;
    void saveMenuOrderDraft(quantities);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable style={styles.backButton} onPress={() => router.back()} accessibilityRole="button"><Text style={styles.backText}>‹  Back to Menu</Text></Pressable>
        {dish ? <>
          <View style={[styles.details, { backgroundColor: colors[dishIndex % colors.length] }]}>
            <Text style={styles.name}>{dish.name}</Text>
            <Text style={styles.price}>{formatPrice(dish.price)}</Text>
            <Text style={styles.description}>{dish.description}</Text>
            <Text style={styles.prepTime}>Preparation time: {dish.prepTime} min</Text>
          </View>
          {bookingMode && !preorderAllowed ? <Text style={styles.cutoff}>Pre-orders need at least two hours to prepare. You can still book the table without dishes.</Text> : null}
          {bookingMode ? (quantity > 0 ? <View style={styles.quantityControls}>
            <Pressable hitSlop={8} style={styles.quantityButton} onPress={() => changePreorderQuantity(-1)} accessibilityLabel={`Remove one ${dish.name}`} accessibilityRole="button"><Text style={styles.quantityButtonText}>−</Text></Pressable>
            <Text style={styles.quantityValue} accessibilityLabel={`${quantity} ${dish.name} selected`}>{quantity}</Text>
            <Pressable hitSlop={8} disabled={!preorderAllowed} style={[styles.quantityButton, !preorderAllowed && styles.disabled]} onPress={() => changePreorderQuantity(1)} accessibilityLabel={`Add one ${dish.name}`} accessibilityRole="button"><Text style={styles.quantityButtonText}>+</Text></Pressable>
          </View> : <Pressable disabled={!preorderAllowed} style={[styles.primaryButton, !preorderAllowed && styles.disabled]} onPress={() => changePreorderQuantity(1)} accessibilityRole="button">
            <Text style={styles.primaryText}>{preorderAllowed ? 'Pre-order' : 'Pre-order unavailable'}</Text>
          </Pressable>) : <Pressable style={styles.primaryButton} onPress={() => router.push('/booking')} accessibilityRole="button"><Text style={styles.primaryText}>Book a table</Text></Pressable>}
        </> : <View style={styles.details}><Text style={styles.name}>Dish not found</Text><Text style={styles.description}>This dish is no longer available in the menu.</Text></View>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: medeUColors.cream }, content: { padding: 20, paddingBottom: 32, gap: 18 },
  backButton: { minHeight: 56, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: medeUColors.lightTurquoise }, backText: { color: medeUColors.turquoise, fontSize: 18, fontWeight: '700' },
  details: { gap: 14, padding: 16, minHeight: 270, justifyContent: 'flex-end', borderRadius: 14, borderWidth: 1, borderColor: '#E3D6DE' }, name: { color: '#2B2530', fontSize: 28, fontWeight: '700' }, price: { color: '#523B50', fontSize: 20, fontWeight: '700' }, description: { color: '#352E35', fontSize: 17, lineHeight: 24 }, prepTime: { color: '#443844', fontSize: 16, fontWeight: '600' },
  cutoff: { color: '#6E4318', fontSize: 15, lineHeight: 22 }, primaryButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: medeUColors.turquoise }, disabled: { opacity: 0.4 }, primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  quantityControls: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 10, padding: 8, borderRadius: 10, backgroundColor: medeUColors.lightTurquoise }, quantityButton: { width: 38, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: medeUColors.turquoise }, quantityButtonText: { color: '#FFFFFF', fontSize: 22, fontWeight: '700' }, quantityValue: { minWidth: 32, minHeight: 40, textAlign: 'center', textAlignVertical: 'center', color: '#2B2530', fontSize: 18, fontWeight: '700' },
});
