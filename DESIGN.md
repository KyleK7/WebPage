# Design system: Survey plat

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

## The idea

Every buyer gets a property survey at closing: a boundary drawing on
drafting film with bearings along each lot line, a pin at each corner, a red
stake flag, and a title block naming the surveyor and their licence number.
The site borrows that vocabulary. The home page hero is a plat of an
example lot with the monthly payment written where a plat writes the lot's
area, and the loan officer sits in the title block with their NMLS number.
That drawing is the one bold element; everything around it stays quiet.

## Colour

| Token        | Hex       | Use                                                      |
| ------------ | --------- | -------------------------------------------------------- |
| `film`       | `#EAF0F1` | Drafting film: page background; text on survey ink       |
| `film-200`   | `#DCE6E6` | Alternate bands                                          |
| `plat`       | `#15302B` | Survey ink: headlines, dark bands, footer, selected states |
| `plat-700`   | `#2C4A44` | Hairlines and borders on survey ink                      |
| `ink`        | `#17231F` | Body text (14:1 on film)                                 |
| `muted`      | `#4A5B57` | Secondary text (6.2:1 on film, 5.6:1 on film-200)        |
| `line`       | `#C3D2D0` | Dividers on light surfaces                               |
| `lotline`    | `#9FB7B4` | Drawn lot and setback lines only, never text             |
| `control`    | `#6B807B` | Input, choice and toggle borders (4.2:1 on white)        |
| `stake`      | `#C8402B` | Stake flag: primary button fill only (white text 5.0:1)  |
| `stake-700`  | `#A3321F` | Stake red as text, and button hover (6.0:1 on film)      |
| `field`      | `#2F6B5F` | Field green: progress, positive marks (5.4:1 on film)    |
| `field-100`  | `#D5E7E1` | Notes and reassurance backgrounds                        |
| `chart-tax` / `chart-insurance` / `chart-pmi` | `#8FCBBE` / `#EBA27F` / `#AFC3BF` | Payment ring marks, on survey ink only |

Rules

- Stake red fills only the one primary action in view. As text use
  `stake-700`, never `stake` (4.3:1 on film fails AA).
- Body text is `ink` on film and white, `film` on survey ink. Secondary text
  is `muted`, or `film` at 80% on survey ink. Nothing lighter.
- No gradients, glass, blur, glow or shadows. Separation comes from
  hairlines and the film / white / survey-ink surfaces.
- White is paper: the plat sheet, the calculator and the form sit on white.

## Type

One family: **Schibsted Grotesk** (variable, 400 to 900), loaded as
`--font-schibsted` and used for both `--font-display` and `--font-sans`.

| Role        | Setting                                          |
| ----------- | ------------------------------------------------ |
| Headlines (`.display`) | Weight 800, `letter-spacing: -0.03em`  |
| Body and UI | 400 / 500 / 600                                   |
| Moving figures (`.figure`) | Weight 800, `-0.02em`               |

| Step    | Size                               | Line-height | Use              |
| ------- | ---------------------------------- | ----------- | ---------------- |
| `h1`    | `clamp(2.375rem, 5vw, 4rem)`       | 1.04        | Page headline    |
| `h2`    | `clamp(1.875rem, 3.4vw, 2.875rem)` | 1.1         | Section headline |
| `h3`    | `1.375rem`                         | 1.25        | Item titles      |
| `lead`  | `1.1875rem`                        | 1.55        | Intro paragraphs |
| `body`  | `1.0625rem`                        | 1.6         | Default copy     |
| `small` | `0.875rem`                         | 1.5         | Legal, helper text |

Rules

- Sentence case everywhere, buttons, navigation, tabs, form options and
  table headings included ("Get pre-approved"). Only proper nouns and
  acronyms keep capitals (Port Orange, VA, FHA, DSCR, PMI). No all-caps
  labels, not even on the plat drawing.
- Measure ≤ 64ch. Left-aligned; nothing is centred except the confirmation
  screen and the figure inside the lot.
- Numbers: Schibsted's tabular set makes commas and full stops as wide as a
  digit. So:
  - Static numbers use `.nums` (lining, normal width).
  - Numbers that change in place (the monthly total, the breakdown, the
    down payment and loan amount, the form's price read-out) use `.tnum`
    through `components/Figure.tsx` or `AnimatedNumber`, which keep digits
    tabular and set punctuation back to normal width. The total holds one
    width while a slider moves.
  - Typed number boxes use normal figures; they are right-aligned, so their
    right edge does not move.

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

| Thing            | Radius / form                                               |
| ---------------- | ----------------------------------------------------------- |
| Buttons, inputs, tabs | `4px`                                                  |
| Panels, plat sheet    | `6px`                                                  |
| Portrait (`Headshot`) | Parcel frame: white mat inside a 2px survey-ink line, a pin at each corner, the stake-red pin top left |
| Hero plat sheet (`PlatSheet`) | White paper with a 24px drafting grid in `film`, lot drawn in survey ink, title block below a hairline |

## The plat drawing

- `components/PlatSheet.tsx`, home page hero only. Not to scale and not a
  real parcel; its accessible name says it is an example.
- The figure inside the lot comes from `estimate(DEFAULTS)` in
  `lib/payment.ts`, the same function and defaults the calculator uses, so
  the two always match.
- Motion: the one page-load moment on the site. The lot line draws in
  (900ms), the pins land, then the payment appears. With reduced motion it
  is simply there.

## Components

**Buttons** (`.btn`): min-height 48px, 600 weight, `4px` radius.

| Variant         | Look                                      | Use                         |
| --------------- | ----------------------------------------- | --------------------------- |
| `.btn-primary`  | Stake-red fill, white text               | Get pre-approved            |
| `.btn-secondary`| 1.5px survey-ink outline (film outline on survey ink) | Calculate payment, call     |
| `.btn-plat`     | Survey-ink fill, film text                      | The main action on a page whose goal is contact, not pre-approval (About: Call) |
| `.link`         | Underlined, `stake-700` on hover     | Inline links                |

Hover changes colour only (150ms). Focus is a 3px outline with 3px offset,
survey ink on light surfaces and film on survey ink.

**Sticky navigation** (`SiteHeader`): film background with a hairline,
wordmark, four links, click-to-call, primary CTA. Below 1024px the links
fold into a menu; the CTA stays visible.

**Panels** (`.panel`): `6px` radius, `24px`/`32px` padding. White with a
hairline on film, or solid survey ink. No shadow.

**Choice tiles** (pre-approval steps): a real radio input inside a label,
min-height 56px, hairline border; selected = survey ink border + `field-100` fill +
check mark.

**Sliders** (`.range`): 44px tall hit area, 28px thumb, 6px track filled
survey ink up to the thumb. In the calculator each one is paired with a typed
input covering the same range.

**Service area map** (`ServiceAreaMap`): a schematic of the Volusia coast
with Port Orange marked in stake red. The one place-specific graphic; use
it once per page at most.

**Trust badge**: `NMLS #[INDIVIDUAL_NMLS]` and `[LENDER_NAME]` on a hairline
chip beside the headshot.

**Compliance footer** (`SiteFooter`): survey ink. Contact block, both NMLS numbers,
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

**Chart tints** (marks on survey ink only, never text or backgrounds):

| Token             | Hex       | Use in the payment ring       |
| ----------------- | --------- | ----------------------------- |
| `film`            | `#FAF8F5` | Principal & interest          |
| `chart-tax`       | `#8FCBBE` | Property taxes (field-green tint) |
| `chart-insurance` | `#EBA27F` | Homeowners insurance (warm tint) |
| `chart-pmi`       | `#AFC3BF` | Mortgage insurance (grey-green tint) |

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
| Loan program tabs         | Survey-ink tab fill slides to the chosen tab       | 260ms |
| `Reveal`                  | Fade up 14px, once, on entering view     | 320ms |
| `.btn` press              | `transform: scale(0.97)` on `:active`    | 120ms |
| `.bento-tile` hover       | Lift 3px, border lightens to film at 55% | 250ms |

`Reveal` is for the process steps and the bento tiles only. Everything
respects `prefers-reduced-motion` by rendering the end state.

**Bento tiles** (`.bento-tile`, `LocalEdgeBento`): flat tiles on the survey ink
"why local" section. A 1px `plat-700` (`#243B53`) hairline border, no
fill, no backdrop blur, no shadow and nothing glowing behind them; type is
`film`, body copy `film` at 80%. Grid is six columns from `md`: one wide tile, one tall
tile spanning two rows, two small tiles.

**Loan program tabs** (`ProgramTabs`): rectangular tabs (4px radius), 44px tall, survey ink when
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

- Survey ink is used for one band per page plus the footer, and never directly
  before the footer. Home runs film, film, film-200, film, survey ink (why
  local), film (reviews), film-200 (closing call to action), footer. Loans
  runs film, film, film-200 (table), white (coastal notes), film, footer.
- `.sticky-col` (loans comparison table): the pinned first column has a
  1px `line` hairline on its right edge. Rows are `py-4` and tint to
  `film-200` on hover. There are no shadows anywhere on the site.
- Loan program rows link to `/pre-approve?loan=<id>`, which attaches the
  choice to the request.

## Fine typography and controls

- `h1` and `h2` use `text-wrap: balance`; `.text-lead` and review quotes
  use `text-wrap: pretty`. Both are set once in `app/globals.css`.
- Every figure that changes in place holds its width (see Type, Numbers).
- **Portrait frame** (`Headshot`): the parcel frame described under Shape,
  used large on the About page. On the home page the portrait sits small in
  the plat's title block instead.
- **Slider** (`.range`): 44px hit area, 6px track filled survey ink up to the
  thumb, 28px white thumb with a 2px survey ink ring that thickens to 3px on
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
- **Links carry context.** A loan's "Get pre-approved" passes `?loan=<id>`; refinance passes `?goal=refinance`; "See … in the comparison" lands on that loan's table row, tinted `field-100`.
- **No dead ends.** `app/not-found.tsx` and `app/error.tsx` use the site's own layout and offer the main pages and the phone number.
- **Share previews.** `app/layout.tsx` sets Open Graph tags and `app/opengraph-image.tsx` draws the preview. Set `NEXT_PUBLIC_SITE_URL` to the live domain so previews, `robots.txt` and `sitemap.xml` use it.
- **External links** show an arrow icon and say "opens in a new tab" to screen readers.
