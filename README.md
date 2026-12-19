
# Hemma i Sverige

A language-based directory of **registered** local businesses for newcomers in Stockholm. Find home bakers, caterers, beauty parlours, salons and tailors, filter them by category, area and the language they speak, and contact them directly.

**Live demo:** https://hemma-i-sverige.vercel.app/
> All listed businesses are fictional sample data; photos are from Unsplash.


## Features

- Search and combined filters (category, area, language), stored in the URL so every search is shareable
- Business profile pages (dynamic route `/business/[slug]`) with services, languages and the area on a map
- Contact via WhatsApp click-to-chat and phone links, with no accounts or message storage
- "Register your business" form with server-side validation (Zod); suggestions are reviewed before publishing
- Registered businesses only, enforced with Supabase row-level security
- Responsive, mobile-first layout following WCAG 2.2 AA practices

## Tech stack


| Framework | Next.js (App Router), React |
| Styling | Tailwind CSS v4 (design tokens in `globals.css`) |
| Database | Supabase (PostgreSQL, row-level security) |
| Validation | Zod, via a server action |
| Map | Google Maps embed (area only, no API key) |
| Hosting | Vercel |

## Project structure

```
app/          pages: home (filters + results), business/[slug], suggest, about
components/   Header, Footer, FilterBar, BusinessCard, RegisterForm
lib/          supabase.js, businesses.js, filters.js, categories.js, schemas.js
```

## Run locally

```bash
git clone <repository-url>
cd hemma-i-sverige
npm install
```

Create `.env.local` in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

```bash
npm run dev
```

Open http://localhost:3000.

## Database

Two tables in Supabase: `businesses` (published listings, readable by the public) and `suggestions` (insert-only for visitors).

## Future work

- Automatic organisation-number checks via Bolagsverket
- Interactive map of all businesses (Leaflet + OpenStreetMap)
- Admin page for reviewing suggestions
- User testing with newcomers, and more interface languages

