# Plan — Phase 2: Prepare mock menu data

## Task groups

1. **Prepare the local dish photo**
   - Crop the dish photo from
     `docs/wireframes/8F32399D-1C5A-46D0-A940-C5FC84A41BA8_1.jpeg` and bundle
     it as a local asset for menu dishes.
   - Reuse this one photo for all mock dishes until real photos are provided.

2. **Create the mock dish catalog**
   - Add at least eight mock dishes in a small TypeScript data file.
   - Give every dish a name, food category, local photo, description, UZS price,
     and preparation time in minutes, following the `MenuItem` model.
   - Cover Beef, Kazy, Pastries, and Milk drinks; include at least one dish in
     each category.

3. **Select dishes for Popular**
   - Add a separate curated list of Popular dish names so Popular can overlap
     the four food categories without changing a dish's food category.
   - Keep this list as mock data for the later menu grid and category filters.

4. **Keep this phase data-only**
   - Do not change app screens, navigation, or visible behavior in Phase 2.
   - Phase 3 will show the Popular grid. Phase 4 will add category tabs and
     filtering. Both Home's Menu button and the Menu tab must reach that same
     menu screen when those UI phases are complete.

5. **Review Phase 2**
   - Follow `validation.md`; fix data and asset issues before moving to Phase 3.
