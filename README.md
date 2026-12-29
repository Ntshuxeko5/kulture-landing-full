# Kultur

Kultur is a South African brand for premium car culture, community events, and considered clothing. The site uses Supabase Auth for customer/admin accounts and Supabase Postgres for profiles, events, and products.

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the project API settings. Use the `sb_publishable_…` key for this app. Never put an `sb_secret_…` or service-role key in `NEXT_PUBLIC_*` or browser code.
3. Run `supabase/migrations/202612290001_initial_schema.sql` in the Supabase SQL Editor. It creates profiles, events, products, signup profile provisioning, seed catalog items, and row level security policies.
4. In Supabase Authentication settings, set the site URL and allowed redirect URLs for local development and your deployed domain. Enable email confirmation if you want verified accounts.
5. Create your Kultur account at `/signup`. In the SQL Editor, promote that profile to admin by running `update public.profiles set role = 'admin' where email = 'your-login-email';`.
6. Start the site with `npm run dev`. Sign in at `/login`; admins can open `/admin` and manage events and clothing at `/admin/content`.

Supabase Auth handles account creation, password hashing, sessions, email confirmation, and password recovery. Middleware refreshes sessions and protects account/admin pages. Row level security exposes published catalog entries to visitors and limits catalog changes to profiles with the admin role. Do not grant admin role based on signup form input.

## Run locally

```bash
npm install
npm run dev
```

## Routes

- `/signup` — create a customer account
- `/login` — sign in
- `/forgot-password` and `/reset-password` — password recovery
- `/account` — signed-in account view and sign out
- `/events`, `/shop` — published Supabase catalog
- `/admin/content` — admin-only event and clothing manager

The existing cart and checkout are still demo flows; payment processing and order persistence have not been connected to a payment provider or database.
