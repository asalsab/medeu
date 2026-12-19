# Plan — Phase 1: Home and navigation

## Task groups

1. **Replace the Expo example**
   - Remove the Expo template example screens and components using the existing
     project reset script as appropriate.
   - Keep the app runnable with the current Expo and Expo Router setup.

2. **Add the three labelled tabs**
   - Add Home, Menu, and My Bookings tabs.
   - Make Home the initial tab and provide clear labels on all three tabs.
   - Build Menu and My Bookings as empty placeholder screens; do not implement
     menu browsing or booking management in this phase.

3. **Prepare the Medeu home assets and content**
   - Use Medeu branding, including the “Kazakh dish” subtitle, from the Home
     wireframe in `docs/wireframes/6D0E3409-0C0E-4668-B5FE-E101CF52DCBF.jpeg`.
   - Show the current pastel Special Offers banner in the original banner
     shape and dimensions; do not render the earlier food photo.
   - Display the approved opening hours: daily 9:30–23:00.

4. **Build the Home screen actions**
   - Show “Welcome”, Medeu wordmark and subtitle, opening hours, and the
     pastel Special Offers banner.
   - Add large “Menu” and “Booking” buttons. “Menu” opens the Menu placeholder;
     “Booking” opens a simple “Booking coming soon” placeholder screen.
   - Use React Native `StyleSheet` and the existing installed dependencies.
   - Make every button at least 56 layout units high with 18 pt text.

5. **Review the phase**
   - Follow the validation steps in `validation.md` on Android/iPhone and web.
   - Fix issues within this phase before merging its branch.
