# AcreScout — Land Development Website

A premium dark-luxury React website concept for AcreScout, Nashik, Maharashtra.
ACREScout is a land developers stand alone website.

## Run locally

Requirements: Node.js 20.19+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Included

- Responsive single-page React website.
- Dark charcoal, orange and off-white visual identity.
- Animated hero image transitions, typewriter headline and image slat overlay.
- Sticky navigation and mobile menu.
- About section with leadership placeholders for Arvind Aher, Vishwas Khairnar and Mayur.
- Service cards for NA plots, residential, commercial, industrial, layouts and agricultural land.
- Project category filters.
- API-backed contact form with client-side validation and submission feedback.
- Admin sign-in and enquiry inbox at `/admin`.
- Framer Motion reveal animations and Lucide icons.

## Important before launch

1. Confirm the legal company name, owner names, titles and leadership structure. The three names are currently shown as a leadership group without assigning individual executive titles.
2. Replace project names, imagery, location details, status and availability with verified project information. Current projects are illustrative placeholders.
3. Replace the phone number and email placeholders in `src/App.jsx`.
4. Replace the temporary stock portraits with the actual founder photographs, and add the company logo and verified company profile.
5. Configure the enquiry API as described below.
6. Review image licensing and use owned or appropriately licensed production photography.
7. Add privacy policy, terms, cookie notice if applicable, and any required property/legal disclosures.

## Main files

- `src/App.jsx` — page sections and interactions.
- `src/styles.css` — visual system and responsive styling.
- `src/data.js` — editable service, project and leadership content.

## Enquiry API

The contact form submits to the Node.js API in `ACREScoutBackend`.

1. Copy `ACREScoutBackend/.env.example` to `.env` in the backend folder.
2. Set `MONGODB_URI`, choose an `ADMIN_PASSWORD` (at least 12 characters), and set a random `ADMIN_SESSION_SECRET` (at least 32 characters). The initial admin username defaults to `admin`.
3. Start MongoDB, then run `npm install` and `npm run dev` in `ACREScoutBackend`.
4. Copy `.env.example` to `.env` in this project if the API is not at `http://localhost:5000/api`.
5. Run `npm run dev` for the frontend and visit `http://localhost:5173/admin` to sign in and view enquiries.

## Production routing

The Vercel rewrite in `vercel.json` serves the React app for direct visits to `/admin` and its nested paths. Configure `VITE_API_URL` in the hosting provider to point to the deployed backend API before building.
