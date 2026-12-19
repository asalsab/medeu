# Roadmap

Build one small, reviewable slice at a time. The sequence follows the guest
flow in `docs/wireframes/IMG_1446.jpeg` and the availability, dish selection,
booking, and pre-order messages in `docs/uml/IMG_1445.jpeg`. The class model is
in `docs/uml/IMG_1444.jpeg`. Use Medeu branding throughout. Keep every button
at least 56 React Native layout units high.

## Phase 1 — Home and navigation
- [ ] Remove the Expo template example with `npm run reset-project`.
- [ ] Add Home, Menu, and My Bookings tabs.
- [ ] Build the Medeu home screen with restaurant photo, opening hours,
      “Book a table” and “View menu” actions.

## Phase 2 — Menu list
- [ ] Add mock `MenuItem` data with category, name, photo, description, price
      in UZS, and preparation time in minutes.
- [ ] Show menu items grouped by category with photo, name, and UZS price.
- [ ] Allow guests to move between categories and open a dish.

## Phase 3 — Dish details
- [ ] Show a selected dish's photo, name, description, price, and preparation
      time.
- [ ] Provide a clear action to add the dish to a pre-order and return to the
      menu.

## Phase 4 — Booking slot and availability
- [ ] Add a booking form for date, time, and guest count, following
      `chooseSlot(date, time, guests)` in the sequence diagram.
- [ ] Add mock `Table` data with table number and spot count.
- [ ] Check availability for the chosen date and time, considering whether a
      table has enough spots for the guest count.

## Phase 5 — No-table path
- [ ] Show a clear unavailable message when no suitable table is free.
- [ ] Let the guest return to choose another time and check again.
- [ ] Continue to dish selection only after a suitable table is found.

## Phase 6 — Optional pre-order
- [ ] Show menu and dish details in the available-table booking flow.
- [ ] Let the guest add or remove dishes and adjust quantities.
- [ ] Show each dish, quantity, subtotal, and total in UZS.
- [ ] Allow guests to continue without dishes; a pre-order cannot exist without
      a booking.
- [ ] Enforce the two-hour minimum before the booking. If there is less than
      two hours, explain that pre-order is unavailable and allow booking
      without one.

## Phase 7 — Contact and submit booking
- [ ] Collect the guest's name and phone number after slot and optional dish
      selection, as in the wireflow.
- [ ] Create one booking containing date, time, guest count, customer details,
      and the optional pre-order.
- [ ] Set status to `requested` on submission and show a waiting-for-restaurant
      confirmation screen. Do not label a request as confirmed.
- [ ] Save the booking on the device with the approved AsyncStorage dependency,
      so it remains available after closing and reopening the app.
- [ ] Keep pre-order dish quantities attached to that booking. Restaurant
      confirmation and delivery to a kitchen system require staff-side support
      that is outside this MVP.

## Phase 8 — My Bookings
- [ ] Load saved booking details from AsyncStorage and show requested,
      confirmed, or cancelled status in My Bookings.
- [ ] Show pre-ordered dishes and quantities when the booking has a pre-order.
- [ ] Keep the screen honest about the no-server MVP: a newly submitted
      request cannot be confirmed or cancelled by restaurant staff in this app.

## Later (not planned for the MVP)
- Connect the app to restaurant availability and booking services so staff can
  confirm or cancel requests and the guest can see the updated status.
- Send confirmed pre-orders and dish quantities to the kitchen.
- Add online payment, reviews, loyalty points, and notifications.
