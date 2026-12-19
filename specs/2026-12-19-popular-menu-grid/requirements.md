# Requirements — Phase 3: Show the Popular menu grid

## Purpose

Replace the Menu placeholder with the first visible menu screen. Home's Menu
button and the Menu tab open the same route. This phase shows the Popular grid;
category tabs and filtering arrive in Phase 4.

## Context

- Follow the Menu sketch at
  `docs/wireframes/8F32399D-1C5A-46D0-A940-C5FC84A41BA8_1.jpeg`.
- Use the Phase 2 `menuItems` and `popularDishNames` data. Dish photos are not
  displayed in the customer menu.
- The app uses Expo Router tabs, React Native, and `StyleSheet`; add no
  dependency.
- Dish cards do not navigate until the later Dish details phase.

## In scope

- Replace the Menu tab placeholder with a Medeu-branded Menu screen.
- Open the same Menu screen from the Home Menu button and the Menu tab.
- Show the curated Popular selection as a vertically scrolling, two-column
  grid of at least eight dishes.
- Show each card's name and price in UZS on a light pastel background; do not
  render dish photography in the customer UI.
- Keep the Home, Menu, and My Bookings bottom tab bar visible while scrolling.
- Keep dish cards non-navigating in this phase.

## Out of scope

- Category tabs or filtering; these are Phase 4.
- Dish details or dish card navigation.
- Menu data or photos beyond those prepared in Phase 2.
- Booking or pre-order behavior.
- New dependencies.

## Decisions

- Popular is the initial and only menu selection shown in this phase.
- Display all dishes in `popularDishNames`, which contains at least eight items.
- Use light pastel backgrounds for the cards and omit dish photos.
- Use the existing tab route so both entry points show the same Menu screen.
