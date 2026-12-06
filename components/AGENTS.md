# components/ — building blocks

Components lay things out. They take data from `lib/` and wording from `content/`, and hold neither. Read the top-level `AGENTS.md` first; its "Components: the house look" section sets the look every component follows.

## Rules for this folder

- Look for an existing component before writing a new one. `LinkedPhotoCard` covers any photo + label + title + summary + button card.
- Server components by default. `'use client'` only where the browser is needed. Keep client components small: their code is sent to every visitor.
- Props are typed inline. A component that can sit at different depths takes the heading level as a prop.
- No inline styles (except values passed as CSS variables), no CSS modules. Styles go in `app/globals.css` under the component's heading, with classes starting `hk-`.
- An optional section's component returns `null` when the section is off or its list is empty.
- Build the still version first; movement runs only under `html.motion-on`.

## Files

| File | What it is | Runs in |
| --- | --- | --- |
| `blocks.tsx` | `Arrow`, `PageHero` (grey page heading), `ContactList`, `Cta` (call-to-action band), `Footer` | server |
| `Header.tsx` | Top bar, dropdown menus, phone menu | browser |
| `Brand.tsx` | `Logo` and `Brand` (logo link to home), from `site.logo` | server |
| `HeroLogo.tsx` | The large logo in the home hero | server |
| `Breadcrumbs.tsx` | Breadcrumb links and their structured data | server |
| `Sections.tsx` | The optional section blocks: emergency bar, testimonials, latest news, news list, staff cards, team, history timeline, awards, downloads, service areas, licence and insurance cards, supplier cards | server |
| `ServiceCards.tsx` | Service picture cards, same card on Home and Services | server |
| `RecentProjects.tsx` | `ProjectCard` and the recent projects block | server |
| `LinkedPhotoCard.tsx` | The shared whole-card-is-a-link photo card | server |
| `Team.tsx` | `EmployeePortrait`, `CareerTimeline`, `TeamProfile` | server |
| `GuideImage.tsx` | A guide's photo at the right sizes | server |
| `ClientsCarousel.tsx` | Client logos moving round an ellipse; a plain grid without motion | browser |
| `Gallery.tsx` | Photo grid with a lightbox | browser |
| `Enquiry.tsx` | The enquiry form, including photo upload | browser |
| `EnquiryPanel.tsx` | Contact details beside the form; decides whether direct sending is on | server |
| `Policy.tsx`, `PolicyNav.tsx` | Layout and tabs for the four website policies | server, browser |
| `BusinessPolicy.tsx` | Layout for the business's own policies | server |
| `PrintButton.tsx` | "Print or save as PDF" | browser |
| `Tracking.tsx` | Consent banner and every analytics and ad tag. The only place a tracking script may be added | browser |
