# BostonX Marketing Website

Premium multi-page website for BostonX Marketing, a digital growth agency focused on ads, social media, websites, landing pages, SEO, AEO, and commercial video.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Run Locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Project Structure

- `app/` - page routes, metadata, and global styles
- `components/` - reusable UI components
- `data/services.ts` - service content used across cards, pages, form dropdowns, and footer links
- `data/faqs.ts` - FAQ content
- `data/caseStudies.ts` - work page and homepage work previews
- `data/insights.ts` - insights page content
- `public/logo-bxm.png` - transparent BostonX Marketing logo asset

## Editing Services

Update `data/services.ts`. Each service controls:

- service card content
- dynamic service detail route at `/services/[slug]`
- contact form service dropdown
- footer service links

Keep slugs stable if URLs are already shared.

## Editing FAQs

Update `data/faqs.ts`. The FAQ page automatically groups categories and supports search/filter UI.

## Updating Contact Details

Update `data/contact.ts` for:

- email
- Facebook URL
- Instagram URL

## Enquiry Form Backend Notes

The contact form posts to `/api/contact` and sends:

- a lead notification to `CONTACT_TO_EMAIL`
- an instant acknowledgement email to the visitor

Create `.env.local` from `.env.example` and add your SMTP details:

```bash
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=team@bostonxmarketing.com
SMTP_PASS=your_smtp_password_or_app_password
SMTP_FROM="BostonX Marketing <team@bostonxmarketing.com>"
CONTACT_TO_EMAIL=team@bostonxmarketing.com
```

Restart the dev server after changing `.env.local`.

For Hostinger/Horizons hosting, add these as environment variables in the project settings. The `SMTP_PASS` must be the real mailbox password or app password for `team@bostonxmarketing.com`; without that secret, no platform can send real confirmation emails from your domain.

Future backend additions can save leads to a CRM or Google Sheet, trigger WhatsApp notifications, and add spam protection.

## Deploy

Deploy with any Next.js-compatible host such as Vercel, Netlify, or a Node server.

```bash
pnpm build
pnpm start
```
