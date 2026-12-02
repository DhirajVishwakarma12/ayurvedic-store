# Aranya — Premium Ayurvedic E-commerce UI

A standalone React + Vite storefront scaffold based on the supplied master prompt. The original Scrollpo template source was not provided, so this project does not claim to reuse or integrate it.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Included
- Responsive premium storefront homepage and shared navigation/footer
- Product catalogue with search, category filters, stock filter and sorting
- Product detail pages, pack variants and quantity selection
- Persistent cart and wishlist using localStorage
- Demo checkout form with browser validation and non-processing confirmation
- Login/register UI placeholders and informational routes
- Reduced-motion support, semantic labels, responsive breakpoints

## Before production
- Replace demonstration product data and external demo imagery with verified brand assets and catalogue records.
- Do not publish sample pricing, stock, ingredients, ratings, reviews or manufacturer details as factual.
- Add a backend for authentication, customer profiles, inventory, orders, coupons and order tracking.
- Integrate a compliant payment gateway server-side; the current checkout does not charge customers.
- Configure the real support email/WhatsApp number, shipping/return/privacy/terms content and newsletter provider.
- Add server-side validation, rate limiting, secure sessions, CSRF protections and operational monitoring.
- The original Scrollpo template must be supplied before its components/styles can be inspected and adapted.
