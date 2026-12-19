import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import { MENU_CATEGORIES, menuItems, popularDishNames, type MenuCategory } from '@/data/menuItems';

const popularDishNameSet = new Set<string>(popularDishNames);
const popularDishes = menuItems.filter((dish) => popularDishNameSet.has(dish.name));

function formatPrice(price: number) {
  return `${price.toLocaleString('en-US').replace(/,/g, ' ')} UZS`;
}

export default function MenuScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Popular');
  const visibleDishes =
    selectedCategory === 'Popular'
      ? popularDishes
      : menuItems.filter((dish) => dish.category === selectedCategory);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/medeu-logo.jpg')}
            contentFit="contain"
            style={styles.logo}
            accessibilityLabel="Medeu, Kazakh dish"
          />
          <Text style={styles.title}>Menu</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroller}
          contentContainerStyle={styles.categoryList}>
          {MENU_CATEGORIES.map((category) => {
            const selected = selectedCategory === category;
            return (
              <Pressable
                key={category}
                style={[styles.categoryButton, selected && styles.selectedCategoryButton]}
                onPress={() => setSelectedCategory(category)}
                accessibilityRole="tab"
                accessibilityState={{ selected }}>
                <Text style={[styles.categoryText, selected && styles.selectedCategoryText]}>
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>{selectedCategory}</Text>
        <View style={styles.grid}>
          {visibleDishes.map((dish) => (
            <Pressable
              key={dish.name}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              onPress={() => router.push({ pathname: '/dish-details', params: { dishName: dish.name } })}
              accessibilityRole="button"
              accessibilityLabel={`View details for ${dish.name}`}>
              <Image source={dish.photo} contentFit="cover" style={styles.photo} />
              <Text style={styles.dishName}>{dish.name}</Text>
              <Text style={styles.price}>{formatPrice(dish.price)}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' },
  content: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 18 },
  logo: { width: 112, height: 64 },
  title: { color: '#2B1718', fontSize: 32, fontWeight: '700' },
  categoryScroller: { marginHorizontal: -16, marginBottom: 12 },
  categoryList: { paddingHorizontal: 16, gap: 8 },
  categoryButton: { minHeight: 56, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 28, backgroundColor: '#FCE1E4' },
  selectedCategoryButton: { backgroundColor: '#C91924' },
  categoryText: { color: '#7A1720', fontSize: 16, fontWeight: '700' },
  selectedCategoryText: { color: '#FFFFFF' },
  sectionTitle: { color: '#C91924', fontSize: 24, fontWeight: '700', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 14 },
  card: { width: '48%', padding: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E8DCDD', backgroundColor: '#FFFFFF' },
  cardPressed: { opacity: 0.75 },
  photo: { width: '100%', height: 126, borderRadius: 7, backgroundColor: '#FCE1E4' },
  dishName: { color: '#2B1718', fontSize: 16, fontWeight: '700', marginTop: 8 },
  price: { color: '#5C4A4A', fontSize: 14, fontWeight: '600', marginTop: 4 },
});
