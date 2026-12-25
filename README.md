# Humble Subscription Hub

A fast, dark-mode online store for digital subscriptions and gadgets, with a built-in admin panel so the owner can manage everything without touching code.

**Live site:** https://humblesubscriptionhub.pages.dev

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![React](https://img.shields.io/badge/React-19-149eca) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8) ![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-ffca28) ![Hosting](https://img.shields.io/badge/Hosted%20on-Cloudflare%20Pages-f38020)

## Highlights

- **Static and fast.** The whole storefront is pre-built (Next.js static export) and served from Cloudflare's edge, so pages load instantly and hosting is free.
- **Dark by default.** A calm near-black theme with a green accent, plus a light-mode button in the header. No gradients, no clutter.
- **Admin panel at `/admin`.** Sign in with an admin account and manage the store from your phone or computer:
  - **Products:** add, edit, hide, delete, upload your own photos.
  - **Categories:** rename, hide, reorder, add with a photo, delete.
  - **Pages:** edit the text of About, Our Story, How to Order, Shipping, Refund Policy, Privacy and Terms.
  - **Content:** store name, tagline, contact details, social links, announcement bar, menu and footer links.
  - **Customers:** see who has registered.
  - **Publish to website:** one button rebuilds the live site with your changes.
- **Customer accounts.** Register and sign in with Firebase Authentication; wishlist, cart and profile pages.
- **Mobile first.** Responsive layout, WhatsApp chat button and a mobile menu.

## How it works

```
Admin panel (/admin)  ──save──▶  Firebase Firestore
                                      │
              "Publish to website"    │  Cloudflare Deploy Hook
                                      ▼
                    Cloudflare Pages build
                    1. scripts/sync-products.mjs pulls products, categories,
                       settings and pages from Firestore into data/*.json
                    2. next build creates the static site in out/
                                      ▼
                         https://humblesubscriptionhub.pages.dev
```

The sync step is safe by design: if Firebase is unreachable or empty, the build keeps the committed JSON files, so the store never ends up blank.

## Tech stack

| Part | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript |
| Styling | Tailwind CSS v4, design tokens in `app/globals.css` |
| Backend | Firebase Authentication (email/password) and Firestore |
| Hosting | Cloudflare Pages (build `npm run build`, output `out`) |
| Icons | `lucide-react` |

## Getting started

Requirements: Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in your Firebase web config
npm run dev                  # http://localhost:3000
```

Without Firebase settings the store still runs from the committed data; only the admin panel and sign-in need Firebase.

Production build:

```bash
npm run build                # runs the Firestore sync, then next build -> out/
```

### Setting up Firebase

Full walkthrough in [`docs/firebase-setup.md`](docs/firebase-setup.md). In short:

1. Create a Firebase project, enable **Email/Password** sign-in and create a **Firestore** database.
2. Paste the contents of [`firestore.rules`](firestore.rules) into Firestore → Rules and publish.
3. Create your account on the site, then add a document at `admins/<your-uid>` in the Firestore console. That is what makes an account an admin.
4. Add the `NEXT_PUBLIC_FIREBASE_*` values from `.env.example` as environment variables in Cloudflare Pages.

### Deploying on Cloudflare Pages

1. Connect this GitHub repository to a Cloudflare Pages project.
2. Build command `npm run build`, output directory `out`, production branch `main`.
3. Add the Firebase environment variables.
4. Create a **Deploy Hook** and paste its URL into the admin panel (any admin tab → Publish to website). Keep that URL private.

Pull requests are also built by the GitHub Actions workflow in `.github/workflows/deploy.yml`, so a broken change shows up as a red check before it reaches the live site.

## Project structure

```
app/                 routes, layout and global styles (incl. /admin)
components/
  admin/             products, categories, pages, site settings, publish panel
  auth/ content/ home/ layout/ product/ store/ ui/
data/                JSON the storefront is built from (synced from Firestore)
  *-seed.json        empty starter lists (add your own products in /admin)
  pages-defaults.json  original text of the information pages
docs/                setup guides
lib/                 Firebase, admin data layer, constants, page helpers
scripts/             sync-products.mjs (build-time sync) and QA scripts
firestore.rules      database security rules
```

Handy places to know:

- Brand text, contact details and menus default in `lib/constants.ts`, and are overridden by whatever you save in the admin's **Content** tab.
- Products, categories and pages are read at build time from `data/*.json`.

## Security notes

- The Firebase web config is a public identifier, not a secret; access is controlled by `firestore.rules`.
- Only accounts with a document in `admins/` can write to the database, and that document can only be created from the Firebase console.
- Never commit `.env.local`, service-account keys or the Cloudflare deploy hook URL.

## Status and roadmap

Working today: storefront, dark/light theme, customer accounts, full admin panel, publish button.

Still a demo: the cart and checkout run in the browser only (no real payment or order record yet). Planned next:

- [ ] Real order flow: cart total, choose a payment method, show the owner's payment number, enter the transaction ID, and notify the owner (and WhatsApp).
- [ ] Orders tab in the admin to review and confirm orders.
- [x] Loyalty points renamed to Humble Points.
- [ ] Add the store's own products, photos and wording (all copied catalog content has been removed).

## Optional QA scripts

Headless-Chrome checks that need the dev server running: `node scripts/qa.mjs`, `scripts/qa-flow.mjs` and `scripts/qa-layout.mjs`. Set `CHROME_PATH` if Chrome is in a non-standard location.

## License

All rights reserved by the owner, unless a license file is added.
