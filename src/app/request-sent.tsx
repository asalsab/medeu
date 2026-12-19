import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { medeUColors } from '@/theme/colors';

export default function RequestSentScreen() {
  const router = useRouter();
  const { date = '', time = '' } = useLocalSearchParams<{ date?: string; time?: string }>();
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><View style={styles.content}>
    <Text style={styles.title}>Booking confirmed</Text>
    <Text style={styles.detail}>Your table for {date} at {time} is confirmed.</Text>
    <Pressable style={styles.button} onPress={() => router.replace('/')} accessibilityRole="button"><Text style={styles.buttonText}>Back to Home</Text></Pressable>
  </View></SafeAreaView>;
}
const styles = StyleSheet.create({ screen: { flex: 1, padding: 20, backgroundColor: medeUColors.cream }, content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18 }, title: { color: medeUColors.ink, fontSize: 28, fontWeight: '700', textAlign: 'center' }, detail: { color: medeUColors.mutedInk, fontSize: 18, lineHeight: 26, textAlign: 'center' }, button: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, backgroundColor: medeUColors.turquoise, borderRadius: 8 }, buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' } });
