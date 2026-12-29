# FolioForge — Next.js Portfolio Builder

## Stack
Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth/Postgres, Razorpay server-side order API.

## Setup
1. Install Node.js 20+, then `npm install`.
2. Copy `.env.example` to `.env.local` and fill Supabase URL + anon key.
3. Run `supabase/schema.sql` in Supabase SQL Editor.
4. Enable Email provider in Supabase Auth. Add redirect URL `http://localhost:3000/auth/callback` and your production callback URL.
5. `npm run dev`.

## Razorpay test-mode foundation
Set `RAZORPAY_KEY_ID` to your test key ID and `RAZORPAY_KEY_SECRET` to its secret. `NEXT_PUBLIC_COMMERCE_ENABLED` stays `false` by default. The order route is server-side and uses fixed server amount 49900 paise (₹499). Verify route checks HMAC signature. Configure webhook URL `/api/razorpay/webhook` for `payment.captured` and set `RAZORPAY_WEBHOOK_SECRET`. Test using Razorpay test credentials.

Before production, add a customer-facing checkout component, amount/currency/order-state reconciliation, idempotent webhook event storage, refund handling, rate limiting, monitoring and automated tests. Do not enable payments until actual product details, price, delivery and support processes are in place. Never expose service-role or Razorpay secrets to browser code.

## Review pages
About, Pricing, Contact, Privacy, Terms and Cancellation/Refund pages are included as editable drafts. Replace all bracketed placeholders with your real legal business name, address, working support channels, effective dates and actual refund/fulfilment commitments. Confirm prices/features match what customers receive. These are starter policy drafts, not legal advice.

## Deploy
Push to GitHub, import into Vercel, set environment variables, set `NEXT_PUBLIC_SITE_URL` to the deployed HTTPS domain, and add production Supabase Auth redirect URL. Razorpay verification/activation is separate; deployment does not guarantee Live API access or approval.
