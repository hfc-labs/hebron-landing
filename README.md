# Hebron Family Church

The GPdI Hebron Gading Serpong landing page is a static Astro site with locally hosted fonts, SVG artwork, and GSAP scroll animations.

## Local development

Use Node.js 22.23.4 or later and npm 9.6.5 or later.

```sh
npm ci
npm run dev
```

## Production

Run `npm run build` to generate the static site in `dist/`. Use `npm run preview` to check that build locally.

## Updating content

- Edit service times in `src/components/Schedule.astro` and community schedules in `src/components/Divisions.astro`.
- Update the address and map in `src/components/Directions.astro`. The shared WhatsApp link and page description live in `src/pages/index.astro`.
- The Christmas service date and registration link live in `src/components/ChristmasBanner.astro`. The handwriting animation uses `src/components/ChristmasTitle.astro` and `src/assets/christmas-title.svg`.
