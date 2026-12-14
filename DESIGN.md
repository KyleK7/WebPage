# Design system

The source of truth for the landing page. Tokens here are mirrored in
`app/globals.css` (`@theme`) — change them in both places. Business details
(name, phone, licence numbers, reviews) live in `lib/site.ts`, not in the
page.

## Who this is for

- **Subject:** an independent mortgage brokerage on Florida's Atlantic coast.
- **Audience:** home buyers — first-time buyers, veterans, condo buyers,
  self-employed borrowers, people building.
- **The page's job:** get a visitor to start an application or call.
- **The edge over competitors:** local broker sites are mostly menus of loan
  acronyms. This one answers the buyer's two real questions on the page
  itself: which loan fits me, and what will it cost a month.

## Concept: sunrise over the Atlantic, printed like a citrus crate label

An east-facing coast and a citrus-growing state. The identity borrows from
old Florida citrus crate labels and A1A motel signs: flat, saturated colour
blocks, a heavy condensed grotesque, a half-sun on a horizon. Flat ink, no
gradients, no glass, no drop shadows.

**The one bold thing** is the hero: a mangrove-green field with a huge orange
half-sun rising on the horizon behind the headline. Everything below it is
quiet and flat.

## Colour

| Token       | Hex       | Use                                                       |
| ----------- | --------- | --------------------------------------------------------- |
| `mangrove`  | `#0E3A36` | Hero/footer fields, all text on light surfaces            |
| `port`      | `#FF7F32` | Primary actions, the sun, selected states. Never body text|
| `salt`      | `#F1F6F3` | Page background (cool, not cream), text on mangrove       |
| `seaglass`  | `#BFE3DC` | Secondary surfaces, panels, hover on light                |
| `sun`       | `#FFD166` | Small highlights only (focus ring on dark, key figures)   |
| `tide`      | `#1F5C56` | Borders/dividers on mangrove, muted fills on dark         |

Rules

- Text is `mangrove` on light surfaces and `salt` on `mangrove`. No greys:
  muted text is `mangrove` at 70% opacity (`salt` at 75% on dark).
- `port` buttons carry `mangrove` text (contrast ≈ 4.9:1). Never white on port.
- No gradients, no shadows. Depth comes from colour blocks sitting next to
  each other.
- One `port` action per viewport where possible.

## Type

Two families, clearly different jobs.

| Role            | Family                 | Notes                                             |
| --------------- | ---------------------- | ------------------------------------------------- |
| Display, UI, numbers | **Bricolage Grotesque** (variable: `wght`, `wdth`, `opsz`) | Headlines at weight 800, width 75 (condensed). UI at 500–600, width 100. |
| Body / long copy | **Source Serif 4**     | 400, with 600 for emphasis. Line-height 1.6.      |

Scale (ratio ≈ 1.333, rem):

| Step      | Size                           | Line-height | Use                     |
| --------- | ------------------------------ | ----------- | ----------------------- |
| `hero`    | `clamp(3.25rem, 10.5vw, 9rem)` | 0.88        | Hero headline only      |
| `h2`      | `clamp(2.25rem, 5vw, 4.25rem)` | 0.95        | Section headlines       |
| `h3`      | `1.75rem`                      | 1.1         | Panel titles            |
| `lead`    | `1.375rem`                     | 1.45        | Intro paragraphs (serif)|
| `body`    | `1.125rem`                     | 1.6         | Default copy (serif)    |
| `ui`      | `1rem`                         | 1.3         | Buttons, tabs, labels   |
| `small`   | `0.875rem`                     | 1.5         | Legal, footnotes        |

Rules

- Sentence case everywhere. No all-caps labels, no letter-spaced eyebrows.
- Headlines: `letter-spacing: -0.02em`; don't colour or italicise one word.
- Body measure ≤ 62ch. Left-aligned throughout; nothing is centred.
- Figures in tables and the estimator use `font-variant-numeric: tabular-nums`.

## Spacing and layout

- 4px base. Use the steps `4 8 12 16 24 32 48 64 96 128`.
- Container: `max-width: 78rem`, side padding `24px` (mobile) / `48px` (≥768px).
- Section rhythm: `96px` top and bottom on desktop, `64px` on mobile.
- 12-column grid on desktop with deliberately uneven splits (7/5, 5/7, 4/8).
  No three-equal-column rows of cards.
- Sections change background colour edge to edge (mangrove → salt → seaglass
  → salt → mangrove) instead of using divider lines.

## Shape

| Thing            | Radius  |
| ---------------- | ------- |
| Buttons, tabs    | `999px` |
| Large panels     | `28px`  |
| Inputs, small tiles | `12px` |

The hero sun is a true half-circle. Nothing else is circular.

## Buttons

| Variant     | Look                                                          | Use                          |
| ----------- | ------------------------------------------------------------- | ---------------------------- |
| `primary`   | `port` fill, `mangrove` text, weight 600, `14px 28px` padding  | Start an application          |
| `secondary` | Transparent, 2px border in current text colour                | Call / text, see rates        |
| `quiet`     | Text only, 2px underline offset 4px                           | Inline links                  |

- Hover: primary shifts to `sun`; secondary fills with its border colour and
  inverts text. 150ms colour transition only — nothing moves or scales.
- Focus: 3px outline, `mangrove` on light / `sun` on dark, 3px offset.
- Labels say what happens: "Start my application", "Call or text us".
  No arrows appended to labels.
- Minimum hit area 44px.

## Panels (cards)

- A panel is a flat colour block with `28px` radius and `32px` padding
  (`24px` mobile). No border and no shadow when it sits on a different
  colour; a 1.5px `mangrove`/15% border only when it sits on its own colour.
- Panels are never repeated as a row of identical cards. Lists of similar
  things are tabs, tables, or stacked rows separated by a 1.5px rule.

## Selectors (tabs)

- Pill buttons in a wrapping row. Unselected: transparent with 1.5px
  `mangrove`/25% border. Selected: `mangrove` fill, `salt` text.
- Proper `tablist` / `tab` / `tabpanel` roles and arrow-key movement.

## Motion

- One orchestrated moment: on load the sun rises over the horizon (900ms,
  ease-out) and the headline settles. Nothing else animates on scroll.
- Motion in response to an action (switching tabs, moving a slider) is
  instant or ≤150ms.
- `prefers-reduced-motion: reduce` removes the sunrise.

## Voice

- Plain, local, direct. Say what a thing is, not how great it is.
- Use real programme numbers (3% down, 3.5% down). Never invent rates,
  fees, ratings or review counts.
- Reviews are our own clients' words, quoted exactly. Never borrow another
  company's reviews, claims or licence numbers.
- Never mention or disparage a competitor on the page.
- Any payment estimate states that it's principal and interest only and
  not a loan offer.
