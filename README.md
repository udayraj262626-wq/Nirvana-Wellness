# Nirvana Wellness Centre

A calming, modern marketing website for **Nirvana Wellness Centre** — Ayurvedic & Spa Therapies.

Content is adapted from Body Care Mantra, restyled with the serene, grounding,
sound-healing aesthetic inspired by Healing Harmony (soft sage greens, warm
sand, muted gold accents, elegant serif headings).

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## Pages

| Route        | Description                                          |
| ------------ | ---------------------------------------------------- |
| `/`          | Home — hero, mantra band, about teaser, services, reviews, CTA |
| `/about`     | About — story, techniques, approach                  |
| `/services`  | Services — Spa, Ayurvedic & Signature therapies with full pricing |
| `/contact`   | Contact — details + enquiry form                     |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Customising

- **Brand details, phone, email, services & pricing** live in `src/lib/site.ts`.
- **Colors & fonts** are defined in `tailwind.config.ts` and `src/app/globals.css`.

> Phone and email in `src/lib/site.ts` are placeholders — update them with the
> real business contact details before going live.
