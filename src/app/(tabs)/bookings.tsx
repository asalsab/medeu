import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { getBookings, type BookingRecord } from '../../data/bookings';

function formatPrice(value: number) {
  return `${value.toLocaleString('en-US')} UZS`;
}

export default function MyBookingsScreen() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useFocusEffect(useCallback(() => {
    let active = true;
    setLoading(true);
    getBookings().then((records) => {
      if (active) { setBookings(records); setError(''); }
    }).catch(() => {
      if (active) setError('Bookings could not be loaded. Please reopen this screen.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []));

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>My Bookings</Text>
      {loading ? <Text style={styles.message}>Loading bookings…</Text> : error ? <Text style={styles.error}>{error}</Text> : bookings.length === 0 ? <Text style={styles.message}>No bookings yet</Text> : bookings.map((booking) => {
        const total = booking.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        return <View key={booking.id} style={styles.card}>
          <View style={styles.cardHeading}><Text style={styles.date}>{booking.date} · {booking.time}</Text><Text style={[styles.status, booking.status === 'confirmed' && styles.confirmedStatus, booking.status === 'cancelled' && styles.cancelledStatus]}>{booking.status[0].toUpperCase() + booking.status.slice(1)}</Text></View>
          <Text style={styles.detail}>{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} · Table {booking.table}</Text>
          <Text style={styles.detail}>For {booking.customer.name}</Text>
          {booking.items.length ? <View style={styles.order}>
            <Text style={styles.orderTitle}>Pre-order</Text>
            {booking.items.map((item) => <View key={item.name} style={styles.orderItem}>
              <Text style={styles.detail}>{item.quantity} × {item.name} · {formatPrice(item.price * item.quantity)}</Text>
              <View style={styles.itemMeta}>
                <Text style={styles.itemMetaText}>Preparation: {item.prepTime ?? '—'} min</Text>
                {item.status === 'ordered' ? <Text style={styles.itemStatus}>Ordered</Text> : null}
              </View>
            </View>)}
            <Text style={styles.total}>Total: {formatPrice(total)}</Text>
          </View> : <Text style={styles.detail}>No pre-order</Text>}
        </View>;
      })}
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' }, content: { padding: 20, paddingBottom: 32, gap: 14 }, title: { color: '#2B1718', fontSize: 28, fontWeight: '700' },
  message: { color: '#2B1718', fontSize: 18, textAlign: 'center', marginTop: 36 }, error: { color: '#A01620', fontSize: 16 },
  card: { gap: 8, padding: 16, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0D9D9' }, cardHeading: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, alignItems: 'center' }, date: { flex: 1, color: '#2B1718', fontSize: 18, fontWeight: '700' }, status: { color: '#8A4B00', backgroundColor: '#FFF0D9', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, fontSize: 13, fontWeight: '700' }, confirmedStatus: { color: '#14532D', backgroundColor: '#DCFCE7' }, cancelledStatus: { color: '#991B1B', backgroundColor: '#FEE2E2' }, detail: { color: '#5C4A4A', fontSize: 15, lineHeight: 21 }, order: { gap: 5, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#F0D9D9' }, orderItem: { gap: 3 }, itemMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, itemMetaText: { color: '#526366', fontSize: 13 }, itemStatus: { color: '#006B73', backgroundColor: '#DDEFEA', fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 }, orderTitle: { color: '#2B1718', fontSize: 16, fontWeight: '700' }, total: { color: '#2B1718', fontSize: 17, fontWeight: '700', textAlign: 'right', marginTop: 4 },
});
