# Validation — Phase 1: Home and navigation

## Before merge

- [ ] `npx tsc --noEmit` completes successfully.
- [ ] `npx expo start` launches the app without startup errors.
- [ ] Open the app on Android and iPhone (or Expo Go on each available device)
      and in the web browser using `w`.
- [ ] Home opens by default and shows “Welcome”, the Medeu wordmark with
      “Kazakh dish”, daily hours 9:30–23:00, and the pastel Special Offers
      banner.
- [ ] “Welcome” is fully visible and not covered by the camera cut-out; the
      iPhone safe area is respected.
- [ ] “Special Offers” appears once above the banner; the banner has no photo.
- [ ] The Menu and Booking buttons have filled backgrounds and high-contrast
      18 pt text, and are at least 56 px high.
- [ ] Tapping anywhere in the Menu button, including its background away from
      the label, opens the Menu tab.
- [ ] Tapping anywhere in the Booking button, including its background away
      from the label, opens the Booking screen and shows “Booking coming soon”.
- [ ] The Booking screen has a visible back button; tapping anywhere in its
      button area returns to Home.
- [ ] The “My Bookings” tab label is not clipped.
- [ ] The tab bar has exactly three labelled tabs: Home, Menu, and My Bookings.
- [ ] Home, Menu, and My Bookings each show a visible matching icon above the label.
- [ ] Tapping Menu opens the empty Menu placeholder; tapping My Bookings opens
      the empty My Bookings placeholder.
- [ ] The Home Menu button opens the Menu tab.
- [ ] The Home Booking button opens the screen that says “Booking coming soon”.
- [ ] Check button dimensions in the rendered app: every button is at least
      56 px high, and Home action button text is 18 pt.
- [ ] Check the Special Offers banner is the same rounded rectangle as before
      and uses the pastel brand color; the wordmark is crisp text, not an image.
- [ ] Verify the screen remains readable at common phone widths and that
      labels and button text have strong contrast.
- [ ] Confirm the phase adds no dependency and does not include menu, booking,
      or My Bookings functionality beyond the specified placeholders.

## Known baseline check

The last recorded `npx tsc --noEmit` run on the starter project reported
unresolved CSS imports for `src/components/animated-icon.module.css` and
`@/global.css`. Re-run the type check after the template cleanup. If either
error remains, correct the relevant TypeScript declarations or imports within
the scope of removing the starter example so the required check passes.
