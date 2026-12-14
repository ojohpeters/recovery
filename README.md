# Recovery Lab

Marketing site for a remote data recovery service. Next.js (App Router), React, Tailwind CSS, react-three-fiber.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy to Vercel

Either push this repo to GitHub and import it at vercel.com/new, or run `npx vercel` from this folder. No environment variables or settings are needed.

## Where things live

- `lib/site.ts` — business name, phone numbers, navigation. Change these here and every page updates.
- `app/*/page.tsx` — one file per page (home, services, how-it-works, faq, about, contact, privacy).
- `components/DataCube.tsx` — the 3D hero animation.
- `components/ContactForm.tsx` — builds a WhatsApp/Telegram message; there is no backend.
- `app/globals.css` — colours and shared styles.
