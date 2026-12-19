# Requirements — Phase 1: Home and navigation

## Purpose

Replace the Expo starter example with the first Medeu app experience: a Home
screen and labelled navigation to the Menu and My Bookings placeholders. This
is the first roadmap phase and does not implement menu or booking features.

## Context

- The mission defines Medeu as a Kazakh restaurant app for guests and requires
  large, high-contrast controls. All buttons in this phase must be at least
  56 px high; the Home action buttons use 18 pt text.
- The tech stack is TypeScript, React Native with Expo, Expo Router, and
  React Native `StyleSheet`. Use installed dependencies only; add no packages.
- Follow the Home sketch in
  `docs/wireframes/6D0E3409-0C0E-4668-B5FE-E101CF52DCBF.jpeg` and the navigation
  and user-flow context in `docs/wireframes/IMG_1446.jpeg`.
- The class and sequence diagrams in `docs/uml/` inform later phases. This
  phase does not implement their booking, table, or pre-order behavior.
- The user confirmed opening hours as daily 9:30–23:00 and approved a simple
  “Booking coming soon” screen for the Home Booking action.

## In scope

- Remove the Expo template example code while preserving a runnable Expo app.
- Provide exactly three labelled tabs: **Home**, **Menu**, and **My Bookings**.
- Open Home by default. Menu and My Bookings show empty placeholder screens.
- Build the Home screen with:
  - “Welcome” heading.
  - Medeu logo and the “Kazakh dish” subtitle.
  - Opening hours: “Daily 9:30–23:00”.
  - A “Specials” banner using the latest food photo supplied by the user and
    bundled locally as `assets/images/specials-food.jpeg`.
  - A **Menu** button that opens the Menu tab placeholder.
  - A **Booking** button that opens a simple screen stating “Booking coming
    soon”.
- Bundle local image assets needed for the Medeu logo and breakfast banner.
- Use the existing Expo Router and `StyleSheet` stack. Keep controls high
  contrast and readable; make every button at least 56 px high and the two
  Home action buttons 18 pt text.

## Out of scope

- Menu categories, menu item data, dish details, prices, or ordering.
- Booking forms, availability checks, bookings, pre-orders, and status display.
- My Bookings content or persistence.
- Backend services, restaurant staff screens, or kitchen workflows.
- New dependencies, remote image services, and payment.

## Decisions

- Use **Medeu** consistently as the restaurant name.
- Opening hours are daily 9:30–23:00.
- The Home Specials banner uses the user-provided assortment photo instead of
  the previous breakfast image.
- Menu and My Bookings remain empty tab placeholders in this phase.
- The Home Booking action opens a separate, simple “Booking coming soon”
  placeholder screen; it does not start a booking flow.
- Use existing dependencies and local bundled assets only.
