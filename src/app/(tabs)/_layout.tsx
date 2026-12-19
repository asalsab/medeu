import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { medeUColors } from '@/theme/colors';

const turquoise = medeUColors.turquoise;
const paleTurquoise = medeUColors.lightTurquoise;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: turquoise,
        tabBarInactiveTintColor: medeUColors.mutedInk,
        // Let the navigator include the iPhone home-indicator safe area.
        tabBarStyle: { backgroundColor: medeUColors.cream, borderTopColor: paleTurquoise },
        tabBarLabelStyle: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarAccessibilityLabel: 'Home tab', tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size, lineHeight: size }}>⌂</Text> }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarAccessibilityLabel: 'Menu tab', tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size, lineHeight: size }}>≡</Text> }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarAccessibilityLabel: 'My Bookings tab', tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size, lineHeight: size }}>▦</Text> }} />
    </Tabs>
  );
}
