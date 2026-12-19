import AsyncStorage from '@react-native-async-storage/async-storage';
import { menuItems } from './menuItems';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type BookingOrderItem = { name: string; quantity: number; price: number; prepTime?: number; status?: 'ordered' };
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
    let changed = false;
    const updatedBookings = bookings.map((booking) => {
      const status = booking.status === 'requested' ? 'confirmed' : booking.status;
      if (status !== booking.status) changed = true;
      const items = (booking.items ?? []).map((item) => {
        const dish = menuItems.find((menuItem) => menuItem.name === item.name);
        const prepTime = item.prepTime ?? dish?.prepTime;
        const itemStatus = item.status ?? 'ordered';
        if (prepTime !== item.prepTime || itemStatus !== item.status) changed = true;
        return { ...item, ...(prepTime === undefined ? {} : { prepTime }), status: itemStatus };
      });
      return { ...booking, status, items };
    });
    if (changed) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
    }
    return updatedBookings;
  } catch {
    return [];
  }
}

export async function saveBooking(booking: BookingRecord): Promise<void> {
  const bookings = await getBookings();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...bookings]));
}
