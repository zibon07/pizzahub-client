# PizzaHub (Client)

PizzaHub is a pizza ordering and delivery platform. Customers browse local pizza menus and place orders, vendors manage their menu and incoming orders, and admins review items, users and subscription payments.

## Links

- Live site: `https://pizzahub-client-mauve-iota.vercel.app/`
- Client repository: `https://github.com/zibon07/pizzahub-client`
- Server repository: `https://github.com/zibon07/pizzahub-server`

## Features

**Everyone**
- Browse approved menu items, search by name, filter by category and location, sort by price
- Email/password and Google sign in (Better Auth)
- Dark and light mode, responsive layout

**Customer**
- Order an item with delivery date, address and message
- View orders with a status timeline, cancel pending orders
- Overview with order statistics

**Vendor**
- Add, edit, delete and hide menu items (images uploaded to ImgBB)
- Accept or reject pending orders
- Free plan: up to 3 active or pending items. Premium (Stripe subscription): unlimited items, Premium badge and featured placement

**Admin**
- Approve or reject menu items
- Search users, filter by role, block and unblock
- Read-only subscription transactions and platform statistics

## Tech stack

Next.js (App Router, JavaScript), Tailwind CSS, ShadCN UI

Packages: `next`, `react`, `better-auth`, `mongodb`, `motion`, `sonner`, `stripe`, `server-only`, `react-icons`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`

## Run locally

Requirements: Node.js 20.9+, a MongoDB database, and the [server](ADD_SERVER_REPO_URL) running on port 5000.

```bash
git clone ADD_CLIENT_REPO_URL
cd pizzahub-client
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Environment variables

```
NEXT_PUBLIC_API_URL
NEXT_PUBLIC_IMGBB_KEY
MONGODB_URI
BETTER_AUTH_SECRET
BETTER_AUTH_URL
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
STRIPE_SECRET_KEY
STRIPE_PRICE_ID
```

## Challenge notes

**Advanced search and sorting.** The menu page sends the filters to the API, with a 400ms debounce and cancellation of outdated requests:

`GET /menu-items?search=&category=&location=&sort=price-asc|price-desc`

**JWT verification.** Better Auth issues a 15 minute token that holds only the user id. The client sends it as `Authorization: Bearer <token>`. Details are in the server README.

## Testing payments

Stripe runs in test mode. Card `4242 4242 4242 4242`, any future date, any CVC.