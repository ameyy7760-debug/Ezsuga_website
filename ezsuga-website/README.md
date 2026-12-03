# EZSUGA PRIVATE LIMITED — Corporate Website

Premium, responsive corporate website for **EZSUGA PRIVATE LIMITED**, a
multidisciplinary business group across talent, technology, education and
sustainability.

> Learn. Hire. Innovate. — Empowering Talent. Enabling Innovation. Driving Growth.

## Technology Stack

- [Next.js 16](https://nextjs.org/) (App Router, static export)
- React 19 + TypeScript
- Tailwind CSS v4
- Lucide icons

No backend, database or authentication — this is a static corporate
informational website, ready for Vercel or Cloudflare Pages.

## Prerequisites

- Node.js 20+
- npm 10+

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open <http://localhost:3000>.

## Production Build

```bash
npm run build
```

The static site is exported to `out/`. Preview it locally with:

```bash
npm run serve        # http://localhost:8080
npm run serve 5000   # custom port
```

## Deployment

- **Vercel** — import the repository; the defaults work (`next build`).
- **Cloudflare Pages** — build command `npm run build`, output directory `out`.
- Any static host — upload the contents of `out/`.

## Project Structure

```
src/
  app/                 Pages (home, about, companies, capabilities,
                       leadership, careers, contact, privacy, terms)
  components/          Reusable UI (Navbar, Hero, CompanyCards, Leadership, …)
  data/                ★ Central configuration — edit content here
    site.ts            Company identity, domain, contact details, vision/mission
    companies.ts       Business ecosystem cards & profiles
    leadership.ts      Leadership names, designations, photos, bios
    capabilities.ts    Corporate capabilities grid
public/
  images/leadership/   Leadership photographs
  robots.txt           ★ Update the sitemap host when the domain is confirmed
  sitemap.xml          ★ Update URLs when the domain is confirmed
scripts/serve.js       Local static preview server
```

## How to Update Content

### Update leadership details

Edit [`src/data/leadership.ts`](src/data/leadership.ts). Each profile has
`name`, `designation`, `photo`, optional `bio`, and an optional
`imagePosition` to fine-tune cropping. To replace a photograph, drop the new
file into `public/images/leadership/` and update the `photo` path.

### Add a new company

Append an entry to [`src/data/companies.ts`](src/data/companies.ts) — the
homepage cards, the Our Companies page and the footer all render from this
file automatically.

### Configure company website links

Set the URL in `companies.ts` (`websiteUrl`), or via environment variable
for Linkproweb:

```bash
NEXT_PUBLIC_LINKPROWEB_URL=https://<confirmed-domain>
```

While a company's `websiteUrl` is empty, its CTA links to the detailed
profile on the Our Companies page (never to a non-existent site). Companies
with `status: "coming-soon"` display a Coming Soon badge instead of a link.

### Corporate domain

The site is configured for `https://www.ezsuga.com` (see `siteUrl` in
`src/data/site.ts`, plus `public/robots.txt` and `public/sitemap.xml`).
Override with `NEXT_PUBLIC_SITE_URL` if the domain ever changes.

### Configure contact details & the enquiry form

Edit `siteConfig.contact` in [`src/data/site.ts`](src/data/site.ts) — the
registered-office address is a placeholder until confirmed. To activate
the contact form, set a form-service endpoint (e.g. Formspree):

```bash
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/<id>
```

Until configured, the form honestly tells visitors to email directly
instead of faking a submission.

### Replace general images

Place new assets under `public/images/<section>/` and reference them from
the relevant component or data file. The source leadership photographs are
preserved in the repository root at `../Leaders_images/`.

## Notes

- Leadership photographs are the actual supplied portraits — do not replace
  them with stock or AI-generated images.
- The MOA is a draft: the site deliberately avoids claiming incorporation
  formalities, subsidiaries or regulatory approvals are complete, and never
  publishes subscriber addresses or shareholding details.
