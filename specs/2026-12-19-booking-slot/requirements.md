# Requirements — Phase 6: Choose a booking slot

## Purpose

Replace “Booking coming soon” with a form that collects a booking date, time,
and number of guests.

## Context

- Follow `chooseSlot(date, time, guests)` in `docs/uml/IMG_1445.jpeg`.
- The app has no date-picker dependency; use installed React Native controls.
- Use the existing Expo Router stack and Medeu styling.
- Keep controls at least 56 layout units high and the primary action text 18 pt.

## In scope

- Provide editable date (`YYYY-MM-DD`) and time (`HH:mm`) fields.
- Start with tomorrow, 19:00, and two guests as valid editable defaults.
- Provide controls to decrease/increase guest count; minimum is one guest.
- Reject invalid dates, invalid times, past booking slots, or guest counts below
  one with a readable message.
- Provide a high-contrast, at-least-56-unit “Check availability” button.
- Pass date, time, and guest count to the next availability route.
- Keep a visible back control to Home.
- Show a simple “Availability check coming next” placeholder until Phase 7.

## Out of scope

- Table lookup or availability decisions; Phase 7.
- No-table retry path; Phase 8.
- Dish selection, contact details, or saving bookings.
- New dependencies.

## Decisions

- Use plain date/time text fields so the feature does not need a new package.
- Use a future date and evening slot as defaults so the form is usable on open.
- Keep slot values in local date/time text form and pass them as route params.
