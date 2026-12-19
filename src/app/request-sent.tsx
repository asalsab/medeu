import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RequestSentScreen() {
  const router = useRouter();
  const { date = '', time = '' } = useLocalSearchParams<{ date?: string; time?: string }>();
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><View style={styles.content}>
    <Text style={styles.title}>Booking request sent</Text>
    <Text style={styles.detail}>Your request for {date} at {time} is waiting for the restaurant. It is not confirmed yet.</Text>
    <Pressable style={styles.button} onPress={() => router.replace('/')} accessibilityRole="button"><Text style={styles.buttonText}>Back to Home</Text></Pressable>
  </View></SafeAreaView>;
}
const styles = StyleSheet.create({ screen: { flex: 1, padding: 20, backgroundColor: '#FFF9F5' }, content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18 }, title: { color: '#2B1718', fontSize: 28, fontWeight: '700', textAlign: 'center' }, detail: { color: '#5C4A4A', fontSize: 18, lineHeight: 26, textAlign: 'center' }, button: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, backgroundColor: '#C91924', borderRadius: 8 }, buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' } });
