import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { menuItems } from '@/data/menuItems';

function formatPrice(price: number) {
  return `${price.toLocaleString('en-US').replace(/,/g, ' ')} UZS`;
}

export default function DishDetailsScreen() {
  const router = useRouter();
  const { dishName } = useLocalSearchParams<{ dishName?: string }>();
  const dish = menuItems.find((item) => item.name === dishName);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          onPress={() => router.replace('/(tabs)/menu')}
          accessibilityRole="button">
          <Text style={styles.backText}>‹  Back to Menu</Text>
        </Pressable>

        {dish ? (
          <View style={styles.details}>
            <Image source={dish.photo} contentFit="cover" style={styles.photo} />
            <Text style={styles.name}>{dish.name}</Text>
            <Text style={styles.price}>{formatPrice(dish.price)}</Text>
            <Text style={styles.description}>{dish.description}</Text>
            <Text style={styles.prepTime}>Preparation time: {dish.prepTime} min</Text>
          </View>
        ) : (
          <View style={styles.details}>
            <Text style={styles.name}>Dish not found</Text>
            <Text style={styles.description}>This dish is no longer available in the menu.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' },
  content: { padding: 20, paddingBottom: 32 },
  backButton: { minHeight: 56, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#FCE1E4' },
  backText: { color: '#C91924', fontSize: 18, fontWeight: '700' },
  details: { gap: 12, marginTop: 20 },
  photo: { width: '100%', height: 280, borderRadius: 12, backgroundColor: '#FCE1E4' },
  name: { color: '#2B1718', fontSize: 28, fontWeight: '700' },
  price: { color: '#C91924', fontSize: 20, fontWeight: '700' },
  description: { color: '#2B1718', fontSize: 17, lineHeight: 24 },
  prepTime: { color: '#5C4A4A', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.75 },
});
