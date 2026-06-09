# Klasik Undangan Website Workflow

This file explains how the website works from customer visit to published digital invitation.

## 1. Visitor Flow

1. Customer opens the landing page at `/`.
2. Customer browses available invitation designs at `/catalog`.
3. Customer previews a design at `/templates/[slug]`.
4. Customer chooses a package and starts checkout.
5. After successful payment, the invitation becomes available in the dashboard.
6. Customer edits invitation details in the editor or studio.
7. Customer publishes the invitation.
8. Guests open the public invitation link at `/i/[slug]`.
9. Guests submit RSVP and wishes from the invitation page.

## 2. Main App Routes

| Route | Purpose |
| --- | --- |
| `/` | Public landing page |
| `/catalog` | Template catalog |
| `/templates/[slug]` | Template preview and package checkout |
| `/studio` | Simple customer-facing builder with live mobile preview |
| `/auth` | Sign in and sign up |
| `/dashboard` | Customer invitations |
| `/editor/[invitationId]` | Full invitation editor |
| `/i/[slug]` | Published public invitation |
| `/admin` | Admin template management |

## 3. Payment Flow

1. Customer clicks checkout.
2. `/api/checkout` creates an order and CHIP payment purchase.
3. Customer pays on CHIP.
4. CHIP calls `/api/chip/webhook`.
5. Webhook marks the order as `paid`.
6. Paid invitation is unlocked for editing and publishing.

## 4. Data Flow

1. Supabase Auth manages users.
2. Supabase Database stores templates, invitations, orders, RSVPs, and wishes.
3. Supabase Storage stores uploaded invitation images.
4. Public invitation pages read only published invitations.

## 5. Template Flow

1. Template metadata lives in `src/lib/data.ts`.
2. Generic invitation preview uses `src/components/PublicInvitationExperience.tsx`.
3. Motion Serene design uses `src/components/templates/MotionSereneTemplate.tsx`.
4. Studio style selection is handled in `src/components/StudioTemplateEditor.tsx`.

## 6. Local Development

```powershell
npm.cmd run dev
```

Open:

```text
http://localhost:3000
```

Before pushing changes:

```powershell
npm.cmd run lint
npm.cmd run build
git status
```

## 7. Deployment

Production is intended for Vercel.

Required environment variables:

```text
NEXT_PUBLIC_APP_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
SUPABASE_SECRET_KEY
CHIP_SECRET_KEY
CHIP_BRAND_ID
CHIP_API_URL
ADMIN_EMAILS
```
