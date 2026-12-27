
# LunaOggi — Product, SEO & Technical Specification

## 1. Project Identity

- Brand: LunaOggi
- Domain: https://lunaoggi.com
- Contact: hello@lunaoggi.com
- Language: Italian (it-IT)
- Target country: Italy
- Timezone: Europe/Rome
- Framework: Astro
- Styling: Tailwind CSS v4
- Language: TypeScript
- Astronomy: astronomy-engine
- Hosting: Cloudflare Pages
- Monetization: Google AdSense, later

Build a premium, accurate, fast Italian lunar calendar website.

Primary goals:
1. Rank for Italian lunar phase and calendar searches.
2. Provide accurate daily and monthly astronomical information.
3. Deliver a useful, visually distinctive experience.
4. Support future AdSense monetization.

Follow DESIGN.md for all visual decisions.

## 2. Scope

Build:
- Today's lunar phase.
- Accurate lunar visualization.
- Monthly lunar calendars.
- Upcoming major lunar phases.
- Educational lunar guide.
- About, contact and privacy pages.
- Custom 404 page.
- Technical SEO infrastructure.
- Automated daily updates.

Do not build:
- User accounts.
- Database or backend.
- Horoscope or zodiac predictions.
- Personalized astrology.
- Location tracking.
- Paid subscriptions.
- CMS.
- Unnecessary APIs.
- Live advertising or analytics without approval.

Do not expand the scope without approval.

## 3. Architecture

Use Astro static output, reusable Astro components, TypeScript and Tailwind CSS v4.

Use astronomy-engine for astronomical calculations.

Verify the documented library API before implementation.

Requirements:
- Indexable HTML generated at build time.
- Minimal client-side JavaScript.
- Local assets.
- No unnecessary UI frameworks.
- No runtime external astronomy APIs.
- No unnecessary dependencies.
- No server adapter unless required.

## 4. Site Structure

| Route | Purpose |
|---|---|
| `/` | Today's lunar phase |
| `/calendario-lunare/` | Lunar calendar hub |
| `/calendario-lunare/[anno]/[mese]/` | Individual monthly calendars |
| `/prossime-fasi-lunari/` | Upcoming major lunar events |
| `/guida/` | Educational lunar guide |
| `/chi-siamo/` | About LunaOggi |
| `/contatti/` | Contact |
| `/privacy-policy/` | Privacy policy |
| `/404.html` | Custom 404 |

Use lowercase Italian slugs and trailing slashes for page routes.

Do not generate individual indexable pages for every day.

## 5. SEO Strategy

### 5.1 Primary Keyword

Homepage primary keyword:

**fase lunare oggi**

The homepage is the main destination for daily lunar phase searches.

Do not create competing pages targeting the same daily intent.

### 5.2 Homepage Keyword Cluster

Primary:
- fase lunare oggi

Supporting:
- luna oggi
- fase lunare di oggi
- luna di oggi
- fase della luna oggi
- fase della luna di oggi
- che fase lunare c'è oggi
- che luna c'è oggi
- luna attuale
- fase lunare attuale
- fase della luna attuale
- illuminazione luna oggi
- percentuale illuminazione luna
- età della luna oggi
- prossima luna piena
- prossima luna nuova

Use these naturally where relevant.

The homepage must answer the main daily query immediately, before long editorial content.

### 5.3 Calendar Hub Keyword Cluster

Route: `/calendario-lunare/`

Primary:
- calendario lunare

Supporting:
- calendario della luna
- calendario fasi lunari
- calendario lunare italiano
- calendario lunare [anno]
- calendario lunare mensile
- calendario lunare completo
- fasi lunari calendario
- calendario luna

The hub should organize available monthly calendars and explain how to use them.

Do not create a separate annual page unless it offers distinct value and is explicitly approved.

### 5.4 Monthly Calendar Keyword Cluster

Route: `/calendario-lunare/[anno]/[mese]/`

Primary:
- calendario lunare [mese] [anno]

Supporting:
- calendario luna [mese] [anno]
- fasi lunari [mese] [anno]
- fasi della luna [mese] [anno]
- luna piena [mese] [anno]
- luna nuova [mese] [anno]
- primo quarto [mese] [anno]
- ultimo quarto [mese] [anno]
- luna crescente [mese] [anno]
- luna calante [mese] [anno]

Example:
- calendario lunare dicembre 2026
- fasi lunari dicembre 2026
- luna piena dicembre 2026
- luna nuova dicembre 2026

Generate relevant titles, headings, descriptions and factual summaries dynamically for each month.

Never hardcode dates or phase events.

### 5.5 Upcoming Phases Keyword Cluster

Route: `/prossime-fasi-lunari/`

Primary:
- prossime fasi lunari

Supporting:
- prossima luna piena
- prossima luna nuova
- quando è la prossima luna piena
- quando è la prossima luna nuova
- prossima luna crescente
- prossimo primo quarto
- prossimo ultimo quarto
- date prossime fasi lunari
- prossimi eventi lunari

Focus on future events, dates and local times.

Avoid duplicating the homepage's daily content.

### 5.6 Educational Guide Keyword Cluster

Route: `/guida/`

Primary:
- fasi lunari

Supporting:
- fasi della luna
- otto fasi lunari
- ciclo lunare
- quanto dura il ciclo lunare
- luna crescente
- luna calante
- luna nuova
- luna piena
- primo quarto
- ultimo quarto
- falce crescente
- falce calante
- gibbosa crescente
- gibbosa calante
- perché cambia la luna
- come funzionano le fasi lunari
- differenza tra luna crescente e calante

Use these as educational topics, not a list of repeated keywords.

Explain each phase with a useful description and illustration.

### 5.7 Keyword Usage Rules

Use keyword clusters in:
- Page titles.
- Meta descriptions.
- H1 headings.
- Relevant H2 and H3 headings.
- Introductory paragraphs.
- Calendar summaries.
- FAQ answers.
- Internal link anchor text.
- Image alt text where descriptive and appropriate.

Requirements:
- Natural Italian grammar.
- Correct accents and spelling.
- One clear primary search intent per page.
- No keyword stuffing.
- No hidden SEO text.
- No arbitrary keyword density targets.
- No repetitive paragraphs written only for search engines.
- No doorway pages.
- No fabricated search volumes or keyword difficulty scores.
- No thin pages targeting minor keyword variations.

Keywords are editorial targets, not mandatory exact-match phrases.

Use natural variations when they improve readability.

## 6. Homepage

Route: `/`

H1:
Fase lunare di oggi

Include:
- Current Italian date.
- Today's named lunar phase.
- Accurate Moon visualization.
- Illumination percentage.
- Lunar age.
- Next major phase and date.
- Four upcoming major phase events.
- Link to current monthly calendar.
- Concise educational content.
- Visible FAQ section.

### Homepage SEO

Title:
Fase Lunare Oggi: Luna e Calendario Lunare | LunaOggi

Meta description:
Scopri la fase lunare di oggi, la percentuale di illuminazione, le prossime fasi e il calendario lunare aggiornato per l'Italia.

### Suggested section headings

- Fase lunare di oggi
- Prossime fasi lunari
- Calendario lunare del mese
- Come cambia la Luna durante il mese
- Domande frequenti sulla Luna

Use only one H1.

### Homepage FAQ topics

Answer relevant questions such as:
- Che fase lunare c'è oggi?
- Quanto è illuminata la Luna oggi?
- Quando sarà la prossima luna piena?
- Quando sarà la prossima luna nuova?
- La Luna è crescente o calante?
- Quanto dura un ciclo lunare?

Generate date-dependent answers from calculated data.

Do not hardcode answers that become outdated.

Keep answers visible and useful to users.

## 7. Astronomy Engine

Use astronomy-engine for:
- Lunar phase angle.
- Illuminated fraction.
- Major phase event timestamps.
- Lunar age.
- Upcoming lunar events.

Never invent astronomical data.

### Major phases

| Angle | Italian name |
|---|---|
| 0° | Luna nuova |
| 90° | Primo quarto |
| 180° | Luna piena |
| 270° | Ultimo quarto |

Find actual event timestamps using the library's phase-search functions.

Normalize angles to 0° through less than 360°.

Do not estimate event dates using a fixed 29.5-day cycle.

### Daily reference time

Determine the civil date in Europe/Rome.

For each calendar day:
1. Check whether a major phase event occurs on that local date.
2. If so, use that major phase as the day's named phase and its event timestamp as the reference time.
3. Otherwise, use 12:00 local time as the reference time.

For intermediate phases:

| Phase angle | Label |
|---|---|
| 0°–90°, excluding major events | Falce crescente |
| 90°–180°, excluding major events | Gibbosa crescente |
| 180°–270°, excluding major events | Gibbosa calante |
| 270°–360°, excluding major events | Falce calante |

These are broad intermediate phase categories.

The actual illuminated fraction and phase geometry must determine the Moon visualization.

Never use a fixed crescent image for an almost-full Moon.

### Illumination

Use the library's calculated illuminated fraction.

Convert to percentage and round to the nearest whole percent.

Clamp displayed values to 0–100%.

### Lunar age

Calculate elapsed time since the most recent actual new moon, using the same reference timestamp as the daily data.

Display in days to one decimal place.

Do not derive lunar age solely from phase angle.

### Upcoming events

Find the next four major phase events in chronological order.

For live upcoming events, compare event timestamps against the current time.

If an event already occurred today, show it separately as today's event rather than presenting it as still upcoming.

## 8. Timezone and Date Handling

Use Europe/Rome for all public dates and times.

Handle:
- CET.
- CEST.
- Daylight saving transitions.
- Month boundaries.
- Year boundaries.
- Leap years.
- Visitors in other timezones.

Use timezone-aware formatting and conversion.

Never hardcode UTC+1 or UTC+2.

Use Italian date formatting and a 24-hour clock.

Examples:
- 27 dicembre 2026
- domenica 27 dicembre 2026
- 14:35

The visitor's device timezone must not change the site's calendar date.

## 9. Daily Updates

Generate daily content during the static build.

Use GitHub Actions to trigger a Cloudflare Pages deploy hook.

Schedule:
`5 23 * * *`

This corresponds to:
- 00:05 the following day in CET.
- 01:05 the following day in CEST.

Support manual workflow execution.

Store the deploy hook URL as a GitHub Actions secret.

Never commit the hook URL.

Calculate the build date in Europe/Rome.

### Date freshness

A scheduled rebuild may be delayed or fail.

Implement a lightweight client-side check comparing the displayed date with the current Europe/Rome date.

Prefer precomputed daily data for a bounded period or a small client-side calculation module.

When the date changes, update together:
- Date.
- Phase name.
- Moon visualization.
- Illumination.
- Lunar age.
- Next phase.
- Upcoming event cards.
- Relevant calendar links.
- Date-dependent FAQ answers.

Refresh on page load, when the tab becomes active and when the local date changes.

Never update only the date while leaving yesterday's lunar data in place.

If fresh data is unavailable, show the actual last calculated date and remove claims that stale data represents today.

Keep useful, indexable HTML available without JavaScript.

## 10. Monthly Calendars

Generate the current year and following year at build time.

Use these month slugs:
- gennaio
- febbraio
- marzo
- aprile
- maggio
- giugno
- luglio
- agosto
- settembre
- ottobre
- novembre
- dicembre

Example:
`/calendario-lunare/2026/dicembre/`

Each monthly page includes:
- Unique H1.
- Month and year.
- Calendar grid starting on Monday.
- Daily lunar phase.
- Daily Moon visualization.
- Major lunar events.
- Event dates and local times.
- Previous and next month navigation.
- Relevant internal links.
- Factual monthly summary based on calculated events.

Use the same daily calculation rules as the homepage.

At the first and last generated months, disable or omit unavailable navigation controls.

Never link to nonexistent months.

### Monthly SEO

Title:
Calendario Lunare [Mese] [Anno] | LunaOggi

H1:
Calendario lunare di [mese] [anno]

Meta description example:
Consulta il calendario lunare di [mese] [anno]: date della luna piena, luna nuova, primo e ultimo quarto e fasi lunari giorno per giorno.

Suggested H2 headings:
- Fasi lunari di [mese] [anno]
- Quando sarà la luna piena di [mese]?
- Quando sarà la luna nuova di [mese]?

Include only sections that provide useful, accurate information.

Generate factual monthly summaries using actual event dates.

Do not reuse identical generic paragraphs across all monthly pages.

Do not create thin daily pages.

## 11. Calendar Hub

Route:
`/calendario-lunare/`

H1:
Calendario lunare

Title:
Calendario Lunare [Anno]: Fasi della Luna | LunaOggi

Include:
- Current month overview.
- Links to available monthly calendars.
- Year grouping.
- Upcoming major lunar events.
- Explanation of how to read the calendar.

Make this page distinct from individual monthly calendars.

Use descriptive internal links such as:
- Calendario lunare gennaio [anno]
- Calendario lunare febbraio [anno]

Do not use generic anchor text for every link.

## 12. Upcoming Phases

Route:
`/prossime-fasi-lunari/`

H1:
Prossime fasi lunari

Title:
Prossime Fasi Lunari: Luna Piena e Luna Nuova | LunaOggi

Show major lunar events for the next 90 days.

Each event includes:
- Phase name.
- Italian date.
- Local event time.
- Lunar illustration.
- Link to the relevant monthly calendar when available.

Sort events chronologically.

Apply the daily freshness strategy to this page.

Include clear answers to:
- Quando sarà la prossima luna piena?
- Quando sarà la prossima luna nuova?

Use calculated event timestamps.

## 13. Educational Guide

Route:
`/guida/`

H1:
Guida alle fasi lunari

Title:
Fasi Lunari: Le 8 Fasi della Luna Spiegate | LunaOggi

Explain:
- The eight commonly named lunar phases.
- Why lunar phases occur.
- Waxing versus waning.
- The lunar cycle.
- The difference between lunar phases and eclipses.
- How to use LunaOggi's calendar.

Use descriptive H2 and H3 headings.

Include relevant links to the homepage, calendar hub and upcoming phases.

Use accurate, natural Italian.

Do not present astrology, gardening traditions or health claims as established scientific facts.

## 14. Internal Linking

Create a clear internal linking structure.

Homepage links to:
- Current monthly calendar.
- Calendar hub.
- Upcoming phases.
- Educational guide.

Calendar hub links to:
- All generated monthly calendars.
- Upcoming phases.
- Educational guide.

Monthly pages link to:
- Previous month, when available.
- Next month, when available.
- Calendar hub.
- Relevant upcoming phases.

Upcoming phases links to:
- Relevant monthly calendars.
- Calendar hub.

Guide links to:
- Homepage.
- Calendar hub.
- Upcoming phases.

Use descriptive Italian anchor text.

Avoid excessive repeated links within the same content section.

All indexable pages must be reachable through normal HTML links.

## 15. Technical SEO

Every indexable page requires:
- Unique title.
- Unique meta description.
- One H1.
- Absolute canonical URL.
- Open Graph metadata.
- Twitter card metadata.
- Semantic HTML.
- Relevant internal links.
- Correct language declaration.

Production canonical origin:
`https://lunaoggi.com`

HTML language:
`it`

Open Graph locale:
`it_IT`

Never use a pages.dev URL as the production canonical.

Use descriptive image alt text for informative images.

Decorative images must have empty alt text or be hidden from assistive technology.

### Sitemap

Use Astro sitemap integration.

Expected sitemap index:
`https://lunaoggi.com/sitemap-index.xml`

Include only canonical, indexable pages.

Exclude:
- 404 pages.
- Redirects.
- Duplicate URLs.
- Non-indexable utility pages.

### Robots

Allow crawling of production content.

Reference the production sitemap in robots.txt.

Do not block important CSS or JavaScript.

### Structured data

Use valid JSON-LD where appropriate:
- WebSite.
- WebPage.
- BreadcrumbList on relevant inner pages.
- Publisher information only when factual.

Structured data must match visible content.

Do not invent ratings, reviews, author credentials or business details.

FAQ content must be visible to users.

Do not assume FAQ rich results will be available.

### Content quality

Prioritize useful, original information over word count.

Do not copy competitor content.

Do not generate mass-produced pages with minimal unique value.

Use factual lunar calculations to differentiate monthly pages.

Keep all public-facing content in Italian.

## 16. Domain and Duplicate URLs

Production:
`https://lunaoggi.com`

Configure Astro's site setting to the production domain.

Use it consistently for:
- Canonicals.
- Sitemap.
- Open Graph URLs.
- Structured data.
- Internal absolute URLs.

Cloudflare Pages preview URLs must not become competing indexed versions.

Configure appropriate noindex headers for pages.dev and preview deployments where supported.

Verify headers on actual production and preview URLs.

Never apply noindex to lunaoggi.com.

If redirects are introduced, verify that they do not create loops or redirect the production domain away from itself.

## 17. Performance

Targets:
- Lighthouse Performance: 95+.
- Accessibility: 100 where practical.
- Best Practices: 100 where practical.
- SEO: 100 where practical.

Prioritize:
- Fast initial HTML.
- Minimal JavaScript.
- Optimized lunar graphics.
- Local assets.
- Lazy loading below the fold.
- Explicit image dimensions.
- No unnecessary third-party scripts.
- Minimal layout shifts.

Do not sacrifice accuracy or accessibility for scores.

Avoid loading a large astronomy library on every page.

Reuse generated astronomical data where practical.

## 18. AdSense Readiness

Do not install live AdSense scripts yet.

Potential future placements:
- Below the main homepage answer.
- Between substantial content sections.
- Below monthly calendar content.

Never place ads:
- Over the Moon.
- Inside calendar day cells.
- Inside navigation.
- Adjacent to controls in a misleading manner.
- As fake navigation.
- As fake download buttons.

Do not display empty ad placeholders in production.

Before monetization:
- Review current Google publisher policies.
- Publish accurate privacy information.
- Implement required consent mechanisms for applicable regions.
- Add ads.txt using the actual publisher ID.
- Use a Google-certified CMP where required.
- Update cookie disclosures to match actual scripts.

Do not invent publisher IDs.

Do not claim guaranteed AdSense approval.

Do not load advertising or analytics before required consent.

## 19. Legal and Contact Pages

### Chi siamo

Explain the site's purpose, audience and astronomical calculation approach.

Do not invent an editorial team or professional credentials.

### Contatti

Display:
`hello@lunaoggi.com`

Provide a working mailto link.

Do not build a backend contact form initially.

### Privacy Policy

Describe actual data processing, hosting and third-party services.

Do not claim that no data is collected if hosting logs or third-party scripts exist.

### Cookie information

Disclose actual cookies and browser storage where applicable.

Create a separate cookie policy only if needed.

Flag missing legally required owner information before launch.

Do not invent legal details.

## 20. Error Page

Create a branded Astro 404 page.

H1:
Pagina non trovata

Include:
- Short Italian explanation.
- Link to homepage.
- Link to lunar calendar.

Return a genuine HTTP 404 status on Cloudflare Pages.

Do not create unnecessary static 400 or 500 pages.

## 21. Project Structure

Suggested structure:

src/
  components/
    Header.astro
    Footer.astro
    MoonVisual.astro
    PhaseCard.astro
    LunarCalendar.astro
    EventList.astro
    Breadcrumbs.astro
    FAQ.astro
  layouts/
    BaseLayout.astro
  lib/
    astronomy.ts
    dates.ts
    seo.ts
  pages/
    index.astro
    calendario-lunare/
      index.astro
      [anno]/
        [mese].astro
    prossime-fasi-lunari.astro
    guida.astro
    chi-siamo.astro
    contatti.astro
    privacy-policy.astro
    404.astro
  styles/
    global.css

public/
  favicon.svg
  favicon.ico
  apple-touch-icon.png
  og-image.png
  robots.txt
  _headers

.github/
  workflows/
    daily-rebuild.yml

astro.config.mjs
package.json
DESIGN.md
SPEC.md

Add files only when needed.

## 22. Deployment

Platform:
Cloudflare Pages

Build command:
`npm run build`

Output directory:
`dist`

Production branch:
`main`

Use static Astro deployment without a server adapter where possible.

Connect lunaoggi.com as the custom domain.

Daily rebuild:
GitHub Actions -> Cloudflare Pages deploy hook.

Document required environment configuration without exposing secrets.

Do not add Wrangler configuration for this static Pages deployment.

## 23. Testing

Before deployment:
- Install dependencies.
- Run npm run build.
- Run available tests.
- Verify generated routes.
- Verify sitemap and robots.txt.
- Verify canonical URLs.
- Verify internal links.
- Verify responsive layouts.
- Verify keyboard navigation.
- Verify genuine 404 responses.
- Verify production and preview indexing headers.
- Verify Italian spelling and keyword placement.
- Check for duplicate titles and descriptions.
- Check for competing search intents.

### Astronomy tests

Test:
- Known new moon.
- Known full moon.
- Known first quarter.
- Known last quarter.
- Phase angle normalization.
- Correct local date around midnight.
- CET and CEST conversion.
- Month and year boundaries.
- Leap years.
- Lunar age.
- Event ordering.
- Major event precedence.
- Agreement between displayed data and visualization.

Cross-check sample event timestamps against a reputable astronomical source.

Test the stale-date fallback and unavailable-data behavior.

Never hardcode fabricated lunar event dates.

## 24. Implementation Rules

Read DESIGN.md and SPEC.md before coding.

Implement only the specified scope.

Use reusable components and consistent Italian copy.

Do not add unnecessary packages, accounts, databases or external APIs.

Do not change the production domain to a preview URL.

Do not enable AdSense or analytics without approval.

Do not claim a feature is complete without verifying it.

Run the production build after implementation.

Final report:
- Files created or changed.
- Build result.
- Tests performed.
- Remaining deployment configuration.
- Limitations or unverified items.

