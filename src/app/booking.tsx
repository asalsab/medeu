import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { medeUColors } from '@/theme/colors';

function getTomorrowDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseSlot(dateText: string, timeText: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeText)) {
    return null;
  }

  const [year, month, day] = dateText.split('-').map(Number);
  const [hours, minutes] = timeText.split(':').map(Number);
  const date = new Date(year, month - 1, day, hours, minutes);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export default function BookingSlotScreen() {
  const router = useRouter();
  const [date, setDate] = useState(getTomorrowDate);
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState('');

  function checkAvailability() {
    const slot = parseSlot(date.trim(), time.trim());
    if (!slot) {
      setError('Enter a valid date as YYYY-MM-DD and time as HH:mm.');
      return;
    }
    if (slot.getTime() <= Date.now()) {
      setError('Choose a future date and time.');
      return;
    }
    if (!Number.isInteger(guests) || guests < 1) {
      setError('Choose at least one guest.');
      return;
    }

    setError('');
    router.push({
      pathname: '/availability',
      params: { date: date.trim(), time: time.trim(), guests: String(guests) },
    });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          onPress={() => router.replace('/')}
          accessibilityRole="button"
          accessibilityLabel="Back to Home">
          <Text pointerEvents="none" style={styles.backText}>‹  Home</Text>
        </Pressable>

        <Text style={styles.title}>Book a table</Text>

        <Text style={styles.label}>Date</Text>
        <TextInput
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD"
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
          style={styles.input}
          accessibilityLabel="Booking date, year month day"
        />

        <Text style={styles.label}>Time</Text>
        <TextInput
          value={time}
          onChangeText={setTime}
          placeholder="HH:mm"
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
          style={styles.input}
          accessibilityLabel="Booking time, hours and minutes"
        />

        <Text style={styles.label}>Guests</Text>
        <View style={styles.guestControls}>
          <Pressable
            style={({ pressed }) => [styles.countButton, pressed && styles.pressed]}
            onPress={() => setGuests((count) => Math.max(1, count - 1))}
            accessibilityRole="button"
            accessibilityLabel="Remove one guest">
            <Text style={styles.countText}>−</Text>
          </Pressable>
          <Text style={styles.guestCount} accessibilityLiveRegion="polite">{guests}</Text>
          <Pressable
            style={({ pressed }) => [styles.countButton, pressed && styles.pressed]}
            onPress={() => setGuests((count) => count + 1)}
            accessibilityRole="button"
            accessibilityLabel="Add one guest">
            <Text style={styles.countText}>+</Text>
          </Pressable>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          onPress={checkAvailability}
          accessibilityRole="button">
          <Text style={styles.primaryText}>Check availability</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: medeUColors.cream },
  content: { padding: 20, paddingBottom: 32, gap: 10 },
  backButton: { minHeight: 56, minWidth: 110, alignSelf: 'flex-start', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: medeUColors.lightTurquoise, marginBottom: 8 },
  backText: { color: medeUColors.turquoise, fontSize: 18, fontWeight: '700' },
  title: { color: medeUColors.ink, fontSize: 28, fontWeight: '700', marginBottom: 8 },
  label: { color: medeUColors.ink, fontSize: 17, fontWeight: '600' },
  input: { minHeight: 56, paddingHorizontal: 14, borderRadius: 8, borderWidth: 1, borderColor: '#8A7373', color: '#2B1718', backgroundColor: '#FFFFFF', fontSize: 18 },
  guestControls: { flexDirection: 'row', alignItems: 'center', gap: 20, marginBottom: 8 },
  countButton: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: medeUColors.turquoise },
  countText: { color: '#FFFFFF', fontSize: 28, fontWeight: '700' },
  guestCount: { minWidth: 32, color: '#2B1718', fontSize: 22, fontWeight: '700', textAlign: 'center' },
  error: { color: '#A01620', fontSize: 15, lineHeight: 21 },
  primaryButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: medeUColors.turquoise, marginTop: 8 },
  primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
