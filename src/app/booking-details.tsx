import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { menuItems } from '../data/menuItems';

export default function BookingDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ date?: string; time?: string; guests?: string; table?: string }>();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const slotTime = new Date(`${params.date ?? ''}T${params.time ?? '00:00'}:00`).getTime();
  const preorderAllowed = Number.isFinite(slotTime) && slotTime - Date.now() >= 2 * 60 * 60 * 1000;
  const selected = menuItems.filter((dish) => quantities[dish.name] > 0).map((dish) => ({ name: dish.name, quantity: quantities[dish.name], price: dish.price }));
  const total = selected.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable style={styles.back} onPress={() => router.back()} accessibilityRole="button"><Text style={styles.backText}>‹  Back</Text></Pressable>
        <Text style={styles.title}>Add a pre-order (optional)</Text>
        <Text style={styles.subtitle}>Choose dishes for {params.date} at {params.time}, or continue without one.</Text>
        {!preorderAllowed ? <Text style={styles.cutoff}>Pre-orders need at least two hours to prepare. You can still request this table without dishes.</Text> : null}
        {menuItems.map((dish) => {
          const quantity = quantities[dish.name] ?? 0;
          return <View key={dish.name} style={styles.row}>
            <Image source={dish.photo} style={styles.photo} />
            <View style={styles.info}><Text style={styles.name}>{dish.name}</Text><Text style={styles.price}>{dish.price.toLocaleString('en-US')} UZS</Text>{quantity > 0 ? <Text style={styles.subtotal}>Subtotal: {(dish.price * quantity).toLocaleString('en-US')} UZS</Text> : null}</View>
            <View style={styles.controls}>
              <Pressable style={styles.countButton} onPress={() => setQuantities((current) => ({ ...current, [dish.name]: Math.max(0, (current[dish.name] ?? 0) - 1) }))} accessibilityLabel={`Remove ${dish.name}`} accessibilityRole="button"><Text style={styles.countText}>−</Text></Pressable>
              <Text style={styles.quantity}>{quantity}</Text>
              <Pressable disabled={!preorderAllowed} style={[styles.countButton, !preorderAllowed && styles.disabled]} onPress={() => setQuantities((current) => ({ ...current, [dish.name]: (current[dish.name] ?? 0) + 1 }))} accessibilityLabel={`Add ${dish.name}`} accessibilityRole="button"><Text style={styles.countText}>+</Text></Pressable>
            </View>
          </View>;
        })}
        <Text style={styles.total}>Total: {total.toLocaleString('en-US')} UZS</Text>
        <Pressable style={styles.primary} onPress={() => router.push({ pathname: '/booking-submit', params: { ...params, items: JSON.stringify(selected) } })} accessibilityRole="button"><Text style={styles.primaryText}>{selected.length ? 'Continue with pre-order' : 'Continue without pre-order'}</Text></Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' }, content: { padding: 16, gap: 12, paddingBottom: 32 },
  back: { minHeight: 56, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 18, borderRadius: 8, backgroundColor: '#FCE1E4' }, backText: { color: '#C91924', fontSize: 18, fontWeight: '700' },
  title: { color: '#2B1718', fontSize: 24, fontWeight: '700' }, subtitle: { color: '#5C4A4A', fontSize: 16 }, cutoff: { color: '#7A4310', backgroundColor: '#FFF0D9', borderRadius: 8, padding: 12, fontSize: 15, lineHeight: 21 }, subtotal: { color: '#5C4A4A', fontSize: 13, marginTop: 2 }, total: { color: '#2B1718', fontSize: 20, fontWeight: '700', textAlign: 'right' },
  row: { minHeight: 88, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 8, backgroundColor: '#FFFFFF', borderRadius: 10 }, photo: { width: 64, height: 64, borderRadius: 8 }, info: { flex: 1 }, name: { fontSize: 16, fontWeight: '700', color: '#2B1718' }, price: { fontSize: 14, color: '#5C4A4A', marginTop: 4 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 6 }, countButton: { width: 40, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 7, backgroundColor: '#C91924' }, disabled: { opacity: 0.4 }, countText: { color: '#FFFFFF', fontSize: 23, fontWeight: '700' }, quantity: { minWidth: 20, textAlign: 'center', color: '#2B1718', fontSize: 16, fontWeight: '700' },
  primary: { minHeight: 56, alignItems: 'center', justifyContent: 'center', padding: 12, backgroundColor: '#C91924', borderRadius: 8 }, primaryText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
});
