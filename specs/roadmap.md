# Roadmap

Build one small, reviewable slice at a time, in the guest's order of use:
Home, menu, dish details, booking, optional pre-order, and My Bookings. Follow
the screen sketches in `docs/wireframes/`, including the Menu wireframe at
`docs/wireframes/8F32399D-1C5A-46D0-A940-C5FC84A41BA8_1.jpeg`. Use Medeu
branding throughout. Keep buttons at least 56 React Native layout units high.
Each phase gets its own `plan.md`, `requirements.md`, and `validation.md`
before implementation begins.

## Phase 1 — Finish Home and navigation
- [x] Respect the iPhone safe area so the Welcome title clears the camera cut-out.
- [x] Show the “Special Offers” heading once above the solid pastel banner.
- [x] Give the Menu and Booking actions filled backgrounds and high-contrast
      text. Keep them at least 56 layout units high with 18 pt labels.
- [x] Adjust the tab bar so the full My Bookings label is visible on iPhone.
- [ ] Check the Home screen and tab labels on iPhone and web at common screen sizes.

## Phase 2 — Prepare mock menu data
- [x] Add mock dishes for Popular, Beef, Kazy, Pastries, and Milk drinks.
- [x] Store each dish's name, category, photo, description, UZS price, and
      preparation time in TypeScript data.
- [x] Keep the supplied photo as a local data placeholder for future asset
      replacement; do not render dish photos in the customer UI or add a photo
      service/dependency.

## Phase 3 — Show the Popular menu grid
- [x] Open the Menu tab with Popular selected by default.
- [x] Show Popular dishes in a grid of pastel cards with name and price in UZS;
      dish photos are hidden in the customer UI.
- [x] Keep cards non-navigating in this phase; dish navigation arrives with
      the Dish details screen.

## Phase 4 — Switch menu categories
- [x] Add category tabs for Popular, Beef, Kazy, Pastries, and Milk drinks.
- [x] Show the selected category's dishes in the card grid and make the active
      category clear.
- [x] Keep dish cards non-navigating until Phase 5.

## Phase 5 — Open Dish details
- [x] Tapping a dish card opens its details screen.
- [x] Show the dish name, description, UZS price, and preparation time on a
      pastel card without a dish photo.
- [x] Provide a clear way back to the menu. Add-to-pre-order behavior comes later.

## Phase 6 — Choose a booking slot
- [x] Replace the Booking placeholder with a form for date, time, and guest
      count, following `chooseSlot(date, time, guests)` in the sequence diagram.

## Phase 7 — Check table availability
- [x] Add mock table data with table number and spot count.
- [x] Check whether a table is free at the selected date and time and has enough
      spots for the selected guest count.

## Phase 8 — Handle unavailable times
- [x] Show a clear unavailable message when no suitable table is free.
- [x] Let guests choose another time and check again.
- [x] Continue to pre-order only after a suitable table is found.

## Phase 9 — Add dishes to an optional pre-order
- [x] In an available-table booking flow, let guests add and remove dishes
      using the menu and Dish details screen.
- [x] Keep pre-orders attached to a booking; guests can continue without one.

## Phase 10 — Adjust pre-order quantities and totals
- [x] Let guests change dish quantities.
- [x] Show each selected dish, quantity, subtotal, and total in UZS.

## Phase 11 — Enforce the pre-order cutoff
- [x] Allow a pre-order only when the booking is at least two hours away.
- [x] When there is less than two hours, explain that pre-order is unavailable
      and allow the guest to book without one.

## Phase 12 — Submit and save a booking request
- [x] Collect the guest's name and phone number after slot and optional dish
      selection, as in the wireflow.
- [x] Create a booking with date, time, guest count, customer details, and any
      pre-order. Mark it `confirmed` automatically in the local app.
- [x] Show a booking confirmation message.
- [x] Save the booking and its dish quantities on the device with the approved
      AsyncStorage dependency.

## Phase 13 — Show My Bookings
- [x] Show “No bookings yet” when no saved bookings exist.
- [x] Show the guest's saved bookings and confirmed status, plus pre-ordered
      dishes and quantities when present.

## Phase 14 — Build pre-orders in the regular Menu tab
- [x] After a suitable table is found, open the regular Menu tab with the slot
      and table context instead of a separate pre-order menu screen.
- [x] Show dish quantity controls and live item/total prices in that menu.
- [x] Keep “Book a table” for Dish details without a booking; show “Pre-order”
      within a booking flow and return to the regular menu after adding.
- [x] Hide dish photos in customer screens and use readable pastel card colors.
- [x] Use explicit visible text colors in the Full name and phone fields.

## Phase 15 — Refine the Home and Menu affordances
- [x] Previously used the user-supplied food assortment photo for Home Specials; Phase 19 replaces it with a pastel banner.
- [x] Make the full dish card tappable while keeping pre-order quantity controls independent.
- [x] Add visible icons to the Home, Menu, and My Bookings tabs without adding a dependency.

## Phase 16 — Position dish names and prices
- [x] Align names and UZS prices at the bottom of pastel dish cards and details panels.
- [x] Keep shared placeholder photography hidden; distinct dish photos are deferred until image generation can be run.

## Phase 17 — Compact pre-order controls and back navigation
- [x] Reduce the size of Menu card +/− controls while keeping usable touch areas.
- [x] Make Dish details “Pre-order” turn into an adjustable quantity stepper and retain the count in Menu.
- [x] Return from Dish details with the normal backward navigation transition.

## Phase 18 — Auto-confirm local bookings and refresh Home branding
- [x] Automatically mark submitted bookings as confirmed and update old local requests.
- [x] Remove the restaurant/kitchen connection disclaimer from My Bookings.
- [x] Previously labelled the section “Breakfasts”; Phase 19 changes it to “Special Offers”.
- [x] Use a crisp Medeu wordmark built from text instead of the raster logo.
- [x] Match the selected quantity's size/visibility to the Pre-order action.

## Phase 19 — Kazakh palette and ordered dish details
- [x] Change the Home heading to “Special Offers” and use a same-shape pastel banner.
- [x] Use a cohesive turquoise, pale-turquoise, and gold palette across buttons.
- [x] Show pre-order dish preparation time and “Ordered” status in My Bookings.

## Later (not planned for the MVP)
- Connect the app to restaurant availability and booking services so staff can
  confirm or cancel requests and guests can see the updated status.
- Send confirmed pre-orders and dish quantities to the kitchen.
- Add online payment, reviews, loyalty points, and notifications.
