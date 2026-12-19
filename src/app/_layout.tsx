import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="booking" options={{ headerShown: false }} />
      <Stack.Screen name="availability" options={{ headerShown: false }} />
      <Stack.Screen name="booking-details" options={{ headerShown: false }} />
      <Stack.Screen name="booking-submit" options={{ headerShown: false }} />
      <Stack.Screen name="request-sent" options={{ headerShown: false }} />
      <Stack.Screen name="dish-details" options={{ headerShown: false }} />
    </Stack>
  );
}
