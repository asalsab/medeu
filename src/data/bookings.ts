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
const ACTIVE_BOOKING_DRAFT_KEY = 'medeu.active-booking-draft.v1';

export async function setActiveBookingDraft(active: boolean): Promise<void> {
  if (active) await AsyncStorage.setItem(ACTIVE_BOOKING_DRAFT_KEY, 'true');
  else await AsyncStorage.removeItem(ACTIVE_BOOKING_DRAFT_KEY);
}

export async function hasActiveBookingDraft(): Promise<boolean> {
  return (await AsyncStorage.getItem(ACTIVE_BOOKING_DRAFT_KEY)) === 'true';
}

export async function getBookings(): Promise<BookingRecord[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    const bookings = parsed as BookingRecord[];
    const autoConfirmed = bookings.map((booking) => booking.status === 'requested'
      ? { ...booking, status: 'confirmed' as const }
      : booking);
    if (autoConfirmed.some((booking, index) => booking.status !== bookings[index].status)) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(autoConfirmed));
    }
    return autoConfirmed;
  } catch {
    return [];
  }
}

export async function saveBooking(booking: BookingRecord): Promise<void> {
  const bookings = await getBookings();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...bookings]));
}
