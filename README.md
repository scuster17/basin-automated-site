# Basin Automated website

A Vercel-ready Next.js lead-generation website for Basin Automated.

## What is included

- Modern homepage tailored to Basin Automated's positioning and logo theme
- Industry landing pages for industrial, home services, and restaurants and hospitality
- Contact page with a custom lead form
- Server route that can send leads to **HubSpot** and also to a **Make** webhook
- SEO foundation with metadata, sitemap, robots, and local business structured data
- Clean structure that is easy to extend into more service, city, or industry pages

## Recommended architecture

**Website:** Next.js on Vercel  
**CRM:** HubSpot  
**Automation:** Make  
**Registrar / DNS:** Squarespace can stay in place  
**Optional later:** Supabase for custom portal data, dashboard data, or lead enrichment logs

## 1) Install locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## 2) Current contact info already inserted

The site now uses:

- Brittaney Clapp
- `bclapp@basinautomated.com`
- `307.299.8490`

Before launch, review any CTA wording or copy blocks you want adjusted.

## 3) Create the HubSpot form

In HubSpot, create one form for the website.

Recommended fields:

- firstname
- lastname
- email
- company
- phone
- industry (custom property)
- service_interest (custom property)
- project_brief (custom property)

If you want different internal property names, that is fine. Just change the environment variables below.

## 4) Environment variables

Create `.env.local` for local work, or add these in Vercel Project Settings.

```env
NEXT_PUBLIC_SITE_URL=https://basinautomated.com
HUBSPOT_PORTAL_ID=
HUBSPOT_FORM_ID=
HUBSPOT_ACCESS_TOKEN=
HUBSPOT_INDUSTRY_FIELD=industry
HUBSPOT_SERVICE_FIELD=service_interest
HUBSPOT_MESSAGE_FIELD=project_brief
MAKE_WEBHOOK_URL=
```

### Notes

- `NEXT_PUBLIC_SITE_URL` should be your live production URL.
- `HUBSPOT_PORTAL_ID` is your HubSpot portal ID.
- `HUBSPOT_FORM_ID` is the form GUID for your site form.
- `HUBSPOT_ACCESS_TOKEN` should be a private app token or OAuth access token with the required forms scope.
- The three `HUBSPOT_*_FIELD` values should match the internal property names you use in HubSpot.
- `MAKE_WEBHOOK_URL` is optional, but recommended.

## 5) Make scenario setup

Recommended scenario:

1. Trigger: **Custom webhook**
2. Action: **Create or update contact in HubSpot** (optional if the site is already writing to HubSpot)
3. Action: **Send notification** to Gmail, Google Chat, Slack, or SMS
4. Action: **Create database item in Notion** for intake or project queue
5. Action: **Create task** or send internal summary if needed

Recommended routing for your team:

- send the notification to Brittaney Clapp
- include a short summary plus direct links to HubSpot and the original page URL
- optionally create a Notion intake item for follow-up

Recommended payload fields from the website route:

- source
- submittedAt
- lead.fullName
- lead.email
- lead.company
- lead.phone
- lead.industry
- lead.service
- lead.message
- lead.pageUri
- lead.pageName
- lead.ipAddress

## 6) Deploy to Vercel

### Option A: GitHub + Vercel dashboard

1. Create a new GitHub repository
2. Push this project into it
3. In Vercel, add a new project
4. Import the GitHub repository
5. Add the environment variables in the Vercel project
6. Deploy

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

## 7) Point the Squarespace-managed domain to Vercel

You do **not** need to transfer the domain.

Recommended path:

1. Add `basinautomated.com` and `www.basinautomated.com` to the Vercel project
2. Let Vercel tell you the exact DNS records required
3. In Squarespace, open the domain DNS settings
4. Remove old web-hosting records that conflict
5. Add the Vercel DNS records
6. Wait for DNS propagation
7. Set your preferred redirect between root and `www`

## 8) Launch checklist

- Test the homepage CTA
- Test the contact page form
- Confirm the lead appears in HubSpot
- Confirm the Make webhook fires
- Confirm Brittaney receives the notification
- Confirm the correct canonical domain is set
- Confirm the sitemap is live at `/sitemap.xml`
- Confirm robots is live at `/robots.txt`
- Confirm mobile spacing and form usability

## 9) Good next expansions

- city or service-area landing pages
- separate service pages for websites, SEO, and automations
- case studies
- a booking page
- HubSpot tracking code or analytics tools
- a project estimator or audit tool

## File map

- `app/page.tsx` home page
- `app/contact/page.tsx` contact page
- `app/industries/[slug]/page.tsx` industry pages
- `app/api/lead/route.ts` lead handling
- `components/LeadForm.tsx` front-end form
- `lib/site-data.ts` core content and config


## Vercel build note

If Vercel shows an npm install failure, make sure the repo does not include an old `package-lock.json` generated from another registry. This project intentionally omits the lockfile so Vercel can generate a fresh dependency tree from the public npm registry during deployment.
