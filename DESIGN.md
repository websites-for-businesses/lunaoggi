
# LunaOggi — Design System

## 1. Brand

- Brand: LunaOggi
- Domain: lunaoggi.com
- Contact: hello@lunaoggi.com
- Language: Italian
- Audience: Italy

LunaOggi is a lunar calendar inspired by a modern astronomical observatory. It should feel calm, precise, premium and easy to read.

The Moon is the visual centerpiece. Information should be immediately useful, not buried beneath decoration.

### Avoid

- Horoscope and mystical aesthetics.
- Purple gradients and excessive glow.
- Generic SaaS dashboards.
- Cartoon moons, emoji icons and inaccurate phase illustrations.
- Heavy glass effects, oversized cards and unnecessary animation.

## 2. Color System

Use CSS custom properties for all colors.

| Token | Hex | Usage |
|---|---|---|
| background | #080E1C | Main background |
| surface | #101B30 | Standard cards |
| surface-raised | #17253D | Elevated surfaces |
| border | #293B57 | Decorative borders |
| control-border | #5B7396 | Interactive controls |
| text-primary | #F1F5F9 | Headings and primary text |
| text-secondary | #B5C2D6 | Body and supporting text |
| text-muted | #93A4BE | Labels and metadata |
| accent | #8AB8F5 | Links, focus and selection |
| lunar-gold | #E9C878 | Highlighted major lunar events |
| lunar-light | #E4E8EF | Lunar highlights |

Maintain a consistent dark theme across all pages.

Use gold sparingly. Interactive elements must remain distinguishable from their surroundings. Verify actual foreground/background contrast.

## 3. Typography

Preferred font: Inter.

Fallback: system-ui, sans-serif.

Use locally hosted WOFF2 fonts where practical, with font-display: swap.

| Element | Desktop | Mobile |
|---|---|---|
| H1 | 48px | 34px |
| H2 | 30px | 24px |
| H3 | 22px | 20px |
| Main phase name | 32px | 26px |
| Body | 17px | 16px |
| Labels | 14px | 14px |
| Metadata | 13px | 13px |

- Headings: 600–700.
- Body: 400.
- Labels: 500.
- Body line height: approximately 1.6.
- Use tabular numerals for dates, times and percentages.
- Avoid excessive uppercase text.

## 4. Layout

- Maximum content width: 1200px.
- Editorial content width: approximately 760px.
- Mobile horizontal padding: 16px.
- Tablet horizontal padding: 24px.
- Desktop horizontal padding: 32px.

Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px.

Cards:
- 16px border radius.
- Thin decorative borders.
- Consistent internal spacing.
- Minimal shadows.
- Avoid unnecessary nested cards.

Use generous spacing between sections without pushing useful content too far down the page.

## 5. Header and Navigation

Desktop:
- LunaOggi logo on the left.
- Navigation on the right.
- Compact header with a subtle bottom border.

Navigation labels:
- Oggi
- Calendario lunare
- Prossime fasi
- Guida

Use a visible active-page state with an accent underline or equivalent indicator. Set aria-current="page" on the current page link.

Mobile:
- Keep the logo visible.
- Use an accessible menu toggle.
- Show all four navigation links in the expanded menu.
- Close the menu after navigation, on Escape and when clicking outside.
- Expose the expanded state to assistive technology.
- Avoid horizontal overflow.

## 6. Logo and Branding

Create a minimal lunar symbol paired with the LunaOggi wordmark.

The logo must:
- Work on dark backgrounds.
- Remain recognizable at favicon size.
- Use a clean, restrained monochrome treatment.
- Be consistent across the header, footer and social assets.

Required assets:
- SVG logo.
- SVG favicon.
- favicon.ico.
- Apple touch icon.
- Open Graph image, 1200 × 630.
- Branded social preview.

No framework logos or placeholder branding.

## 7. Homepage Hero

The hero must immediately answer:
- What is today's lunar phase?
- What is today's date in Italy?
- How illuminated is the Moon?
- When is the next major phase?

### Desktop

Use a balanced two-column composition.

Left:
- Italian date.
- H1: Fase lunare di oggi.
- Current phase name.
- Short explanatory sentence.
- Key lunar statistics.
- Link to the lunar calendar.

Right:
- Large realistic Moon visualization.
- Subtle atmospheric glow.
- Dark sky background.
- Accurate illuminated portion.

The Moon should be the strongest visual element. Keep decoration restrained.

### Mobile

Stack in this order:
1. Date.
2. H1.
3. Moon visualization.
4. Phase name and description.
5. Key statistics.
6. Calendar link.

Keep the hero compact enough to reach the next useful section without excessive scrolling.

## 8. Moon Visualization

Use a realistic, locally hosted lunar texture.

Requirements:
- New Moon: nearly dark disk.
- Full Moon: fully illuminated disk.
- Waxing phases: illumination on the right.
- Waning phases: illumination on the left.
- Smooth, geometrically accurate terminator.
- Conventional Northern Hemisphere presentation.
- No generic circular overlay that misrepresents illumination.
- No stars or decorative elements overlapping the Moon.

Use lightweight SVG, CSS masking or optimized canvas rendering.

The visualization must use the same reference time as the displayed illumination and phase data.

Provide accessible text describing the phase and illumination. Decorative texture elements must not be read separately by screen readers.

No external image requests at runtime.

## 9. Lunar Statistics

Primary statistics:
- Illuminazione
- Età della Luna
- Prossima fase

Display the next phase date alongside its name.

Use compact cards or rows with:
- Clear labels.
- Prominent values.
- Consistent line icons.
- Responsive spacing.

Additional statistics may appear below:
- Giorni alla prossima fase.
- Distanza dalla Terra, only if reliably calculated.

Do not use emoji as interface icons.

## 10. Italian Phase Labels

Use these labels consistently:

1. Luna nuova
2. Falce crescente
3. Primo quarto
4. Gibbosa crescente
5. Luna piena
6. Gibbosa calante
7. Ultimo quarto
8. Falce calante

Use the same labels in the hero, calendar, upcoming events and guide.

## 11. Upcoming Phases

Section title: Prossime fasi lunari.

Display four major lunar events in chronological order.

Each card includes:
- Small lunar illustration.
- Phase name.
- Italian date.
- Local event time.

Desktop: four equal columns.
Tablet: two columns.
Mobile: compact two-column or stacked layout.

Highlight the nearest upcoming event subtly.

Do not require horizontal scrolling to access events.

## 12. Monthly Calendar

Section title: Calendario lunare.

- Seven-column calendar grid.
- Monday as the first day of the week.
- Italian weekday abbreviations.
- Italian month names.
- Clear month and year heading.
- Previous and next month controls.
- Distinct styling for today.
- Visually identifiable major lunar events.

Each day cell contains:
- Day number.
- Small lunar phase illustration.
- Accessible phase information.

Today must have a visible border and accent background, not color alone.

At the first and last generated months, disable or omit the unavailable navigation control. Never link to a nonexistent month.

Mobile:
- Keep all seven columns visible.
- Use smaller illustrations and compact spacing.
- Provide a readable event list below the grid.
- Avoid horizontal page overflow.

## 13. Educational Content

Use editorial sections rather than repetitive promotional cards.

Include:
- Explanation of the current phase.
- How the lunar cycle changes.
- Difference between waxing and waning.
- Relevant links to the calendar and guide.

Use short paragraphs, clear headings and comfortable line lengths.

Keep FAQ answers readable and accessible using expandable sections.

## 14. Buttons and Controls

Primary buttons:
- Accent background.
- Dark text.
- Medium font weight.
- 10–12px corner radius.

Secondary buttons:
- Dark surface.
- Visible control border.
- Light text.

All interactive elements require:
- Hover state.
- Visible keyboard focus.
- Appropriate disabled state.
- Comfortable touch targets, preferably 44px.

Do not rely on color alone to communicate state.

## 15. Footer

Include:
- LunaOggi wordmark.
- Short Italian description.
- Calendario lunare.
- Guida.
- Chi siamo.
- Contatti.
- Privacy Policy.
- Cookie Policy, when applicable.
- Copyright year.

Contact: hello@lunaoggi.com

Keep the footer compact and consistent across pages.

## 16. Accessibility

Target WCAG 2.2 AA.

- Semantic HTML.
- One H1 per page.
- Logical heading order.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Sufficient text and control contrast.
- Accessible names for icon buttons.
- Reduced-motion support.
- No information conveyed through color alone.
- Decorative graphics hidden from assistive technology.

## 17. Motion

Use subtle transitions of approximately 150–200ms.

Allowed:
- Button hover.
- Menu opening.
- Small card transitions.

Avoid:
- Continuous animations.
- Parallax.
- Animated star fields.
- Large entrance animations.
- Motion that delays content.

## 18. Advertising Layout

Advertising will be activated later.

- Never display empty advertising placeholders in production.
- Never place ads over the Moon.
- Never place ads inside calendar cells or navigation.
- Avoid ads above the main answer on mobile.
- Reserve appropriate dimensions when ads are enabled to minimize layout shifts.
- Clearly distinguish advertising from editorial content.

Advertising implementation rules belong in SPEC.md.

## 19. Error Page

Create a branded 404 page.

Heading: Pagina non trovata

Include:
- Short Italian explanation.
- LunaOggi lunar illustration.
- Link to homepage.
- Link to lunar calendar.

Maintain the same typography, colors and navigation as the rest of the website.

## 20. Visual Acceptance

The finished website must:
- Feel like a premium astronomical observatory.
- Make the Moon the visual centerpiece.
- Remain readable on small screens.
- Use consistent Italian labels.
- Maintain accurate lunar illustrations.
- Provide clear navigation and accessible controls.
- Avoid unnecessary decoration and visual clutter.
- Maintain a consistent design across every page.

Review the homepage, monthly calendar, guide, mobile navigation and 404 page before declaring the design complete.
