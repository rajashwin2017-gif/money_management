# Smash Burger Republic — Website

A bold, dark-mode, mobile-first marketing site for a single-location smash burger joint.
**Flavor in every smash.**

Built as a fast, zero-build static site: **HTML + Tailwind (CDN) + vanilla JS**. No install step — open it and it runs.

## Pages

| File | Page |
|------|------|
| `index.html`   | Homepage — hero, top sellers, about, quality, drinks, Instagram feed |
| `menu.html`    | Full categorized menu with dietary icons + sticky order bar |
| `story.html`   | Our Story — founder narrative, values, milestone timeline |
| `order.html`   | Order Now — collection/delivery toggle, delivery partners, map |
| `contact.html` | Contact form, map, hours, FAQ accordion |

## Run it

It's static — just open `index.html` in a browser. For correct relative paths and the map iframe, serve it locally:

```bash
# from this folder
python3 -m http.server 5173
# then visit http://localhost:5173
```

## Deploy

Drag the folder into **Netlify** or run **Vercel** (`vercel`) — no build command needed. Works on any static host.

## Brand system

- **Colors** (`css/styles.css` `:root`): `--ink` charcoal bg, `--primary` fiery red `#E11900`, `--flame` orange, `--gold` highlight, `--cream` text.
- **Type**: Bebas Neue (heavy all-caps headlines) + Inter (body). Loaded via Google Fonts.
- **Components & motion**: buttons, cards, badges, marquee, scroll-reveal, FAQ accordion, mobile drawer — all in `css/styles.css` + `js/main.js`.
- Respects `prefers-reduced-motion` and is keyboard-navigable with visible focus rings.

## Customising

- **Real photos / hero video**: images use Unsplash placeholders with an on-brand fallback. Replace the `src`s (or swap the hero `<img>` in `index.html` for a `<video autoplay muted loop playsinline poster="…">`). Drop your own assets in `assets/`.
- **Menu / prices**: edit directly in `menu.html` (and the top-sellers cards in `index.html`).
- **Contact details, hours, address**: search-and-replace `42 Flatiron Street`, `+44 20 7123 4567`, `hello@smashburgerrepublic.com` across all pages.
- **Map**: currently an OpenStreetMap embed (no API key). Swap for a Google Maps embed if preferred.

## Going live — wiring the dynamic bits (currently demo-only)

- **Newsletter & contact forms**: point the `[data-demo-form]` forms at [Formspree](https://formspree.io), Netlify Forms, or your backend.
- **Ordering**: the cart counter is a `localStorage` demo. For real ordering, connect Stripe Checkout / a provider, or link the delivery-partner buttons in `order.html` to your live Uber Eats / Deliveroo / Just Eat storefronts.
- **Instagram feed**: replace the static grid in `index.html` with an embed (e.g. Behold, EmbedSocial).

## Production note

This uses the **Tailwind Play CDN** for zero-config speed (it prints a console warning that it's not for production). For a production build, install Tailwind via PostCSS/CLI and compile a static stylesheet — the markup stays identical.

## Accessibility

Skip link, semantic landmarks, labelled forms, `aria` on the nav/drawer/accordion, alt text on imagery, 44px+ touch targets, AA-contrast palette, and reduced-motion support.
# money_management
