# Requirements — Phase 5: Open Dish details

## Purpose

Let a guest open a dish from the menu grid and review its information. Adding a
dish to a pre-order remains in a later phase.

## Context

- Use dish information from the local Phase 2 menu catalog. The customer UI uses a pastel color card and does not show dish photography.
- Follow the dish details wireframe in `docs/wireframes/517D7054-4A98-4171-B24E-430CAAA529C5_1.jpeg`.
- Keep the menu categories and tab navigation from Phases 3 and 4.
- Use Expo Router and installed React Native/Expo dependencies only.

## In scope

- Make each dish card in the Menu grid tappable.
- Open a Dish details screen for the selected menu item.
- Show the name, description, price in UZS, and prep time in minutes without a photo.
- Provide a visible Back to Menu action that returns to the menu screen.
- Handle an unknown dish name by showing a clear unavailable message and a
  way back to Menu.
- Without booking context, show “Book a table” and open the booking flow.
- With booking context, show “Pre-order”, add one of the dish to the menu
  selection, and return to the regular Menu tab.

## Out of scope

- Restaurant connectivity or editing a submitted booking request.
- Booking form, availability, contact details, or persistence.
- Changes to menu categories or mock dish data.
- New dependencies.

## Decisions

- Pass the selected dish name through Expo Router and read its details from the
  local menu catalog.
- Keep Dish details as a stack screen above the existing tabs.
- Return to the Menu screen when Back to Menu is tapped.
