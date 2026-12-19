import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { menuItems } from '@/data/menuItems';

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
  const colors = ['#F7E6E8', '#E5F0E5', '#FFF0D8', '#E7EAF7', '#F4E6F4', '#E2F1EF', '#F8EADD', '#E8EDF3'];
  const dishIndex = dish ? menuItems.findIndex((item) => item.name === dish.name) : 0;

  function addDishToPreorder() {
    if (!dish) return;
    const quantities = readQuantities(params.items);
    quantities[dish.name] = (quantities[dish.name] ?? 0) + 1;
    router.replace({ pathname: '/(tabs)/menu', params: {
      bookingFlow: 'true', date: params.date ?? '', time: params.time ?? '', guests: params.guests ?? '', table: params.table ?? '',
      items: JSON.stringify(quantities), category: params.category ?? 'Popular',
    } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable style={styles.backButton} onPress={() => router.replace({ pathname: '/(tabs)/menu', params: bookingMode ? params : {} })} accessibilityRole="button"><Text style={styles.backText}>‹  Back to Menu</Text></Pressable>
        {dish ? <>
          <View style={[styles.details, { backgroundColor: colors[dishIndex % colors.length] }]}>
            <Text style={styles.name}>{dish.name}</Text>
            <Text style={styles.price}>{formatPrice(dish.price)}</Text>
            <Text style={styles.description}>{dish.description}</Text>
            <Text style={styles.prepTime}>Preparation time: {dish.prepTime} min</Text>
          </View>
          {bookingMode && !preorderAllowed ? <Text style={styles.cutoff}>Pre-orders need at least two hours to prepare. You can still book the table without dishes.</Text> : null}
          <Pressable disabled={bookingMode && !preorderAllowed} style={[styles.primaryButton, bookingMode && !preorderAllowed && styles.disabled]} onPress={bookingMode ? addDishToPreorder : () => router.push('/booking')} accessibilityRole="button">
            <Text style={styles.primaryText}>{bookingMode ? (preorderAllowed ? 'Pre-order' : 'Pre-order unavailable') : 'Book a table'}</Text>
          </Pressable>
        </> : <View style={styles.details}><Text style={styles.name}>Dish not found</Text><Text style={styles.description}>This dish is no longer available in the menu.</Text></View>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' }, content: { padding: 20, paddingBottom: 32, gap: 18 },
  backButton: { minHeight: 56, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#F0E4EA' }, backText: { color: '#523B50', fontSize: 18, fontWeight: '700' },
  details: { gap: 14, padding: 16, minHeight: 270, justifyContent: 'flex-end', borderRadius: 14, borderWidth: 1, borderColor: '#E3D6DE' }, name: { color: '#2B2530', fontSize: 28, fontWeight: '700' }, price: { color: '#523B50', fontSize: 20, fontWeight: '700' }, description: { color: '#352E35', fontSize: 17, lineHeight: 24 }, prepTime: { color: '#443844', fontSize: 16, fontWeight: '600' },
  cutoff: { color: '#6E4318', fontSize: 15, lineHeight: 22 }, primaryButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#65465E' }, disabled: { opacity: 0.4 }, primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});
