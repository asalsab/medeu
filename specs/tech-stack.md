# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and keep the app code understandable. |
| Framework | React Native with Expo | One app for Android and iPhone. |
| Navigation | Expo Router (file-based routes and tabs) | Already included in the Expo project. |
| Data | Mock TypeScript data | Menu, tables, and availability are sample data in the first version; there is no server. |
| Saving bookings | `@react-native-async-storage/async-storage` for persistent device-local data; no server sync | The owner approved this dependency. It stores the guest's bookings between app launches, but does not send them to restaurant staff. |
| Styling | React Native `StyleSheet` | Uses the existing framework without another styling library. |
| Accessibility and branding | Medeu pink, red, and warm neutral colors; high contrast; readable text; controls at least 56 layout units high | Reflects the wireframes and makes the main actions easier for older guests to use. |

## Data model

The model follows `docs/uml/IMG_1444.jpeg`. Keep the following types small and
use plain fields and functions:

- **Customer**: `name: string`, `phone: string`; makes bookings.
- **Booking**: `date: Date`, `time: string`, `guests: number`,
  `status: BookingStatus`; belongs to one customer and reserves one table.
  A booking may have one pre-order. A newly submitted booking has status
  `confirmed` automatically in the local prototype; the app does not contact
  restaurant staff.
- **BookingStatus**: `requested | confirmed | cancelled`.
- **Table**: `number: number`, `spots: number`; `isFree(date, time): boolean`.
- **PreOrder**: contains one or more order items; `total(): number` and
  `cookStartTime(): string`. It belongs to one booking, and is optional. An
  order item list contains each chosen dish and its quantity.
- **OrderItem**: `quantity: number`; refers to one menu item;
  `subtotal(): number`.
- **MenuItem**: `name: string`, `category: string`, `price: number` in UZS,
  `prepTime: number` in minutes, plus `photo` and `description` for the menu
  and dish details screens.

The UML does not show persistent identifiers or a table booking duration.
Add an identifier only if the implementation needs it to distinguish local
records. Table availability uses the simple date/time check shown in the
diagram; do not invent a duration or capacity rule beyond the `spots` field.

## Running the app
- `npx expo start`, then scan the QR code with Expo Go, or press `w` to open
  the app in a web browser.

## What we are not using
- No backend server or database in the first version.
- AsyncStorage is approved for local booking persistence; it is not a shared
  restaurant booking system and does not provide staff confirmation.
- No online payment, authentication, analytics, push/SMS service, or staff
  console.
- No additional library unless it is listed here or approved before use.
- No remote menu service; sample photos and menu content are bundled with the
  app.
