import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookingPlaceholderScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <Pressable
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        onPress={() => router.replace('/')}
        accessibilityRole="button"
        accessibilityLabel="Back to Home">
        <Text pointerEvents="none" style={styles.backText}>‹  Home</Text>
      </Pressable>
      <View style={styles.messageArea}>
        <Text style={styles.message}>Booking coming soon</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, backgroundColor: '#FFF9F5' },
  backButton: { minHeight: 56, minWidth: 110, alignSelf: 'flex-start', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#FCE1E4' },
  backText: { color: '#C91924', fontSize: 18, fontWeight: '700' },
  messageArea: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  message: { color: '#2B1718', fontSize: 22, fontWeight: '600', textAlign: 'center' },
  pressed: { opacity: 0.75 },
});
