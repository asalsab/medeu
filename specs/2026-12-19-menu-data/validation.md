# Validation — Phase 2: Prepare mock menu data

## Before merge

- [ ] `npx tsc --noEmit` completes successfully.
- [ ] The catalog contains at least eight mock dishes.
- [ ] Every dish has a non-empty name, one of the four food categories, a
      description, a numeric UZS price, a preparation time in minutes, and a
      local bundled photo reference.
- [ ] Beef, Kazy, Pastries, and Milk drinks each have at least one dish.
- [ ] The Popular selection includes mock dish names and can overlap the food
      category assigned to those dishes.
- [ ] The Popular selection contains at least eight dishes for the later grid's
      scrolling check.
- [ ] The supplied Menu wireframe photo is cropped into a local asset and all
      dishes use that placeholder photo.
- [ ] No app screen or navigation behavior changed in this data-only phase.
- [ ] No package was added and no remote image source is used.
- [ ] The data structure is readable and can support the later Popular grid
      and category filters.
