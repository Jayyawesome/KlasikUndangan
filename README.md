# Elegant Invite

Digital wedding invitation startup MVP built with Next.js, Supabase, and Stripe.

## What Is Built

- Public landing page
- Template catalog
- Template preview and package checkout
- Dashboard
- Structured invitation editor
- Public invitation page
- RSVP and wishes form
- Image upload placeholder for Supabase Storage
- Admin studio placeholder
- Stripe Checkout route
- Stripe webhook route
- Supabase SQL schema with RLS policies and seed data

## Local Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

The app works as a polished demo without keys. Checkout, auth, database writes, and storage need your own Supabase and Stripe keys.

## Supabase Setup

1. Create a Supabase project.
2. Copy project URL and publishable key into `.env.local`.
3. Copy the project secret/service key into `SUPABASE_SECRET_KEY`.
4. Open Supabase SQL editor.
5. Run the SQL files in `supabase/migrations`.
6. Create Storage buckets:
   - `template-thumbnails`
   - `invitation-media`
   - `custom-designs`
7. Enable email magic link auth.

Important: keep `SUPABASE_SECRET_KEY` server-only. Never prefix it with `NEXT_PUBLIC_`.

## CHIP Setup

This project currently uses CHIP Collect for checkout.

Required env vars:

```env
CHIP_SECRET_KEY=
CHIP_BRAND_ID=
CHIP_API_URL=https://gate.chip-in.asia/api/v1
SUPABASE_SECRET_KEY=
```

Checkout creates a CHIP Purchase and redirects the customer to the returned `checkout_url`.

Webhook/callback URL:

```text
/api/chip/webhook
```

For production, register this callback URL in CHIP:

```text
https://your-domain.com/api/chip/webhook
```

Listen for paid purchase events. The app updates `orders.status = paid` and unlocks the invitation by changing `invitations.status = draft`.

## Stripe Setup

Stripe files are still present as a fallback, but CHIP is the active checkout provider.

1. Create a Stripe account.
2. Enable Malaysia payments and FPX if available for your account.
3. Add these keys to `.env.local`:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

4. For local webhook testing:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

5. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## Product Build Order

1. Replace demo data with Supabase reads.
2. Create draft invitation before checkout.
3. Create pending order before checkout and pass `orderId` in Stripe metadata.
4. On webhook success, mark order `paid` and unlock editor.
5. Add real save action in editor.
6. Add Supabase Storage upload for gallery/custom designs.
7. Protect `/dashboard` with auth.
8. Protect `/admin` with `profiles.role = admin`.
9. Add 5-8 premium templates.
10. Deploy to Vercel.

## Recommended Launch Packages

- Essential: RM29
- Classic: RM49
- Signature: RM69

Add-ons:

- Upload own design: RM10
- Video cover: RM15
- Done-for-you setup: RM50-RM100

## Key Routes

- `/` landing
- `/catalog` template catalog
- `/templates/minimal-ivory` template preview
- `/dashboard` customer dashboard
- `/editor/demo-invitation` invitation editor
- `/i/aisyah-hakim` public invitation
- `/admin` admin studio
- `/auth` magic link sign-in
