import { StyleSheet, Text, View } from 'react-native';

export default function BookingPlaceholderScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.message}>Booking coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#FFF9F5' }, message: { color: '#2B1718', fontSize: 22, fontWeight: '600', textAlign: 'center' } });
