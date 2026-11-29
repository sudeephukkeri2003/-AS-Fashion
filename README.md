# Product listing management

Review and run `supabase/products.sql` in the Supabase SQL Editor before using
product management. The script extends the existing `public.products` table
without deleting store data, adds a separate admin-only table for cost prices,
and creates the product image bucket and policies. It relies on the existing
`public.admin_users(user_id)` authorization table; add the store owner's Auth
user ID there to grant administration access.

Admins can add, edit, duplicate, search, filter, sort and delete catalog
products at `/admin/listings`. Product images are uploaded to the public
`product-images` bucket; upload and delete permissions are restricted to
authorized admins. Customers can read only active and available product rows.
The storefront catalog is loaded from Supabase; it has no hardcoded demo
product fallback.

Storefront browsing is public. Customers can choose **Sign in / Sign up** in
the navbar to register or access their account. Enable the Email provider and
customer sign-ups in Supabase Authentication settings. Admins use the same
login and must also be listed in `public.admin_users`. The React admin route is
for navigation and user experience only; database row-level security is the
authorization boundary for product changes and cost-price access.

The app also requires `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` in `.env`.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
