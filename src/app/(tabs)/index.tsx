import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const colors = { red: '#C91924', ink: '#2B1718', pink: '#FCE1E4', cream: '#FFF9F5', orange: '#A64B00' };

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.welcome}>Welcome</Text>
        <Image
          source={require('@/assets/images/medeu-logo.jpg')}
          contentFit="contain"
          style={styles.logo}
          accessibilityLabel="Medeu, Kazakh dish"
        />
        <Text style={styles.hours}>Daily 9:30–23:00</Text>
        <View style={styles.specials}>
          <Text style={styles.specialsTitle}>Specials</Text>
          <Image
            source={require('@/assets/images/breakfast-special.jpg')}
            contentFit="cover"
            style={styles.banner}
            accessibilityLabel="Breakfast: traditional Kazakh bread and baursak"
          />
        </View>
        <View style={styles.actions}>
          <Link href="/(tabs)/menu" asChild>
            <Pressable
              style={({ pressed }) => [styles.button, styles.menuButton, pressed && styles.pressed]}
              accessibilityRole="button">
              <Text style={styles.buttonText}>Menu</Text>
            </Pressable>
          </Link>
          <Link href="/booking" asChild>
            <Pressable
              style={({ pressed }) => [styles.button, styles.bookingButton, pressed && styles.pressed]}
              accessibilityRole="button">
              <Text style={styles.buttonText}>Booking</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24, gap: 16 },
  welcome: { color: colors.ink, fontSize: 32, fontWeight: '700', textAlign: 'center' },
  logo: { width: '100%', height: 130, borderRadius: 8 },
  hours: { color: colors.ink, fontSize: 20, fontWeight: '600', textAlign: 'center' },
  specials: { width: '100%', gap: 8 },
  specialsTitle: { color: colors.red, fontSize: 28, fontWeight: '700' },
  banner: { width: '100%', height: 190, borderRadius: 10, backgroundColor: colors.pink },
  actions: { width: '100%', flexDirection: 'row', gap: 12 },
  button: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  menuButton: { backgroundColor: colors.red },
  bookingButton: { backgroundColor: colors.orange },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
