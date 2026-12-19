# Requirements — Phase 2: Prepare mock menu data

## Purpose

Prepare local, typed mock menu data for the later Menu screen. This phase does
not build the Menu screen or change navigation.

## Context

- The Menu design is
  `docs/wireframes/8F32399D-1C5A-46D0-A940-C5FC84A41BA8_1.jpeg`.
- The approved stack is TypeScript, Expo, and local mock data. Add no package
  or remote image service.
- The existing `MenuItem` model includes name, category, price in UZS,
  preparation time in minutes, photo, and description.
- Popular is a curated selection and may overlap the food categories. Keep
  each dish's food category as Beef, Kazy, Pastries, or Milk drinks.
- Use the one dish photo shown in the Menu wireframe as a local placeholder
  for all dishes until the user provides real photos.
- Phase 3 will display the Popular grid. Phase 4 will add category tabs and
  filtering. Dish cards will remain non-navigating until the later Dish details
  phase.

## In scope

- Add a local TypeScript catalog with at least eight mock dishes.
- Include at least one dish in each of Beef, Kazy, Pastries, and Milk drinks.
- Give each dish a name, food category, local photo, description, numeric UZS
  price, and preparation time in minutes.
- Add a separate curated list of dish names for the Popular selection; Popular
  entries may also appear in any food category.
- Include at least eight dish names in the Popular selection so its later grid
  can be scrolled through on a phone.
- Bundle one local crop of the dish photo from the Menu wireframe and reference
  it for all mock dishes.
- Use illustrative mock dish names, descriptions, prices, and preparation
  times; they are sample content, not restaurant-confirmed menu data.

## Out of scope

- Menu UI, scrolling, dish cards, category tabs, and category filtering.
- Home button or Menu tab navigation changes.
- Dish details, ordering, pre-orders, or booking features.
- Real dish photography or remote menu data.
- New dependencies.

## Decisions

- Phase 2 is data-only, as the roadmap specifies.
- Use at least eight mock dishes, covering each of the four food categories.
- Store Popular membership separately from the food category so the same dish
  can appear in Popular and its food category.
- Use the supplied Menu wireframe photo as the local placeholder for all
  dishes.
- Home's Menu button and the Menu tab will open the same scrolling Menu screen
  after the later UI phases are complete.
