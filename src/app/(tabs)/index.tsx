import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { medeUColors } from '@/theme/colors';

const colors = medeUColors;

export default function HomeScreen() {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const compact = height < 760;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={[styles.content, compact && styles.compactContent]}>
        <Text style={styles.welcome}>Welcome</Text>
        <View style={[styles.brand, compact && styles.compactBrand]} accessible accessibilityLabel="Medeu, Kazakh dish">
          <Text style={styles.brandName}>Medeu</Text>
          <Text style={styles.brandSubtitle}>kazakh dish</Text>
        </View>
        <Text style={styles.hours}>Daily 9:30–23:00</Text>
        <View style={styles.specials}>
          <Text style={styles.specialsTitle}>Special Offers</Text>
          <View style={[styles.banner, compact && styles.compactBanner]} accessible accessibilityLabel="Pastel turquoise Special Offers banner" />
        </View>
        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [styles.button, styles.menuButton, pressed && styles.pressed]}
            onPress={() => router.navigate('/(tabs)/menu')}
            accessibilityRole="button"
            accessibilityLabel="Open Menu tab">
            <Text pointerEvents="none" style={styles.buttonText}>Menu</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.button, styles.bookingButton, pressed && styles.pressed]}
            onPress={() => router.push('/booking')}
            accessibilityRole="button"
            accessibilityLabel="Open Booking screen">
            <Text pointerEvents="none" style={[styles.buttonText, styles.bookingButtonText]}>Booking</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24, gap: 16 },
  compactContent: { paddingTop: 8, paddingBottom: 16, gap: 12 },
  welcome: { color: colors.ink, fontSize: 32, fontWeight: '700', textAlign: 'center' },
  brand: { width: '100%', height: 130, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: colors.paleGold, borderWidth: 1, borderColor: colors.gold },
  compactBrand: { height: 100 },
  brandName: { color: colors.turquoise, fontFamily: 'serif', fontSize: 56, lineHeight: 64, fontWeight: '700', letterSpacing: 1 },
  brandSubtitle: { color: colors.mutedInk, fontFamily: 'serif', fontSize: 17, letterSpacing: 3, marginTop: -4 },
  hours: { color: colors.ink, fontSize: 20, fontWeight: '600', textAlign: 'center' },
  specials: { width: '100%', gap: 8 },
  specialsTitle: { color: colors.turquoise, fontSize: 28, fontWeight: '700' },
  banner: { width: '100%', height: 190, borderRadius: 10, backgroundColor: colors.paleTurquoise },
  compactBanner: { height: 145 },
  actions: { width: '100%', flexDirection: 'row', gap: 12 },
  button: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  menuButton: { backgroundColor: colors.turquoise },
  bookingButton: { backgroundColor: colors.gold },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  bookingButtonText: { color: colors.ink },
  pressed: { opacity: 0.75 },
});
