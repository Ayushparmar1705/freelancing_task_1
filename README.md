# Solara Travels — Home Page Template

A responsive React Home Page template modeled on the layout, typography, and earthy olive-and-cream visual system of `trippoo.kirki.io`, structured according to the React Template Developer Guidelines.

## Setup & Commands

```bash
npm install
npm start       # Start development server
npm run build   # Create production bundle in build/
npm test        # Run tests in tests/
```

## Project Structure

- `src/styles/index.css` — Central `:root` semantic CSS custom properties, typography, and reduced-motion rules.
- `src/styles/components.css` — Layout, header, footer, button, and section styles consuming CSS variables.
- `src/layouts/SiteLayout.jsx` — Shared page shell wrapping `Header`, `<main>`, and `Footer`.
- `src/pages/HomePage.jsx` — Home page composition.
- `src/components/sections/home/` — Home page sections (`HeroSection`, `ExperiencesSection`, `FeaturedPackagesSection`, `DestinationsSection`, `ConfidenceSection`, `TestimonialsSection`).
- `public/images/` & `public/videos/` — Local photography and hero video assets.
- `tests/homePage.test.jsx` — Component and marker uniqueness tests outside `src/`.

## Content Coverage

- **Shared Header (`shared-header`)**: Brand mark and name, 6 desktop nav links, primary CTA, and accessible mobile drawer with distinct `shared-header-mobile-*` markers.
- **Hero (`home-hero`)**: Headline, description, primary CTA, coastal feature card image + link, and looping hero video with editable poster `<img>`.
- **Experiences (`home-experiences`)**: Section header, CTA, and 8 experience category cards.
- **Featured Packages (`home-packages`)**: Section header, CTA, and 4 package cards with image, title, location, duration, pricing, and CTA.
- **Popular Destinations (`home-destinations`)**: Section header, CTA, and 10 destination cards with portrait images and label bars.
- **Travel With Confidence (`home-confidence`)**: Section header and 4 trust pillar cards.
- **Testimonials (`home-testimonials`)**: Section header and 3 traveler review cards with avatar, quote, name, and location.
- **Shared Footer (`shared-footer`)**: CTA banner, brand name, address, phone, email, navigation links, copyright, and legal links.
