import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { saveBooking, setActiveBookingDraft, type BookingOrderItem } from '../data/bookings';
import { clearMenuOrderDraft } from '../data/menuOrderDraft';
import { medeUColors } from '@/theme/colors';

export default function BookingSubmitScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ date?: string; time?: string; guests?: string; table?: string; items?: string }>();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  async function submit() {
    if (!name.trim() || phone.replace(/\D/g, '').length < 7) { setError('Enter your name and a valid phone number.'); return; }
    setSaving(true);
    setError('');
    try {
      let items: BookingOrderItem[] = [];
      try {
        const parsed: unknown = JSON.parse(params.items ?? '[]');
        if (Array.isArray(parsed)) items = parsed as BookingOrderItem[];
      } catch { items = []; }
      await saveBooking({
        id: `${Date.now()}`,
        date: params.date ?? '',
        time: params.time ?? '',
        guests: Number(params.guests ?? 1),
        table: Number(params.table ?? 0),
        customer: { name: name.trim(), phone: phone.trim() },
        status: 'confirmed',
        items,
        createdAt: new Date().toISOString(),
      });
      await clearMenuOrderDraft();
      await setActiveBookingDraft(false);
      router.push({ pathname: '/request-sent', params: { ...params, name: name.trim(), phone: phone.trim() } });
    } catch {
      setError('We could not save the booking request. Please try again.');
    } finally {
      setSaving(false);
    }
  }
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <View style={styles.content}>
      <Pressable style={styles.back} onPress={() => router.back()} accessibilityRole="button"><Text style={styles.backText}>‹  Back</Text></Pressable>
      <Text style={styles.title}>Your contact details</Text>
      <Text style={styles.subtitle}>{params.date} at {params.time} · {params.guests} guests · Table {params.table}</Text>
      <TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor="#746875" selectionColor={medeUColors.turquoise} style={styles.input} accessibilityLabel="Full name" />
      <TextInput value={phone} onChangeText={setPhone} placeholder="Phone number" placeholderTextColor="#746875" selectionColor={medeUColors.turquoise} keyboardType="phone-pad" style={styles.input} accessibilityLabel="Phone number" />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.primary} onPress={submit} disabled={saving} accessibilityRole="button"><Text style={styles.primaryText}>{saving ? 'Saving…' : 'Send booking request'}</Text></Pressable>
    </View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({ screen: { flex: 1, padding: 20, backgroundColor: medeUColors.cream }, content: { flex: 1, justifyContent: 'center', gap: 14 }, back: { minHeight: 56, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 18, backgroundColor: medeUColors.lightTurquoise, borderRadius: 8 }, backText: { color: medeUColors.turquoise, fontSize: 18, fontWeight: '700' }, title: { color: medeUColors.ink, fontSize: 27, fontWeight: '700' }, subtitle: { color: medeUColors.mutedInk, fontSize: 16 }, input: { minHeight: 56, borderWidth: 1, borderColor: '#8A7373', borderRadius: 8, paddingHorizontal: 14, backgroundColor: '#FFFFFF', color: '#2B2530', fontSize: 18 }, error: { color: '#A01620', fontSize: 15 }, primary: { minHeight: 56, alignItems: 'center', justifyContent: 'center', backgroundColor: medeUColors.turquoise, borderRadius: 8 }, primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' } });
