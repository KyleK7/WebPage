# Design system — Coastal Editorial & Modern FinTech

The source of truth for every route. Tokens are mirrored in
`app/globals.css` (`@theme`); change them in both places.

## Brand placeholders

The loan officer's name is set: Kyle Kling (`site.name`, `site.firstName`).
Replace the remaining bracketed strings before launch. They are defined
once in `lib/site.ts` and rendered everywhere from there.

| Placeholder             | Meaning                                  |
| ----------------------- | ---------------------------------------- |
| `[LENDER_NAME]`         | Company / lender                         |
| `[INDIVIDUAL_NMLS]`     | Shown as `NMLS #[INDIVIDUAL_NMLS]`       |
| `[COMPANY_NMLS]`        | Shown as `Company NMLS #[COMPANY_NMLS]`  |
| `[PHONE_NUMBER]`        | Call and text number                     |
| `[EMAIL_ADDRESS]`       | Direct email                             |
| `[LICENSED_STATES]`     | States the officer is licensed in        |
| `[CALENDLY_URL]`        | 15-minute strategy call booking link     |

Still sample content, to replace before launch:

- **Reviews** (`app/page.tsx`): three sample reviews with a visible
  "sample" notice. Swap in real borrower quotes, then set
  `SAMPLE_REVIEWS` to `false`.
- **Booking** (`components/BookingPreview.tsx`): day and time are
  preferences sent to `/pre-approve?call=`; once `[CALENDLY_URL]` is a real
  link the button opens it instead.

Fixed copy: title "Senior Mortgage Loan Officer"; primary market
"Port Orange & Volusia County, FL".

## Who this is for

- **Subject:** one named loan officer serving Port Orange, Daytona Beach and
  Greater Volusia County, Florida.
- **Audience:** local home buyers, veterans, self-employed borrowers and
  investors, mostly on a phone.
- **The site's job:** start a pre-approval, or call/text directly.
- **Tone:** authoritative, warm, trustworthy. A person, not a bank.

## Colour

| Token            | Hex       | Use                                                     |
| ---------------- | --------- | ------------------------------------------------------- |
| `navy`           | `#102A43` | Headlines, dark sections, footer, selected states       |
| `navy-700`       | `#243B53` | Borders and muted fills on navy                         |
| `sand`           | `#FAF8F5` | Page background; text on navy                           |
| `sand-200`       | `#F1ECE4` | Quiet panels on sand                                    |
| `line`           | `#E3DBCF` | Hairlines and dividers only                             |
| `control`        | `#7B8794` | Borders of inputs, choice tiles and toggles (3.8:1 on white) |
| `ink`            | `#1F2933` | Body text                                               |
| `muted`          | `#52606D` | Secondary text (6.0:1 on sand)                          |
| `terracotta`     | `#C05621` | Primary CTA fill only (white text, 4.6:1)               |
| `terracotta-700` | `#9C4221` | CTA hover; terracotta used as text on sand (6.2:1)      |
| `teal`           | `#2C7A7B` | Secondary accent: confirmations, progress, data marks   |
| `teal-100`       | `#DCEFEC` | Reassurance and note backgrounds                        |

Rules

- Terracotta fill is reserved for the one primary action in view. As text on
  sand use `terracotta-700`, never `terracotta` (4.3:1 fails AA).
- Body text is `ink` on sand, `sand` on navy. Secondary text is `muted` on
  sand, `sand` at 80% on navy. Nothing lighter.
- No gradients as decoration, no purple, no glass, no blur or glow, no
  bank blue.
- Shadows: none. Separation comes from hairlines and the sand/navy/white
  surfaces.

## Type

| Role                      | Family       | Notes                                           |
| ------------------------- | ------------ | ----------------------------------------------- |
| Headlines, quotes, figures| **Fraunces** (variable, optical size) | Weight 500; `letter-spacing: -0.015em` |
| Body, UI, numbers         | **Plus Jakarta Sans** (variable) | 400 / 500 / 600 / 700; ships true tabular numerals |

| Step    | Size                             | Line-height | Use                      |
| ------- | -------------------------------- | ----------- | ------------------------ |
| `h1`    | `clamp(2.375rem, 5vw, 4rem)`     | 1.04        | Page headline            |
| `h2`    | `clamp(1.875rem, 3.4vw, 2.875rem)` | 1.1       | Section headline         |
| `h3`    | `1.375rem`                       | 1.25        | Item titles              |
| `lead`  | `1.1875rem`                      | 1.55        | Intro paragraphs         |
| `body`  | `1.0625rem`                      | 1.6         | Default copy             |
| `small` | `0.875rem`                       | 1.5         | Legal, helper text       |

Rules

- Sentence case for body and headings. No letter-spaced all-caps eyebrows.
  This includes buttons, navigation, tabs, form options and table headings
  ("Get pre-approved", "Start 3-minute pre-approval"). Only proper nouns and
  acronyms keep capitals (Port Orange, VA, FHA, DSCR, PMI).
- Measure ≤ 64ch. Left-aligned; nothing is centred except the confirmation
  screen.
- Every number that can change (calculator totals, slider read-outs) is set
  in the sans with the `.figure` class, never in Fraunces: Fraunces and DM
  Sans have no tabular numerals, so figures set in them shift while a slider
  moves. Static figures (a "3.5%" in a list) may use Fraunces.

## Spacing and layout

- 4px base. Steps: `4 8 12 16 24 32 48 64 96`.
- Container: `max-width: 76rem`; side padding `20px` → `32px` (≥640) →
  `48px` (≥1024).
- Section padding: `64px` mobile, `96px` desktop, top and bottom. Every
  section uses the `.section` class; do not hand-tune per section. The first
  block under the header uses `.hero` (`48px` / `80px`) so the headline sits
  closer to the navigation.
- 12-column grid with uneven splits (7/5, 5/7). Avoid three identical cards
  in a row; similar items become rows with hairlines, a table, or one
  featured item plus a list.

## Shape

| Thing                 | Radius                              |
| --------------------- | ----------------------------------- |
| Buttons, inputs       | `10px`                              |
| Panels                | `20px`                              |
| Headshot frame        | Arch: `999px` top, `20px` bottom    |

## Components

**Buttons** (`.btn`): min-height 48px, 600 weight, `10px` radius.

| Variant         | Look                                      | Use                         |
| --------------- | ----------------------------------------- | --------------------------- |
| `.btn-primary`  | Terracotta fill, white text               | Get pre-approved            |
| `.btn-secondary`| 1.5px navy outline (sand outline on navy) | Calculate payment, call     |
| `.btn-navy`     | Navy fill, sand text                      | The main action on a page whose goal is contact, not pre-approval (About: Call) |
| `.link`         | Underlined, `terracotta-700` on hover     | Inline links                |

Hover changes colour only (150ms). Focus is a 3px outline with 3px offset,
navy on light surfaces and sand on navy.

**Sticky navigation** (`SiteHeader`): sand background with a hairline,
wordmark, four links, click-to-call, primary CTA. Below 1024px the links
fold into a menu; the CTA stays visible.

**Panels** (`.panel`): `20px` radius, `24px`/`32px` padding. White with a
hairline on sand, or solid navy. No shadow.

**Choice tiles** (pre-approval steps): a real radio input inside a label,
min-height 56px, hairline border; selected = navy border + `teal-100` fill +
check mark.

**Sliders** (`.range`): 44px tall hit area, 28px thumb, 6px track filled
navy up to the thumb. In the calculator each one is paired with a typed
input covering the same range.

**Service area map** (`ServiceAreaMap`): a schematic of the Volusia coast
with Port Orange marked in terracotta. The one place-specific graphic; use
it once per page at most.

**Trust badge**: `NMLS #[INDIVIDUAL_NMLS]` and `[LENDER_NAME]` on a hairline
chip beside the headshot.

**Compliance footer** (`SiteFooter`): navy. Contact block, both NMLS numbers,
Equal Housing Lender mark, NMLS Consumer Access link, licensing disclaimer.
Identical on every route.

## Motion

- Transitions only in response to an action, 150ms, colour or opacity.
- The pre-approval progress bar animates width over 200ms.
- `prefers-reduced-motion: reduce` removes all of it.

## Voice

- Plain and local. "Monthly payment", not "PITI".
- Buttons say what happens: "Start 3-minute pre-approval", "Calculate
  Payment".
- Reviews must be real borrowers' words. Until then the placeholders show.
- Estimates are labelled as estimates, with what's left out.

## Interaction layer

Added on top of the system above; the palette is unchanged.

**Chart tints** (marks on navy only, never text or backgrounds):

| Token             | Hex       | Use in the payment ring       |
| ----------------- | --------- | ----------------------------- |
| `sand`            | `#FAF8F5` | Principal & interest          |
| `chart-tax`       | `#7CC4C1` | Property taxes (teal tint)    |
| `chart-insurance` | `#F0A070` | Homeowners insurance (terracotta tint) |
| `chart-pmi`       | `#9FB3C8` | Mortgage insurance (navy tint) |

**Payment ring** (`PaymentCalculator`): a donut with the monthly total in
the middle and a labelled list underneath, so colour is never the only key.
PMI is estimated at 0.5% of the loan per year and is $0 at 20% down or on a
VA loan. The row stays visible at $0 so the change is noticeable.

**Motion** (`components/Motion.tsx`, framer-motion): one easing,
`cubic-bezier(0.22, 1, 0.36, 1)`, and nothing longer than 350ms.

| Where                     | What moves                               | Time  |
| ------------------------- | ---------------------------------------- | ----- |
| Figures (`AnimatedNumber`)| Count to the new value                   | 250ms |
| Ring segments             | Arc length and position                  | 300ms |
| Loan program tabs         | Navy pill slides to the chosen tab       | 260ms |
| `Reveal`                  | Fade up 14px, once, on entering view     | 320ms |
| `.btn` press              | `transform: scale(0.97)` on `:active`    | 120ms |
| `.bento-tile` hover       | Lift 3px, border lightens to sand at 55% | 250ms |

`Reveal` is for the process steps and the bento tiles only. Everything
respects `prefers-reduced-motion` by rendering the end state.

**Bento tiles** (`.bento-tile`, `LocalEdgeBento`): flat tiles on the navy
"why local" section. A 1px `navy-700` (`#243B53`) hairline border, no
fill, no backdrop blur, no shadow and nothing glowing behind them; type is
`sand`, body copy `sand` at 80%. Grid is six columns from `md`: one wide tile, one tall
tile spanning two rows, two small tiles.

**Loan program tabs** (`ProgramTabs`): pill tabs, 44px tall, navy when
selected, white with a `control` border otherwise. Arrow keys move between
tabs.

**Mobile action bar** (`MobileActionBar`): below 768px, a floating white
bar 12px from the bottom edge with two 48px buttons, Call
(`.btn-secondary`) and Get pre-approved (`.btn-primary`). Hidden on
`/pre-approve`, where it would cover the form's own Back and Next buttons.
Solid white with no blur and no shadow; a 1px `control` border separates
it from the page behind. `SiteFooter` has `pb-24 md:pb-0` so
the NMLS numbers, Equal Housing Lender mark and licensing text always
scroll clear of the bar.

## Section rhythm and the pinned table column

- Navy is used for one band per page plus the footer, and never directly
  before the footer. Home runs sand, sand, sand-200, sand, navy (why
  local), sand (reviews), sand-200 (closing call to action), footer. Loans
  runs sand, sand, sand-200 (table), white (coastal notes), sand, footer.
- `.sticky-col` (loans comparison table): the pinned first column has a
  1px `line` hairline on its right edge. Rows are `py-4` and tint to
  `sand-200` on hover. There are no shadows anywhere on the site.
- Loan program rows link to `/pre-approve?loan=<id>`, which attaches the
  choice to the request.

## Fine typography and controls

- `h1` and `h2` use `text-wrap: balance`; `.text-lead` and review quotes
  use `text-wrap: pretty`. Both are set once in `app/globals.css`.
- Every figure that can change is tabular: the whole calculator carries
  `.nums`, as do table cells, the form's price readout and phone numbers.
- **Portrait frame** (`Headshot`): a white mat (`p-2`) with a 1px `line`
  border around a 4:5 arch, `999px` top radius, `20px` outer and `12px`
  inner bottom radius. The name and licence chip overlaps the bottom 32px.
- **Slider** (`.range`): 44px hit area, 6px track filled navy up to the
  thumb, 28px white thumb with a 2px navy ring that thickens to 3px on
  hover and 9px while pressed. No halo.
- **Down payment label** shows the other unit in `muted` beside it, e.g.
  "Down payment ($38,500)" in percent mode and "(10.0%)" in dollar mode.
- **Program tabs** scroll sideways below 640px with the page's 20px edge
  padding, and wrap from 640px up. Every tab has a 1px border so the
  selected pill does not change size.

## Usability rules (from the design audit)

- **Typed number boxes** select their whole value on focus, so typing replaces it. A value outside the range is changed to the nearest allowed one and a line under the control says so.
- **Every control pair agrees.** A slider and its number box share one range (rate: 2% to 12%).
- **The calculator can be reset** to its example numbers once anything is changed.
- **The pre-approval form** shows "Your answers" with Change links on the last step, offers Start over, says when earlier answers were kept, and moves focus to the first answer that needs fixing.
- **Links carry context.** A loan's "Get pre-approved" passes `?loan=<id>`; refinance passes `?goal=refinance`; "See … in the comparison" lands on that loan's table row, tinted `teal-100`.
- **No dead ends.** `app/not-found.tsx` and `app/error.tsx` use the site's own layout and offer the main pages and the phone number.
- **Share previews.** `app/layout.tsx` sets Open Graph tags and `app/opengraph-image.tsx` draws the preview. Set `NEXT_PUBLIC_SITE_URL` to the live domain so previews, `robots.txt` and `sitemap.xml` use it.
- **External links** show an arrow icon and say "opens in a new tab" to screen readers.
