# Gladys Aforo Foundation — Website

A Next.js 14 (App Router) rebuild of the foundation's site, in a green &
white palette, styled with the clean, editorial feel of the Christie Brown
reference site.

## Pages
- `/` — Home (hero, mission, programs, gallery preview)
- `/about` — Story, mission & vision, leadership
- `/programs` — All programs
- `/gallery` — Full photo gallery with lightbox (includes the newly added photos)
- `/request-support` — Form for nurses/hospital staff to request funds or support
- `/donate` — Mobile money donation interface (MTN / Telecel / AirtelTigo)
- `/contact` — Address, phone, email

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in real SMTP credentials
npm run dev
```

Visit http://localhost:3000

## Making the forms actually send email

Both `/request-support` and `/donate` post to API routes
(`app/api/request-support`, `app/api/donate`) that email
**philipjosiah252022@gmail.com** and **ayamusah@yahoo.com** via
`lib/mailer.ts`. Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
in `.env.local` — until then, submissions are only logged to the server
console so you can still test the flow locally.

Gmail note: you'll need an "App Password" (not the normal Gmail password) —
turn on 2-Step Verification, then create one at
myaccount.google.com/apppasswords.

## Making the donation portal accept real payments

`/donate` is currently a **UI-only mobile money flow**: it collects
network, amount, and phone number, then shows a "check your phone" message
and emails the foundation. It does **not** move real money yet.

To accept live mobile money payments, connect `app/api/donate/route.ts` to
a licensed Ghanaian payment aggregator's API, for example:
- **Paystack** (Mobile Money charge API)
- **Hubtel** (Receive Money API)
- **Flutterwave** (Mobile Money Ghana API)

Each provider gives you a secret key to store as an environment variable
and a server SDK/REST endpoint to trigger the USSD prompt on the donor's
phone. Swap the current mock logic in that route for the provider's charge
call once you've registered a merchant account.

## Editing contact info, phone numbers, email addresses

All of it lives in one place: `lib/site-config.ts`.

## Images

`public/images/` contains the photos already on the original site plus the
three newly supplied hospital-visit photos, deduplicated. Add more by
dropping files into that folder and referencing them from
`app/gallery/page.tsx`.

## Deploying

This is a standard Next.js app — deploy it to Vercel, Netlify, or any
Node hosting. Set the SMTP environment variables in your hosting
provider's dashboard the same way you would in `.env.local`.
