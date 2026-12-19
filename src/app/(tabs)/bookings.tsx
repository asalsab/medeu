import { StyleSheet, Text, View } from 'react-native';

export default function MyBookingsScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>My Bookings</Text>
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF9F5' }, title: { color: '#2B1718', fontSize: 28, fontWeight: '700' } });
