# Mission

## Why
Medeu helps the restaurant plan busy services by letting guests request a table
and optionally choose dishes before they arrive. A clear requested/confirmed
status sets the right expectation, while advance dish and quantity details give
the kitchen time to prepare.

## What the app does
A mobile app for Medeu, a Kazakh restaurant, where guests browse the menu, check
table availability, request a booking, and optionally pre-order dishes as part
of that booking. A booking is **requested** when submitted and becomes
**confirmed** only after the restaurant confirms it.

## Who it serves
- **Guests** — individuals or groups who want to see dishes and prices in UZS,
  find a suitable table time, submit their name and phone number, optionally
  pre-order, and see their booking status.
- **Restaurant manager** — reviews booking requests and confirms or cancels
  them. The first version models the statuses for guests; a staff confirmation
  screen and live restaurant connection are outside its scope.
- **Kitchen staff** — need each pre-ordered dish and quantity early enough to
  prepare it. Pre-orders must be submitted at least two hours before the
  booking.

## Scope of the first version (MVP)
- Browse Medeu's menu with prices in UZS, grouped by category. Dish cards use
  light pastel color panels without dish photos.
- Open dish details and add dishes with quantities to an optional pre-order.
- Choose a date, time, and guest count; check mock table availability and
  suggest another time when no suitable table is free.
- Enter a name and phone number and submit a booking request.
- Allow pre-order only as part of a booking and only when the booking is at
  least two hours away. Show dish quantities and the total in UZS.
- Show the guest's bookings and their requested, confirmed, or cancelled
  status.
- Use Medeu branding and clear, high-contrast controls with buttons at least
  56 React Native layout units high.

## Not in the first version
- Online payment.
- A server or live synchronization with restaurant staff; mock availability and
  local booking data are for demonstrating the guest flow.
- A staff-facing confirmation or kitchen management screen.
- Delivery, takeaway, reviews, loyalty points, and push or SMS notifications.

## What success looks like
Guests can complete the flow from menu browsing through a booking request and
can understand that a request is not confirmed yet. The app records each
pre-ordered dish and quantity and enforces the two-hour cutoff. In a restaurant
pilot, Dilshod will compare missed bookings and guest wait times with the
baseline and set numeric improvement targets from the pilot results.
