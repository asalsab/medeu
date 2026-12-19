# Requirements — Phase 4: Switch menu categories

## Purpose

Let guests browse the Phase 3 dish grid by switching among Popular, Beef,
Kazy, Pastries, and Milk drinks.

## Context

- Follow the Menu screen sketch at
  `docs/wireframes/8F32399D-1C5A-46D0-A940-C5FC84A41BA8_1.jpeg`.
- Use the Phase 2 `menuItems`, `FOOD_CATEGORIES`, `MENU_CATEGORIES`, and
  `popularDishNames` data.
- The Home Menu button and Menu tab must continue to open the same Menu screen.
- Keep the bottom tab bar visible while the dish grid scrolls.
- Dish cards do not navigate until the later Dish details phase.
- Add no dependency.

## In scope

- Show category tabs for Popular, Beef, Kazy, Pastries, and Milk drinks.
- Start on Popular whenever the Menu screen opens.
- Show only the selected category's dishes in the grid.
- For Popular, show the curated selection, which can contain dishes from
  multiple food categories.
- Keep the selected category visually distinct and expose selection to
  accessibility services.
- Preserve the vertically scrolling card grid with photo, name, and UZS price.
- Preserve the bottom Home, Menu, and My Bookings tabs while scrolling.

## Out of scope

- Dish card navigation and Dish details.
- Changes to Home or Booking behavior.
- Changes to menu data or photos.
- Booking, pre-order, or persistence behavior.
- New dependencies.

## Decisions

- Popular is a curated selection from `popularDishNames`, separate from the
  dish's food category.
- Beef, Kazy, Pastries, and Milk drinks filter by each dish's `category`.
- The Menu screen opens with Popular selected.
- Dish cards remain non-navigating until Dish details is implemented.
