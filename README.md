# Casa Solara

A responsive hospitality landing page with Supabase email/password authentication and reservation requests.

## Run locally

Serve this folder over HTTP (ES modules do not work reliably from `file://`). For example:

```sh
npx serve .
```

## Connect Supabase

1. Create a Supabase project.
2. Copy the project URL and public anon key from **Project Settings → API** into `supabase-config.js`.
3. Run the SQL in `supabase-setup.sql` in the Supabase SQL Editor. It creates the reservations table and row-level security policies.
4. In **Authentication → URL Configuration**, set the site URL and allowed redirect URLs for your local and deployed site.
5. In **Authentication → Providers → Email**, configure email confirmation to match your preferred sign-up flow.

The browser anon key is public by design. Never use a Supabase `service_role` key in this website. Keep row-level security enabled.

Reservations submitted from the search form are request records, not confirmed bookings. A real booking flow should add availability, pricing, and payment handling before confirming a stay.

## Deploy to GitHub Pages

Push this project to a GitHub repository on the `main` branch, then open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. The workflow at `.github/workflows/deploy.yml` publishes the static site after each push to `main`.

The Supabase URL and anon key are meant to be embedded in the public frontend; apply the database policies above and never add private credentials to the repository.
