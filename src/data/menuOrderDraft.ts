import AsyncStorage from '@react-native-async-storage/async-storage';

const DRAFT_ITEMS_KEY = 'medeu.menu-order-draft.v1';

export async function saveMenuOrderDraft(items: Record<string, number>): Promise<void> {
  await AsyncStorage.setItem(DRAFT_ITEMS_KEY, JSON.stringify(items));
}

export async function loadMenuOrderDraft(): Promise<Record<string, number>> {
  const stored = await AsyncStorage.getItem(DRAFT_ITEMS_KEY);
  if (!stored) return {};
  try {
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, number] => typeof entry[1] === 'number' && entry[1] > 0));
  } catch {
    return {};
  }
}

export async function clearMenuOrderDraft(): Promise<void> {
  await AsyncStorage.removeItem(DRAFT_ITEMS_KEY);
}
