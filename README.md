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
- Web3Forms-backed contact form with client-side validation and submission feedback.
- Framer Motion reveal animations and Lucide icons.

## Important before launch

1. Confirm the legal company name, owner names, titles and leadership structure. The three names are currently shown as a leadership group without assigning individual executive titles.
2. Replace project names, imagery, location details, status and availability with verified project information. Current projects are illustrative placeholders.
3. Replace the phone number and email placeholders in `src/App.jsx`.
4. Replace the temporary stock portraits with the actual founder photographs, and add the company logo and verified company profile.
5. Verify the Web3Forms destination email and domain settings.
6. Review image licensing and use owned or appropriately licensed production photography.
7. Add privacy policy, terms, cookie notice if applicable, and any required property/legal disclosures.

## Main files

- `src/App.jsx` — page sections and interactions.
- `src/styles.css` — visual system and responsive styling.
- `src/data.js` — editable service, project and leadership content.

## Enquiry storage and email

The contact form submits directly to Web3Forms. Web3Forms stores submissions and sends each enquiry to the configured destination email.

No backend or database setup is required. The access key and destination email are configured in `src/App.jsx`.
