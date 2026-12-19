import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { findFreeTable } from '../data/tables';
import { setActiveBookingDraft } from '../data/bookings';
import { clearMenuOrderDraft } from '../data/menuOrderDraft';
import { medeUColors } from '@/theme/colors';

export default function AvailabilityScreen() {
  const router = useRouter();
  const { date = '', time = '', guests = '1' } = useLocalSearchParams<{ date?: string; time?: string; guests?: string }>();
  const count = Number(guests);
  const table = findFreeTable(count, date, time);

  async function continueToMenu() {
    await clearMenuOrderDraft();
    await setActiveBookingDraft(true);
    router.push({ pathname: '/(tabs)/menu', params: { bookingFlow: 'true', date, time, guests, table: String(table?.number ?? ''), items: '{}' } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <Pressable style={styles.button} onPress={() => router.back()} accessibilityRole="button"><Text style={styles.buttonText}>‹  Back</Text></Pressable>
      <View style={styles.content}>
        <Text style={styles.title}>{table ? 'A table is available' : 'No table available'}</Text>
        <Text style={styles.detail}>{date} at {time} · {count} {count === 1 ? 'guest' : 'guests'}</Text>
        {table ? <>
          <Text style={styles.detail}>Table {table.number} seats up to {table.spots}.</Text>
          <Pressable style={[styles.button, { alignSelf: 'center' }]} onPress={continueToMenu} accessibilityRole="button"><Text style={styles.buttonText}>Choose dishes in Menu</Text></Pressable>
        </> : <>
          <Text style={styles.detail}>No table has enough seats at this time. Choose another time or reduce the guest count.</Text>
          <Pressable style={[styles.button, { alignSelf: 'center' }]} onPress={() => router.back()} accessibilityRole="button"><Text style={styles.buttonText}>Choose another time</Text></Pressable>
        </>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, backgroundColor: medeUColors.cream },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  title: { color: '#2B1718', fontSize: 26, fontWeight: '700', textAlign: 'center' },
  detail: { color: '#5C4A4A', fontSize: 18, textAlign: 'center' },
  button: { minHeight: 56, minWidth: 110, alignSelf: 'flex-start', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, borderRadius: 8, backgroundColor: medeUColors.turquoise },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});
