import AsyncStorage from '@react-native-async-storage/async-storage';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type BookingOrderItem = { name: string; quantity: number; price: number };
export type BookingRecord = {
  id: string;
  date: string;
  time: string;
  guests: number;
  table: number;
  customer: { name: string; phone: string };
  status: BookingStatus;
  items: BookingOrderItem[];
  createdAt: string;
};

const STORAGE_KEY = 'medeu.bookings.v1';

export async function getBookings(): Promise<BookingRecord[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed as BookingRecord[] : [];
  } catch {
    return [];
  }
}

export async function saveBooking(booking: BookingRecord): Promise<void> {
  const bookings = await getBookings();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...bookings]));
}
