# Premium-Designsysteme (Uber Base, Apple, Stripe, Linear, Airbnb, Vercel): messbare visuelle Regeln

Research date: 2026-12-06. Method: design-system docs, company design blogs, **open-source token files (Uber Base Web on GitHub)** and **live production CSS pulled from vercel.com and stripe.com on 2026-12-06** (values below are read straight from shipped stylesheets, not from third-party "DESIGN.md" reconstructions, which disagree with each other and are flagged where mentioned). Several JS-rendered pages (base.uber.com, brand.uber.com, Uber careers pages) returned empty or 404 to the fetcher, so the Uber numbers come mainly from the Base Web source code.

## 1. What does Uber's Base design system specify, and why does Uber feel premium with so few colors?

### Takeaway
Base is a deliberately small system: one bespoke typeface family (Uber Move Text for body text, Uber Move for headings), a pure black/white/11-step grey palette plus a handful of functional colors, a spacing scale on a 4 px base (with 2 px and 6 px half-steps), a 4/8/12-column grid with a 1280 px max width, small radii (8 px buttons and inputs, 0 px cards), and hairline borders made from black at 4–24 % opacity. The premium feel comes from restraint and consistency: few elements, strong black-on-white contrast, big bold type and a lot of empty space, rather than from decoration.

### Cited Findings
**Uber Move typeface**
- Uber Move is a bespoke sans serif from the 2018 rebrand, designed by Jeremy Mickel (MCKL) with Uber's in-house team and Wolff Olins. It draws on early 20th-century sans serifs (Futura, Neuzeit Grotesk) and on transport lettering (Highway Gothic, DIN). It comes in a Display cut and a Text cut, the Text cut tuned for small sizes. — [MCKL: Uber](https://mckltype.com/custom/uber); [Engadget 2018](https://www.engadget.com/2018-09-12-uber-new-typeface.html); [Typewolf](https://typewolf.com/uber-move)
- Uber's 2018 redesign write-up reports that 88 % of people associated the brand with black. Guiding principles included "Embrace black" and "Invest in a wordmark, not a symbol". — [Uber Design: 2018 redesign](https://www.uber.com/careers/design/work/2018-redesign) (seen via search snippet; the page itself returned 404/empty to the fetcher)
- Uber describes Base as focused on the basics: typography, color, grid and iconography, plus core elements such as buttons, lists and controls. — [Introducing Base Web (Uber Engineering)](https://eng.uber.com/introducing-base-web)
- Uber's design-platform page describes the foundation as **4 font categories, 3 main colors and 5 core type sizes on a 4 px grid**. — [Uber Design: How we scale design using patterns](https://www.uber.com/nl/nl/careers/design/work/design-platform/) (search-snippet summary; the page did not render for the fetcher)

**Base Web tokens (open-source React implementation, `uber/baseweb`)**
- Font families: `primaryFontFamily: UberMoveText, system-ui, "Helvetica Neue", Helvetica, Arial`. `secondaryFontFamily: UberMove, …` is used for all headings and display styles. A separate `UberMoveMono` serves code and numbers. — [baseweb/src/themes/shared/typography.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/typography.ts)
- Type scale (size / line-height / weight). These values come from the source file named above:
  - Paragraph (weight 400): XS 12/20, S 14/20, M 16/24, L 18/28. Body text gets about 1.4–1.55× line-height.
  - Label (weight 500): XS 12/16, S 14/16, M 16/20, L 18/24. Labels are set tighter, at about 1.1–1.33×.
  - Heading (weight **700**, Uber Move): XS 20/28, S 24/32, M 28/36, L 32/40, XL 36/44, XXL 40/52.
  - Display (weight 700): XS 36/44, S 44/52, M 52/64, L **96/112**.
  - The file sets no letter-spacing on any style. Tracking is left to the typeface's optical design.
- Spacing scale (`sizing.ts`): 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 32, 36, 40, 48, 56, 64, 96, 128, 192 px. Steps are dense at small sizes and widen to 48 → 64 → 96 → 128 → 192 for section-level spacing. — [baseweb/src/themes/shared/sizing.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/sizing.ts)
- Grid: 4 / 8 / 12 columns; gutters 16 / 36 / 36 px; margins 16 / 36 / 64 px; **maxWidth 1280 px**. Breakpoints are small 320, medium 600, large 1136 px. — [grid.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/grid.ts), [breakpoints.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/breakpoints.ts)
- Radii: 2 / 4 / 8 / 12 / 16 px. Buttons **8 px** (mini 4 px), inputs 8 px, popovers 8 px, **cards, modals and toasts 0 px**, checkbox 0 px, tags 24 px (pill). — [borders.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/borders.ts)
- Borders: 1 px solid **black at 4 %, 8 %, 12 %, 16 %, 20 %, 24 % opacity** (`border100`–`border600`). Separators are translucent black, never a colored line. — [borders.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/borders.ts)
- Color primitives: white `#FFFFFF`, gray50 `#F3F3F3`, gray100 `#E8E8E8`, gray200 `#DDDDDD`, gray300 `#C6C6C6`, gray400 `#A6A6A6`, gray500 `#868686`, gray600 `#727272`, gray700 `#5E5E5E`, gray800 `#4B4B4B`, gray900 `#282828`, black `#000000`. The functional accents are blue600 `#276EF1`, green400 `#06C167` and red400 `#FC7F79`. The greys are fully neutral, with no hue tint. — [baseweb/src/tokens/color-primitive-tokens.ts](https://github.com/uber/baseweb/blob/main/src/tokens/color-primitive-tokens.ts)
- A third-party "Base-inspired" reconstruction claims a 14 px base and a 1.125 modular scale. **This conflicts with the official source**, which uses 16 px body text and stepwise 4 px increments rather than a ratio scale. Do not use it. — [superdesign.dev](https://www.superdesign.dev/blog/uber-design-system)

### Inferences
- The "few colors" effect is structural. Black and white carry the brand, greys do the hierarchy work, and color appears only when it means something (blue for action or links, green for success, red for errors). With almost no color in play, type size and weight do all the hierarchy work, so the 700-weight Uber Move headings become the brand.
- Uber uses pure `#000`/`#FFF` (unlike Vercel and Stripe, see Q3). That works because the brand association with black is very strong (88 %). For a Handwerk page, a near-black is probably safer, because pure black on pure white reads harsher on long text.
- Transferable rules for SeitenWerk: (a) one font family, two optical roles (heading 700 and body 400); (b) body text 16/24 or 18/28; (c) headings on a 4 px line-height grid; (d) spacing steps 4–8–12–16–24–32–48–64–96–128; (e) max width about 1280 px with 64 px desktop margins and 16 px mobile margins; (f) 8 px radius for buttons and inputs, little or no radius on large surfaces; (g) 1 px borders in black at 8–12 % opacity instead of drop shadows.

### Gaps
- The text of base.uber.com and brand.uber.com did not render for the fetcher (JS apps). Uber's official imagery and photography rules, icon grid, and the current 2024–2026 Base type scale (which may differ from the open-source Base Web theme) could not be verified. The "5 core type sizes / 3 main colors" claim comes only from a search snippet.
- Letter-spacing for Uber Move Display could not be found in any primary source.

## 2. What do Apple, Stripe, Linear, Airbnb (and Vercel) document about type scale, line-height, letter-spacing, line length and whitespace?

### Takeaway
All of them share one pattern: body text of 16–18 px at about 1.4–1.6 line-height, and large headlines at a tight line-height (1.0–1.2) with **negative tracking that grows with size**. Vercel uses about −6 % (−0.06 em) at 40–72 px, Stripe −1 % to −2 % with a light weight of 300, and Apple's SF Pro applies about −0.4 pt at 17–22 pt. SF switches to positive tracking at larger sizes only because its Display optical size is already tightly spaced. All of them use one typeface family, and three of them (Uber, Airbnb, Apple) commissioned their own.

### Cited Findings
**Apple HIG (Typography; text pulled from Apple's JSON data endpoint)**
- Default and minimum text sizes: iOS/iPadOS 17 pt / 11 pt; macOS 13 / 10; visionOS 17 / 12; watchOS 16 / 12; tvOS 29 / 23. — [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- "In general, avoid light font weights… prefer Regular, Medium, Semibold, or Bold… avoid Ultralight, Thin, and Light." "Minimize the number of typefaces you use… mixing too many… [can make] an interface feel internally inconsistent or poorly designed." — [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- iOS default ("Large") Dynamic Type scale (size / leading in pt): Large Title 34/41, Title 1 28/34, Title 2 22/28, Title 3 20/25, Headline 17/22 (Semibold), **Body 17/22**, Callout 16/21, Subhead 15/20, Footnote 13/18, Caption 12/16 and 11/13. Headings use the same weight as body text by default (Regular), with Bold as the "emphasized" variant. — [Apple HIG Typography → Specifications](https://developer.apple.com/design/human-interface-guidelines/typography)
- SF Pro tracking table (1/1000 em): 12 pt 0; 14 pt −11; 16 pt −20; 17 pt −26; 20 pt −23; 22 pt −12; 24 pt +3; 28–30 pt +14; 40 pt +10; 48 pt +8; 53 pt +6. Variable SF fonts use "dynamic optical sizes" that merge the Text and Display cuts. — [Apple HIG Typography → Tracking values](https://developer.apple.com/design/human-interface-guidelines/typography)
- SF Symbols come in weights equivalent to the font's, so icon stroke weight matches the adjacent text at every size. — [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)

**Vercel Geist (tokens read from live vercel.com CSS, 2026-12-06)**
- Heading tokens run 72, 64, 56, 48, 40, 32, 24, 20, 16, 14. Copy tokens run 24, 20, 18, 16, 14, 13. Button text comes in 16, 14 (default) and 12. — [Vercel Geist Typography](https://vercel.com/geist/typography)
- Shipped values (Geist Sans, weight 600 semibold):
  - `heading-72`: 72/72, letter-spacing **−4.32 px (−0.06 em)**
  - `heading-64`: 64/64, −3.84 px
  - `heading-56`: 56/56, −3.36 px
  - `heading-48`: 48/56, −2.88 px
  - `heading-40`: 40/48, −2.4 px
  - `heading-32`: 32/40, −1.28 px (−0.04 em)

  Body copy (weight 400, normal tracking): `copy-16` 16/24, `copy-18` 18/28, `copy-20` 20/36. — [vercel.com production CSS](https://vercel.com/) (read 2026-12-06), consistent with [Geist docs](https://vercel.com/geist/typography)

**Stripe (tokens read from live stripe.com CSS, "hds" system, 2026-12-06)**
- Font: `"sohne-var","SF Pro Display",sans-serif` (Söhne by Klim), with `font-feature-settings:"ss01"` on. Headings use **weight 300 (Light)**. — [stripe.com production CSS](https://stripe.com/)
- Heading tokens change per breakpoint:
  - hero-lg: 1.75 rem → 2.5 rem (larger hero sizes may be set elsewhere), line-height 1.1–1.2, letter-spacing −0.01 to −0.02 em
  - xxl: 2.125 / 3 / 3.5 rem (34 / 48 / 56 px)
  - xl: 1.75 / 2.125 / 3 rem
  - lg: 1.375 / 1.75 / 2 rem, line-height 1.07–1.2

  Line-height falls as size rises. — [stripe.com production CSS](https://stripe.com/)
- Third-party analyses report about −1.4 px at 56 px and about −0.96 px at 48 px. A stripe.dev hero uses −0.07 em, weight 300 and line-height 80 %. These secondary and microsite sources disagree with each other. — [fontalternatives.com](https://fontalternatives.com/inspiration/stripe-sohne/); [stripe.dev CSS](https://stripe.dev/_next/static/css/1279d4c46e0f2e94.css)

**Linear**
- Linear's 2024 redesign uses **Inter Display for headings** ("expression while keeping them readable") and regular Inter for everything else. It took spacing cues from Apple's standards and spent heavily on vertical and horizontal alignment of labels, icons and buttons ("felt after a few minutes rather than noticed immediately"). — [Linear: How we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui)
- The live linear.app CSS shows a token system of `--title-1`…`--title-9` (size, line-height, letter-spacing) and uses `text-wrap: balance` and `text-wrap: pretty` on headings. Seen literals: −0.69 px and −0.015 em. — [linear.app production CSS](https://linear.app/) (token values themselves were in CSS chunks not retrieved)

**Airbnb (Cereal, DLS)**
- Airbnb commissioned **Cereal** (Dalton Maag, about 18 months of work, launched 2018 in 6 weights), a geometric sans with "overall roundness" meant to feel friendly. The brief was "from billboard to button": one face across UI and marketing, because no system font gave a consistent voice. — [Airbnb Design: Working Type](https://airbnb.design/working-type); [Dezeen 2018](https://www.dezeen.com/2018/05/16/airbnb-new-scaleable-typeface-dalton-maag-design/); [AIGA Eye on Design](https://eyeondesign.aiga.org/airbnbs-new-typeface-is-a-case-study-in-unified-accessible-design/)
- In the DLS, UI components reference named typographic styles from the system and never set ad-hoc sizes. — [Airbnb Design: Working Type](https://airbnb.design/working-type)

### Inferences
- Concrete web rule set derived from the shipped values:
  - Body text: 16–18 px with line-height 1.5–1.6 (16/24, 18/28).
  - H2: 32–40 px, line-height about 1.2, tracking −0.02 to −0.04 em.
  - Hero H1: 48–72 px desktop and about 34–40 px mobile, line-height 1.0–1.1, tracking −0.02 to −0.06 em (stronger with heavy weights such as Geist 600; milder with Light weights such as Stripe Söhne 300).
  - Weight: one heading weight (600–700 for a direct, Uber/Vercel-like voice, or 300–400 for an elegant, Stripe-like voice) and 400 for body text.
- For German: compounds such as "Handwerksbetriebe" or "Sanitärinstallateur" are long, so mobile hero sizes should stay around 32–40 px, with `hyphens: auto` plus `lang="de"`, and `text-wrap: balance` on headlines (as Linear does).
- A free variable font with Display and Text optical sizes (for example Inter / Inter Display, the font Linear uses, or Geist) comes closest to the bespoke-font effect without licensing cost. This is my inference, not a source claim.

### Gaps
- No primary source gives an explicit **maximum line length** (characters per line) for these brands. The commonly cited typographic guidance of about 45–75 characters (about 60–70ch for body text) was not verified in this pass. Vercel's and Stripe's content widths were not extracted.
- The Apple HIG covers app UI, not apple.com marketing pages. apple.com's CSS (SF Pro Display, about 80 px headlines) was not measured.
- Airbnb's public DLS type-scale numbers were not found in a primary source.

## 3. Color: how many colors, how is the accent handled, and pure white/black or off-white/near-black?

### Takeaway
Premium systems use **one brand accent plus a long neutral scale**, and the neutrals do 90 %+ of the work. Uber uses pure black and white. Vercel and Stripe deliberately avoid pure black text: Vercel's darkest grey is about `#171717` (hsl 0 0 % 9 %) on white with a `#FAFAFA` secondary background, and Stripe's text is a deep navy `#061B31` on white with a blue-tinted `#F8FAFD` tint. Contrast steps are engineered in perceptual color spaces (CIELAB at Stripe, LCH at Linear) so every step is guaranteed to pass WCAG.

### Cited Findings
- **Uber:** a 12-step neutral grey scale from `#FFFFFF` to `#000000`, with blue `#276EF1` as the only "action" color and green/red as status colors. — [Base Web color tokens](https://github.com/uber/baseweb/blob/main/src/tokens/color-primitive-tokens.ts)
- **Vercel (live CSS):** background-100 is pure white (hsl 0 0 % 100 %), background-200 is **hsl(0 0 % 98 %) = #FAFAFA**, gray-100 is hsl(0 0 % 95 %), and gray-1000 (primary text) is **hsl(0 0 % 9 %) ≈ #171717**. Dark mode uses gray-1000 at 93 %. The accent is blue-700, hsl(212 100 % 48 %). — [vercel.com production CSS](https://vercel.com/)
- **Stripe (live CSS):** neutrals run from `#FFFFFF` (0) through `#F8FAFD` (25), `#E5EDF5` (50), `#64748D` (500) and `#273951` (800) to **`#061B31` (990)**, which is used for headings and body text. The brand and action color is **`#533AFD`** (brand-600). All neutrals are cool and blue-tinted. — [stripe.com production CSS](https://stripe.com/)
- **Stripe** built its color system in **CIELAB** (perceptually uniform) because HSL lightness doesn't match perception. Targets: 4.5:1 for small text and 3:1 for large text and icons. **Any two colors ≥ 5 steps apart pass for small text; ≥ 4 steps apart pass for icons and large text.** Every hue follows the same lightness curve, so yellow has the same contrast range as blue. — [Stripe: Designing accessible color systems](https://stripe.com/blog/accessible-color-systems)
- **Linear** moved theme generation from HSL to **LCH**. A theme is now built from 3 inputs (base color, accent, contrast) instead of 98 hand-set variables. Linear deliberately limited how much of the accent color (blue) feeds into the palette "for a more neutral, timeless look". Early exploration used only black and white opacities to settle hierarchy and elevation. — [Linear redesign](https://linear.app/now/how-we-redesigned-the-linear-ui)

### Inferences
- Recommended palette structure for SeitenWerk:
  - Text: near-black (about `#111`–`#1A1A1A`, or a dark brand-tinted tone such as Stripe's navy).
  - Background: white plus one off-white surface (`#FAFAFA` or a warm tint), with 1–2 greys for secondary text (≥ 4.5:1, for example `#5E5E5E` or `#64748D`).
  - **Exactly one accent**, used only for primary CTAs and links.
  - Status colors only where they are functional.
  - Total: about 1 accent + 6–10 neutral steps.
- Build hierarchy first in greyscale (as Linear did), then add the accent last.
- A warm or slightly tinted neutral (instead of Stripe's cool blue) could suit a trades audience. That is an inference, not a source claim.

### Gaps
- No source gives a measured "number of colors vs. perceived quality" relation. The "one accent" rule is observed practice, not a documented rule from these companies.

## 4. Spacing systems (4/8 px), vertical rhythm, section padding

### Takeaway
Every system examined uses a 4 px base unit. Steps are fine between 2 and 24 px and widen at section scale: Uber goes 48 → 64 → 96 → 128 → 192, and Stripe has 8 px steps up to 200 px. Measured section gaps on stripe.com are 48–96 px, scaled by breakpoint. Line-heights also sit on the 4 px grid: Uber's and Vercel's line-heights are all multiples of 4 (16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 64, 72, 112).

### Cited Findings
- Uber Base: a 4 px grid foundation (search snippet), with a scale of 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 32, 36, 40, 48, 56, 64, 96, 128, 192 px. — [Uber design platform](https://www.uber.com/nl/nl/careers/design/work/design-platform/); [Base Web sizing.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/sizing.ts)
- Stripe `hds-space-core`: 1, 2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72, 80, 88 … 200 px, in 8 px steps from 48 px up. Section gap tokens: `section-gap-bottom-sm` = 48 px; `section-gap-bottom-md` = 56 / 64 / **96 px**, depending on breakpoint. — [stripe.com production CSS](https://stripe.com/)
- Uber Base Web grid gutters are 16 px (mobile) and 36 px (tablet and desktop); outer margins are 16 / 36 / 64 px. — [Base Web grid.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/grid.ts)
- Vercel line-heights: 24, 28, 36, 40, 48, 56, 64, 72 px, all multiples of 4 (some multiples of 8). — [vercel.com production CSS](https://vercel.com/)

### Inferences
- Concrete rule set: section padding of 64–96 px desktop and 48–64 px mobile, card padding 24–32 px, button padding 12–16 px vertical and 20–24 px horizontal. Use only values from the 4/8 scale and nothing "in between", because that is what produces the "felt" alignment Linear describes.

### Gaps
- Apple.com and Airbnb section paddings were not measured. Linear's spacing token values were not retrieved.

## 5. Imagery: real photography vs illustration vs product screenshots

### Takeaway
I found little primary documentation in this pass. The observable pattern is that product-led brands (Stripe, Linear, Vercel) show **the product itself** (UI renders and screenshots), while Uber and Airbnb rely on **real photography of people and places**. Two documented points: Uber chose "invest in a wordmark, not a symbol", and Apple's SF Symbols tie icons to text weight.

### Cited Findings
- Uber's 2018 principles "Embrace black" and "Invest in a wordmark, not a symbol" favored typography over a pictorial logo. — [Uber 2018 redesign](https://www.uber.com/careers/design/work/2018-redesign) (search snippet)
- Linear judges its redesign by how the actual product UI looks and feels, and its marketing surfaces show the product UI. — [Linear redesign](https://linear.app/now/how-we-redesigned-the-linear-ui)
- Icons should match text weight. SF Symbols come in weights equivalent to the font's, "regardless of the size or style you choose". — [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- Prototypicality matters: sites that look like what users expect for their category were rated more appealing within 17–50 ms (see Q7). — [Tuch et al. 2012](https://research.google.com/pubs/archive/38315.pdf)

### Inferences
- For SeitenWerk the "product" is the finished website, so the equivalent of Stripe/Linear product shots is **real device mockups of real demo sites** (desktop plus phone), which matches the existing screenshot module (1440×900 / 390×844). Generic stock photos of craftsmen would likely lower credibility. Use one icon set with a stroke weight matched to the body text weight.

### Gaps
- Uber's and Airbnb's official photography guidelines (brand.uber.com, Airbnb brand site) could not be retrieved, so there are no documented rules on crop, color grading or people-vs-object framing. No study comparing photos, illustration and screenshots for B2B landing-page conversion was found in this pass.

## 6. Buttons, corner radius, borders vs shadows

### Takeaway
The quality signal is **small, consistent radii and hairline borders instead of heavy shadows**. Uber uses 8 px buttons and inputs and square (0 px) cards, with 1 px black borders at 4–24 % opacity. Vercel uses shadows mainly as crisp 1–4 px focus or outline rings rather than soft drop shadows.

### Cited Findings
- Uber Base Web:
  - Button radius 8 px (mini 4 px); input and popover radius 8 px.
  - **Surface (card, modal, toast) radius 0 px**; checkbox 0 px; tag 24 px.
  - Radius scale 2 / 4 / 8 / 12 / 16 px.
  - Borders 1 px at rgba(0,0,0,0.04–0.24).

  — [Base Web borders.ts](https://github.com/uber/baseweb/blob/main/src/themes/shared/borders.ts)
- Vercel focus styles are layered hard-edged rings: `0 0 0 2.5px gray-1000`, or `0 0 0 4px focus-color` over a background-color spacer ring. These are box-shadows used as rings, not blur shadows. — [vercel.com production CSS](https://vercel.com/)
- Vercel button text sizes: 14 px by default, 16 px for large buttons, 12 px only for tiny in-input buttons. — [Vercel Geist Typography](https://vercel.com/geist/typography)
- Linear restyled its buttons to match the new themes and handles elevation (background → panel → dialog → modal) through LCH lightness steps, not shadows. — [Linear redesign](https://linear.app/now/how-we-redesigned-the-linear-ui)

### Inferences
- Rules for SeitenWerk:
  - Pick one radius for interactive elements (6–8 px) and use it everywhere.
  - Use 0–12 px radii for large surfaces, consistently.
  - Use 1 px borders at about 8–12 % black instead of drop shadows. If you need a shadow, keep it subtle (low opacity, small y-offset).
  - Solid primary button in the accent color or black, at least 44–48 px tall, label 15–16 px at weight 500–600.
  - Secondary button: outline or ghost.
  - Show a visible focus ring.

### Gaps
- Stripe's button radius and shadow tokens and apple.com's pill buttons were not extracted.

## 7. Evidence that visual quality affects trust and conversion

### Takeaway
There is solid evidence that visual appeal is judged **within 17–50 ms**, that those judgments are stable, and that **low visual complexity combined with high prototypicality** is rated most appealing. Design look is the most-cited credibility cue (46.1 % of comments in Stanford's study of 2,684 people). Attractive interfaces are perceived as more usable. Direct conversion-rate effects were not found in these primary studies.

### Cited Findings
- **Lindgaard et al. 2006**, "Attention web designers: You have 50 milliseconds to make a good first impression!", *Behaviour & Information Technology* 25(2):115–126. Ratings of visual appeal after 50 ms correlated highly with ratings after 500 ms, and ratings after 500 ms vs. unlimited viewing correlated at r = .98. — [Taylor & Francis](https://tandfonline.com/doi/abs/10.1080/01449290500330448); [Nature News 2006](https://www.nature.com/news/2006/060109/full/news060109-13.html); r value as summarized in [Tuch et al. 2012](https://research.google.com/pubs/archive/38315.pdf)
- **Tuch, Presslaber, Stöcklin, Opwis, Bargas-Avila (Univ. Basel / Google, 2012)**, *Int. J. Human-Computer Studies*. Study 1 used 119 real website screenshots varying in visual complexity (VC, low/medium/high) and prototypicality (PT, low/high), shown for 50, 500 or 1000 ms. Both factors affected aesthetics ratings within 50 ms. Study 2 found effects **within 17 ms**, with VC processed before PT. "**Websites with low VC and high PT were perceived as highly appealing.**" — [Tuch et al. 2012 (preprint PDF)](https://research.google.com/pubs/archive/38315.pdf)
- **Stanford Web Credibility (Fogg et al. 2002)**: 2,684 participants, 100 sites. The site's "design look" was the most frequently mentioned credibility factor, in **46.1 % of comments** (by sector: finance 54.6 %, search 52.6 %, travel 50.5 %, e-commerce 46.2 %). Domain experts mentioned design far less, for example only 16.4 % of finance experts. Note that secondary sources sometimes misreport this as 46.1 % of *participants*. — [Consumer Reports WebWatch / Stanford report](https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility); [Wikipedia: Stanford Web Credibility Project](https://en.wikipedia.org/wiki/Stanford_Web_Credibility_Project); [Stanford guidelines](https://credibility.stanford.edu/guidelines)
- **Aesthetic-usability effect**:
  - Kurosu & Kashimura (Hitachi, CHI '95): 252 participants rated 26 ATM layouts. Apparent usability correlated strongly with aesthetic appeal.
  - Tractinsky (CHI '97) replicated this in Israel with "very high correlations".
  - Tractinsky, Katz & Ikar (2000, "What is beautiful is usable"): aesthetics affected *post-use* perceived usability, while actual usability did not.
  - NN/g caveat: beauty makes users forgiving of minor usability problems, not major ones.

  — [Wikipedia](https://en.wikipedia.org/wiki/Aesthetic%E2%80%93usability_effect); [CHI 97 paper](https://chi1997.acm.org/proceedings/paper/nt.html); [Tractinsky et al. 2000](https://mycourses.aalto.fi/pluginfile.php/1645430/mod_folder/content/0/Tractinsky%20%282000%29.pdf); [NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/)

### Inferences
- For a Handwerk audience (non-experts in web design), the Stanford finding suggests that visual polish weighs *more* than for expert evaluators, so the landing page's look is a central trust lever.
- The Tuch result argues for a **simple, conventional layout**: a familiar landing-page structure (logo top left, hero with headline, subline and CTA, then proof and pricing), low element count and generous whitespace. Novelty layouts work against this.

### Gaps
- No primary study in this pass quantifies a **conversion-rate** lift from visual quality. Claims such as "X % of users leave because of bad design" circulate widely but were not traced to primary sources, so they should not be used (this also matters under § 5 UWG if any such claim ever appears in marketing).
- Whether the first-impression findings replicate specifically for German SMB/trades audiences is untested.
