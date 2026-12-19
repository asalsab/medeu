import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const colors = { red: '#C91924', ink: '#2B1718', pink: '#FCE1E4', cream: '#FFF9F5', orange: '#A64B00' };

export default function HomeScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.welcome}>Welcome</Text>
      <Image source={require('@/assets/images/medeu-logo.jpg')} contentFit="contain" style={styles.logo} accessibilityLabel="Medeu, Kazakh dish" />
      <Text style={styles.hours}>Daily 9:30–23:00</Text>
      <View style={styles.specials}>
        <Text style={styles.specialsTitle}>Specials</Text>
        <View style={styles.banner}>
          <Image source={require('@/assets/images/breakfast-special.jpg')} contentFit="cover" style={StyleSheet.absoluteFill} accessibilityLabel="Traditional Kazakh breakfast with baursak and bread" />
          <Text style={styles.bannerLabel}>Breakfast</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <Link href="/(tabs)/menu" asChild>
          <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]} accessibilityRole="button">
            <Text style={styles.buttonText}>Menu</Text>
          </Pressable>
        </Link>
        <Link href="/booking" asChild>
          <Pressable style={({ pressed }) => [styles.button, styles.bookingButton, pressed && styles.pressed]} accessibilityRole="button">
            <Text style={[styles.buttonText, styles.bookingText]}>Booking</Text>
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 22, paddingBottom: 24, gap: 16 },
  welcome: { color: colors.ink, fontSize: 32, fontWeight: '700', textAlign: 'center' },
  logo: { width: '100%', height: 130, borderRadius: 8 },
  hours: { color: colors.ink, fontSize: 20, fontWeight: '600', textAlign: 'center' },
  specials: { width: '100%', gap: 8 },
  specialsTitle: { color: colors.red, fontSize: 28, fontWeight: '700' },
  banner: { width: '100%', height: 190, justifyContent: 'flex-end', overflow: 'hidden', borderRadius: 10, backgroundColor: colors.pink },
  bannerLabel: { color: '#FFFFFF', fontSize: 28, fontWeight: '700', padding: 14, textShadowColor: '#321710', textShadowRadius: 5, textShadowOffset: { width: 1, height: 1 } },
  actions: { width: '100%', flexDirection: 'row', gap: 12 },
  button: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: colors.pink, borderWidth: 2, borderColor: colors.red },
  bookingButton: { backgroundColor: colors.red },
  buttonText: { color: colors.red, fontSize: 18, fontWeight: '700' },
  bookingText: { color: '#FFFFFF' },
  pressed: { opacity: 0.75 },
});
