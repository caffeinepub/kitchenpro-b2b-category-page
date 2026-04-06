# KitchenPro B2B Category Page

## Current State
New project — no existing application files. Purely frontend, no backend required.

## Requested Changes (Diff)

### Add
- Full B2B e-commerce category page in React + TypeScript + Tailwind CSS
- Announcement bar with phone and free shipping message
- Navigation header: KitchenPro B2B logo, nav links, cart icon with count
- Breadcrumb: Home > Categorieën > Kooktoestellen
- Left filter sidebar (260px fixed): accordion sections for Categorie, Merk, Prijs, Afmetingen, Beschikbaarheid
  - Active filter tags with remove button
  - "Alle filters wissen" link
  - Brand checkboxes: Rational, Hobart, Electrolux, Fagor, Meiko
  - Price range slider with min/max inputs (€0–€10.000)
  - Beschikbaarheid checkbox
- Category header: title "Kooktoestellen", description, product count
- Sorting dropdown: Meest Populair, Prijs Laag-Hoog, Prijs Hoog-Laag, Nieuwste
- 3-column product grid with 9 hardcoded products
- Product cards:
  - Large dominant image (70-80% card height)
  - Product badges top-left: Op voorraad (green), Best Verkocht (charcoal), Nieuw (blue)
  - Quick view icon button (top-right, visible on hover)
  - Bold price in Dutch format (€ 4.890,-)
  - Delivery info text
  - "In winkelwagen" CTA button with "Toegevoegd ✓" confirmation state
  - Hover: translateY lift, stronger shadow, image scale 1.05
- Pagination: numbered pages + prev/next

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Set up index.css with Inter font, CSS custom properties for colors
2. Create product data constants with all 9 products
3. Build FilterSidebar component with accordion, checkboxes, price range slider, active filter tags
4. Build ProductCard component with image, badges, hover effects, add-to-cart confirmation
5. Build ProductGrid component with sort logic, pagination state
6. Build Header and AnnouncementBar components
7. Compose App.tsx with full page layout
8. Apply all hover transitions and interactive states via Tailwind and inline styles
