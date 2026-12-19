export type RestaurantTable = { number: number; spots: number; busySlots: string[] };

export const restaurantTables: RestaurantTable[] = [
  { number: 1, spots: 2, busySlots: [] },
  { number: 2, spots: 2, busySlots: ['19:00'] },
  { number: 3, spots: 4, busySlots: ['18:00', '19:00'] },
  { number: 4, spots: 4, busySlots: [] },
  { number: 5, spots: 6, busySlots: ['20:00'] },
  { number: 6, spots: 8, busySlots: [] },
];

export function findFreeTable(guests: number, time: string) {
  return restaurantTables.find((table) => table.spots >= guests && !table.busySlots.includes(time));
}
