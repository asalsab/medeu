export type RestaurantTable = { number: number; spots: number; busySlots: string[] };

export const restaurantTables: RestaurantTable[] = [
  { number: 1, spots: 2, busySlots: [] },
  { number: 2, spots: 2, busySlots: ['2026-12-20|19:00'] },
  { number: 3, spots: 4, busySlots: ['2026-12-20|18:00', '2026-12-20|19:00'] },
  { number: 4, spots: 4, busySlots: [] },
  { number: 5, spots: 6, busySlots: ['2026-12-20|20:00'] },
  { number: 6, spots: 8, busySlots: [] },
];

export function findFreeTable(guests: number, date: string, time: string) {
  const slot = `${date}|${time}`;
  return restaurantTables.find((table) => table.spots >= guests && !table.busySlots.includes(slot));
}
