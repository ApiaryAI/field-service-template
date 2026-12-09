# Build order and accounts

How to take this template from a fresh copy to a live website for one business: what has to exist first, and the order to work in. It is written for an AI assistant doing the build and for the person supervising it.

The rules in the root `AGENTS.md` apply at every step. The most important one here: never invent a fact about the business. If a fact is missing, stop and ask.

## What is needed before starting

### Accounts

| Account | What it is for | Cost |
| --- | --- | --- |
| GitHub | Holds the site's code. "Use this template" makes the copy for a new business | Free |
| An AI coding assistant (Claude Code, Codex or similar) | Does the build. It must be the coding tool that can read and change files, not only a chat window | Paid subscription |
| Vercel | Hosts the site and rebuilds it on every change. Bot protection on the enquiry form also runs here | Check the current plans. Vercel's terms limit the free plan to personal or non-commercial use, so a business site normally needs the paid plan |
| Resend | Sends the enquiry form emails | Free tier is enough for an enquiry form |
| A domain registrar | The domain name, and access to its DNS settings | Yearly fee. A .com.au name usually needs an ABN or ACN |
| Google Workspace (recommended) or a free Google account | An email address at the business's own domain, and one login for Search Console and the Google Business Profile | Workspace is paid per user per month. A free Google account also works |

Optional, only if the business wants tracking: Google Analytics, Google Ads, Meta, PostHog. Each stays off until its ID is set (see `.env.example`).

The business should own every one of these accounts. Do not put a client's domain, Google profile or hosting under the builder's own account.

### Programs on the computer

| Program | What it is for |
| --- | --- |
| Node.js 22 (comes with npm) | Runs and builds the site |
| Git | Saves changes and sends them to GitHub |
| Python 3 | The search checks inside `npm run check` |
| ImageMagick | Converts photos to WebP |

### DNS records to expect

Three services each ask for records at the registrar. They sit side by side.

- Vercel: points the domain at the site. Vercel shows the exact records once the domain is added to the project (step 18).
- Resend: proves the domain so enquiry emails can be sent from it.
- Google Workspace: proves the domain and routes its email.

## The order

Work through the steps in order and make one commit per step. Run `npm run typecheck` after each change and `npm run check` at the end of each step from step 5 onward.

Steps marked **Ask the owner** need an answer only the business can give. Stop there until you have it.

### Find out (before touching the code)

1. **Collect the facts. Ask the owner.** Write them in a `FACTS.md` file kept outside `public/`: business name, ABN, licences and insurance, address, opening hours, phone numbers, email, services, areas served, staff, reviews, and the link to the Google Business Profile. Beside each fact note where it came from. Leave a fact out if it cannot be confirmed.
2. **Crawl the old website,** if there is one. Save every address it has and any wording worth keeping. The addresses are needed for redirects in step 17.
3. **Read the Google Business Profile. Ask the owner about any mismatch.** The name, address, phone number and category on the profile must match the site. Do not guess which one is right.
4. **Research what customers search for.** The searches decide the names and addresses of the service pages. An address is permanent once the site is live, so settle them now.

### Build

5. **Identity:** `content/site.ts`. Name, contacts, website address, area, logo. Set `localBusiness` only when the business has a public address and profile; it stays `null` otherwise.
6. **Colours and font:** `content/theme.css`. Use the business's real brand colours. Do not invent an accent.
7. **Photos:** rename each for what it shows, convert to WebP at the sizes in the root `AGENTS.md`, and write a description for each.
8. **Services:** `content/business.ts`, `content/service-pages.ts`, `content/service-menu.ts`.
9. **Page wording and enquiry form questions:** `content/copy.ts`, `content/enquiry.ts`.
10. **Sections:** `content/sections.ts`. Switch off every section that has no real content yet, then fill in the ones that do (licences, suppliers, history, values and so on).
11. **People, jobs, guides and news:** `content/employees.json`, `content/projects.json`, `content/guides/`, `content/news/`. Replace every sample, or switch its section off.
12. **Policies:** `content/policies.tsx`. Make them describe what this site actually does, and set `POLICY_UPDATED`.
13. **Checks:** `content/checks/seo.json`, `content/checks/projects.cjs`. Update the expected values to this business.
14. **Icons and link preview image:** `app/favicon.ico`, `app/icon.svg`, `public/icon.png`, `public/logo.svg`, `public/social.jpg`.

### Check

15. **Run `npm run check`.** Then read each kind of page at phone width, and add up the weight of the images on each.
16. **Search for leftovers:** `Example Trade`, `Yourtown`, `example.com`, `0400 000 000` and `example: true`. None may remain.

### Launch

17. **Redirects:** in `next.config.ts`, send every old address from step 2 to its new page.
18. **Launch settings. Ask the owner.** These steps need the owner's own logins, so the owner does them or does them with you watching.
    - **Vercel project:** in Vercel, import the GitHub repository as a new project, if that has not been done yet.
    - **Domain:** the owner buys the domain from whichever registrar they choose. Then add the domain to this Vercel project (Settings, Domains). Vercel shows the DNS records that domain needs. Enter exactly those records at the registrar and wait until Vercel shows the domain as valid. Use the records Vercel displays for this project; do not copy values from another site or from memory.
    - **Enquiry form email (Resend):** until this is done the form only opens the visitor's own email app. In Resend, add the business's domain, enter the DNS records Resend shows at the registrar and wait for it to show as verified. Create an API key. In the Vercel project (Settings, Environment Variables, Production) set `RESEND_API_KEY` to that key and `ENQUIRY_FROM_EMAIL` to a sender on the verified domain. Enquiries are delivered to `email` in `content/site.ts`.
    - **Page and speed statistics (Vercel):** in the Vercel project, switch on Web Analytics and Speed Insights, then set `NEXT_PUBLIC_VERCEL_ANALYTICS=1` and `NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS=1`. Both need both halves: the switch in Vercel and the setting.
    - **Other tracking, only if the business wants it:** Google Analytics, Google Ads, Meta Pixel and PostHog each stay off until their ID is set (names in `.env.example`). Setting any of them makes the cookie banner appear, and they load only after a visitor accepts. Update `content/policies.tsx` to name every service that is switched on.
    - **Search Console:** the owner adds the site in Search Console. If they choose the HTML tag method, put the token in `googleVerification` in `content/site.ts`.
    - **Redeploy after changing any setting.** Settings are read when the site is built, so a change does nothing until the next deployment. Keys never go in the repository.
    - Bot protection on the enquiry form (Vercel BotID, basic mode) is already in the code and needs no account or key.
19. **Send a real test enquiry** from the live site and confirm the email arrives.
20. **Google:** verify the site in Search Console and submit the sitemap. Point the Google Business Profile's website link at the new site.
21. **Write a handover note:** what is live, what is still switched off for lack of content, what was not verified, and what still needs the owner's answer.

## Why this order

- Facts and searches come first because every later step depends on them, and page addresses cannot be changed cheaply after launch.
- Identity and colours come before pages, so everything built afterwards already looks right.
- Sections are switched off before samples are replaced, so the checks can pass at every stage.
- Redirects, email settings and the test enquiry come last because they need the real domain.

## Structured data

The site writes its own structured data (business, services, people, articles, breadcrumbs) from the content files. Do not write any by hand.

The business entry is typed `LocalBusiness` when `site.localBusiness` is set and `Organization` when it is not (`lib/seo.ts`). The template has no setting for a more specific type such as a plumber or a law firm; adding one is a change to the engine, so ask before making it.
