import { Tabs } from 'expo-router';

const pink = '#FCE1E4';
const red = '#C91924';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: red,
        tabBarInactiveTintColor: '#5C4A4A',
        tabBarStyle: { backgroundColor: '#FFF9F5', borderTopColor: pink, height: 64, paddingTop: 6 },
        tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarAccessibilityLabel: 'Home tab' }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarAccessibilityLabel: 'Menu tab' }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarAccessibilityLabel: 'My Bookings tab' }} />
    </Tabs>
  );
}
