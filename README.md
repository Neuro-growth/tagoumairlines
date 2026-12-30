# Tagoum Aviation — Next.js website

A responsive premium aviation company website for Tagoum Aviation, operating in South Africa. The visual direction is inspired by premium aviation brokerage websites while using original Tagoum Aviation branding and copy.

## Included
- Tagoum Aviation branded responsive homepage.
- Services: aircraft sales, acquisition, brokerage and management.
- Aircraft catalogue with new and pre-owned sample classifications.
- Individual aircraft detail pages and enquiry form.
- WhatsApp contact and enquiry handoff to +27 64 553 1866.
- Optional email delivery through Resend once a company inbox is provided and configured.

## Run locally
1. Install Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.

## Before launch
- Add the approved Tagoum Aviation logo and brand assets.
- Replace all illustrative aircraft entries in `lib/aircraft.ts` with verified aircraft, actual photographs, correct specifications, condition, location and availability. Current listings are demonstration placeholders, not live stock.
- Confirm the WhatsApp number is correct and business-enabled.
- Supply the company enquiry email, then configure `ENQUIRY_TO_EMAIL`, `RESEND_API_KEY` and a verified `ENQUIRY_FROM_EMAIL` for email delivery. Until then, enquiries are handed off to WhatsApp.
- Add verified company profile/about copy, physical address if appropriate, privacy policy, terms, social links and favicon.
- Test the form, WhatsApp handoff, mobile layout and all aircraft information before publishing.

## Add or edit aircraft
Edit the `aircraft` array in `lib/aircraft.ts`. Each entry needs a unique slug, name, category, condition (`New` or `Pre-owned`), year, location, summary, image URL and specifications. Keep all details accurate and approved before publishing.
