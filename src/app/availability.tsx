import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AvailabilityPlaceholderScreen() {
  const router = useRouter();
  const { date, time, guests } = useLocalSearchParams<{ date?: string; time?: string; guests?: string }>();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <Pressable
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        onPress={() => router.back()}
        accessibilityRole="button">
        <Text style={styles.backText}>‹  Back</Text>
      </Pressable>
      <View style={styles.content}>
        <Text style={styles.title}>Availability check coming next</Text>
        <Text style={styles.slot}>{date} at {time}</Text>
        <Text style={styles.slot}>{guests} guests</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, backgroundColor: '#FFF9F5' },
  backButton: { minHeight: 56, minWidth: 100, alignSelf: 'flex-start', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#FCE1E4' },
  backText: { color: '#C91924', fontSize: 18, fontWeight: '700' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  title: { color: '#2B1718', fontSize: 24, fontWeight: '700', textAlign: 'center' },
  slot: { color: '#5C4A4A', fontSize: 18, textAlign: 'center' },
  pressed: { opacity: 0.75 },
});
