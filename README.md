# ESTATELY property discovery demo

A responsive React + Vite concept site for discovering illustrative properties across Gujarat. All properties, prices, photography, agents and descriptions are demo content; none represent a verified listing or real agency.

## Run locally

1. Install Node.js 20 or newer.
2. In this directory run `npm install`.
3. Run `npm run dev` and open the local address shown by Vite.
4. Run `npm run build` for a production build.

## Demo features

- Home, buy/rent/lease discovery, property details and gallery, about, sample agents, services, contact, owner enquiry, saved properties, compare, FAQs, privacy/terms and EMI calculator.
- Local search, purpose/type/city/price filters and sorting over 22 sample listings.
- Favourites, comparisons, recently viewed items and demo enquiry submissions persist in this browser only.
- Enquiry success states explicitly say that data is not sent to a real agent.
- Responsive layouts, lazy-loaded listing photos, and route-aware document titles.

## Architecture notes

- `src/data/` contains the central mock listing and agent data.
- `src/services/propertyService.js` is the presentation-independent data boundary; replace its mock methods with REST requests when an API is available.
- `prisma/schema.prisma` sketches PostgreSQL-compatible Property, Agent and Enquiry models for future server work. No database, admin dashboard, account system, booking or payment flow is included.
- React Router handles navigation. Zustand, React Hook Form, Zod, Framer Motion, GSAP and Tailwind are included in the stack for future expansion; the working demo currently uses native validated forms, Framer Motion, and custom responsive CSS.

## Demo limitations

Property photos are stock architectural imagery and are illustrative, not evidence of any specific property. The app requires internet access to load Unsplash images and Google Fonts. No genuine agency address, phone number, email, agent, customer review or verified map coordinates are configured.
