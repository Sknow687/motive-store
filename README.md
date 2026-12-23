# MOTIVE

A curated affiliate storefront for sneakers, technical outerwear, and everyday
essentials — React + TypeScript + Tailwind CSS, no backend, no admin panel.

## Running it

```bash
npm install
npm run dev     # local dev server
npm run build   # production build (tsc -b && vite build), output in dist/
```

## Adding or editing products

Everything lives in **`src/data/products.ts`** — a single typed array. To add
a product, paste in a new object and give it your real SiteStripe link as
`url` and a product photo you have the rights to as `image` (leave `image`
as `""` to show a studio placeholder instead). There's no catalog editor on
purpose, so this file is the one thing to hand me when you want an update.

## Pushing to GitHub

I can't authenticate to your GitHub account from this chat, so I can't push
commits for you here — there's no connector for it and no credentials I can
use safely in this environment. To get this project onto GitHub yourself:

```bash
cd motive
git init
git add .
git commit -m "Initial MOTIVE storefront"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

For later updates, the same `git add . && git commit -m "..." && git push`
works from inside the project folder. If you'd rather I handle the git
commands directly against your local clone and credentials, that's exactly
what Claude Code (the desktop app or CLI) is built for — it works in your
own terminal/repo instead of this sandboxed chat container.

## What's deliberately left for you

- **Amazon links** in `products.ts` are placeholder searches — swap in your
  real SiteStripe `amzn.to` links before launch.
- **Product photos** are placeholders — add your own; don't scrape Amazon's
  listing photos (it isn't allowed under the Associates Program policies).
- **Google sign-in** shows a plain "isn't available right now" message
  instead of pretending to work — wire it up to a real OAuth provider
  (Firebase Auth, Supabase, Auth0, Clerk...) when you're ready.
- **Email sign-in / account creation** currently just sets local React
  state (persisted to `localStorage`) — there's no real backend. Replace
  the logic in `SignInModal.tsx`'s `submitSignIn` / `submitCreate` with
  real calls once you have a provider.
- **App Store badge** is plain text, not Apple's official badge artwork —
  download the real asset from Apple's marketing resources if you want the
  official look.
- **Seasonal hero accent** date ranges (Black Friday / New Year / Summer)
  in `src/utils/seasonal.ts` are my own guess beyond the Christmas window
  you gave — adjust them freely.
