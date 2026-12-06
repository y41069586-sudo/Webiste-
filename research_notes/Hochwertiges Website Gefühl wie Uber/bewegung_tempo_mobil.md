# Bewegung, Tempo und Mobil-Gefühl ("Uber-App-Gefühl") für eine statische HTML/CSS/Vanilla-JS-Landingpage

Research date: 2026-12-06. Scope: motion, micro-interactions, perceived performance, mobile touch feel, reduced motion, and modern CSS support. Primary sources were used wherever possible (Material Components docs, IBM Carbon, Uber's open-source Base Web source code, web.dev, W3C, MDN browser-compat-data, NN/g). Anything without a source is in "Inferences" or "Gaps".

---

## 1. Motion: durations, easing curves, what feels snappy vs. slow, what feels cheap

### Takeaway
Premium motion is short (about 100–300 ms for most UI, never more than about 400–500 ms), starts fast and settles gently (ease-out or "decelerate" curves for entering elements, ease-in or accelerate for exits), and scales with distance and size. Animations that run too long, repeat often, or move large areas (parallax, scroll-jacking) read as sluggish or cheap. Material 3, IBM Carbon and Uber's Base Web agree on this.

### Cited Findings

**NN/g (Nielsen Norman Group), animation duration**
- Most UI animations should be 100–500 ms, scaled to complexity and travel distance. Use the shortest duration that still looks smooth. — [NN/g: Executing UX Animations: Duration and Motion Characteristics](https://www.nngroup.com/articles/animation-duration/)
- Simple feedback (checkboxes, toggles): about 100 ms. Large changes (for example a modal entering): 200–300 ms. Typical upper range is 100–400 ms; keep 400 ms for big movements across large screens. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- Entering elements take slightly longer than exiting ones, for example 300 ms to appear and 200–250 ms to disappear. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- "It is far more common for animations to be too long than too short." "At 500ms, animations start to feel like a real drag for users." Even "a tenth of a second too long" can make an animation feel "jarring and annoying". — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- The more often users see an animation, the shorter and more subtle it should be. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- Parallax and scroll-jacking effects are "frequently frustrating, dizzying, and annoying." — [NN/g](https://www.nngroup.com/articles/animation-duration/)

**Material Design 3 (official tokens, from the Material Components for Android docs)**
- Easing curves:
  - Standard `cubic-bezier(0.2, 0, 0, 1)`: utility animations that begin and end on screen.
  - Standard decelerate `cubic-bezier(0, 0, 0, 1)`: entering the screen.
  - Standard accelerate `cubic-bezier(0.3, 0, 1, 1)`: exiting the screen.
  - Emphasized: a two-segment path (`M 0,0 C 0.05,0,0.133333,0.06,0.166666,0.4 C 0.208333,0.82,0.25,1,1,1`), which is not a single cubic-bezier.
  - Emphasized decelerate `cubic-bezier(0.05, 0.7, 0.1, 1)`: entering.
  - Emphasized accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)`: exiting.
  — [material-components-android Motion.md](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md)
- Duration tokens: Short1–4 = 50/100/150/200 ms; Medium1–4 = 250/300/350/400 ms; Long1–4 = 450/500/550/600 ms; ExtraLong1–4 = 700/800/900/1000 ms. Longer durations are for larger areas or longer travel. — [Motion.md](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md)
- Spring ("physics") system: fast spatial (damping 0.9, stiffness 1400) for small components like buttons and switches; default spatial (0.9/700) for partial-screen elements like bottom sheets; slow spatial (0.9/300) for full screen. "Effects" springs (damping 1, no overshoot) are for color and opacity, which "should not overshoot." — [Motion.md](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md)
- Caveat: the m3.material.io page itself would not render for extraction (it is JS-only), and third-party token sets name `cubic-bezier(0.2,0,0,1)` inconsistently ("emphasized" in some, "standard" in the official Android docs). — [search summary incl. Material Android docs](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)

**IBM Carbon motion**
- Durations: fast-01 = 70 ms (button, toggle micro-interactions); fast-02 = 110 ms (fade); moderate-01 = 150 ms (small expansion, short movement); moderate-02 = 240 ms (expansion, toast); slow-01 = 400 ms (large expansion, important notifications); slow-02 = 700 ms (background dimming only). — [Carbon Design System: Motion](https://carbondesignsystem.com/elements/motion/overview/)
- Easing, productive and expressive versions:
  - Standard: `cubic-bezier(0.2, 0, 0.38, 0.9)` productive; `cubic-bezier(0.4, 0.14, 0.3, 1)` expressive.
  - Entrance: `cubic-bezier(0, 0, 0.38, 0.9)` productive; `cubic-bezier(0, 0, 0.3, 1)` expressive.
  - Exit: `cubic-bezier(0.2, 0, 1, 0.9)` productive; `cubic-bezier(0.4, 0.14, 1, 1)` expressive.
  — [Carbon](https://carbondesignsystem.com/elements/motion/overview/)
- "Productive" motion (subtle, efficient) is for button states, dropdowns and revealing information. "Expressive" motion is "reserved for occasional significant moments" such as opening a page or a primary action. Duration scales with distance and size, on a non-linear scale. — [Carbon](https://carbondesignsystem.com/elements/motion/overview/)

**Uber Base (Base Web, Uber's open-source React design system; theme source code)**
- Timing tokens (ms): 100, 150, 200, 250, 300, 400, 500, 600, 700, 800, 900, 1000, 1500, 3000, 5000, 7000. — [uber/baseweb src/themes/shared/animation.ts](https://raw.githubusercontent.com/uber/baseweb/main/src/themes/shared/animation.ts)
- Easing curves:
  - `easeOutCurve` `cubic-bezier(.2, .8, .4, 1)`
  - `easeDecelerate` / easeOutQuintic `cubic-bezier(0.22, 1, 0.36, 1)`
  - `easeInCurve` `cubic-bezier(.8, .2, .6, 1)`
  - `easeAccelerate` / easeInQuintic `cubic-bezier(0.64, 0, 0.78, 0)`
  - `easeInOutCurve` `cubic-bezier(0.4, 0, 0.2, 1)`
  - `easeAccelerateDecelerate` `cubic-bezier(0.83, 0, 0.17, 1)`
  - `easeInOutQuinticCurve` `cubic-bezier(0.86, 0, 0.07, 1)`
  - `easeResponsiveAccelerate` `cubic-bezier(0.11, 0, 0.5, 0)`
  - linear
  — [baseweb animation.ts](https://raw.githubusercontent.com/uber/baseweb/main/src/themes/shared/animation.ts)
- A web search for "Uber Base design system motion" found no public Uber Base motion guideline document with usage rules. Only the token values in the open-source code above were found (see Gaps).

**Other systems for comparison**
- eBay Playbook motion tokens run from 17 ms ("instant") to 1000 ms, with standard easing `cubic-bezier(0.3, 0, 0, 1)` (from a search-result summary; not fetched directly). — [eBay Playbook motion tokens](https://playbook.ebay.com/design-system/tokens/motion-tokens)

### Inferences
- **Consensus duration scale for a landing page:**
  - 70–120 ms for press, hover and color feedback.
  - 150–250 ms for small reveals (accordions, dropdowns, menu).
  - 250–350 ms for larger panels and sheets.
  - Never over 400 ms for UI. 500 ms and above only for background dimming or one-off hero moments.
- **Uber-like curve:** Uber's `easeDecelerate` `cubic-bezier(0.22, 1, 0.36, 1)` and M3's emphasized decelerate `cubic-bezier(0.05, 0.7, 0.1, 1)` are both strong ease-outs: fast start, long soft landing. This shape produces the snappy "app" feel. Use it for entering elements and use an accelerate curve, shorter, for exits.
- **Avoid "linear" and the default `ease`** for movement. Use linear only for opacity or progress.
- **Cheap signals:**
  - Long durations (500 ms and up).
  - Everything fading or sliding up on scroll, which is frequent and repetitive, so NN/g's frequency rule applies.
  - Bounce or overshoot on colors and opacity (Material explicitly forbids overshoot for effects).
  - Parallax and scroll-jacking.
  - Staggered cascades that delay content the user wants to read.
- **Premium signals:** motion that has a purpose (it shows where something came from or went), is consistent (same tokens everywhere), and gets out of the way.
- **Expressive motion is rare on purpose.** Following Carbon's split, use expressive or longer motion at most for the hero entrance and the primary CTA moment, and productive motion everywhere else.

### Gaps
- Apple HIG motion page: no concrete ms values could be extracted (developer.apple.com HIG pages are JS-rendered and were not fetched). Apple is known to favor spring-based motion, but no numeric source was confirmed.
- Uber Base usage rules, meaning which curve and duration go with which component, are not publicly documented. Only the raw tokens are available.
- The m3.material.io "Easing and duration" web page did not render. Values come from the official Android implementation docs instead.

---

## 2. Micro-interactions: press feedback, hover, focus, sticky header, smooth scrolling

### Takeaway
Feedback must appear within 100 ms to feel "direct". Press, hover and focus states are the highest-value micro-interactions: they are cheap, frequent and should be very short (70–150 ms). Animate only `transform` and `opacity` so interactions do not cause layout shifts or jank.

### Cited Findings
- 0.1 s is the limit for users to feel the system is "reacting instantaneously" and that they are directly manipulating the UI. Up to 1 s keeps the flow of thought uninterrupted. Above 1 s, show that work is happening. Above about 10 s, show a percent-done indicator. — [NN/g: Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/)
- For complex interactions, show initial visual feedback in the very next frame, "the earliest opportunity". — [web.dev: INP](https://web.dev/articles/inp)
- Carbon assigns 70 ms (`duration-fast-01`) to button and toggle micro-interactions and 110 ms to fades. — [Carbon Motion](https://carbondesignsystem.com/elements/motion/overview/)
- Material uses "fast" springs (stiffness 1400 spatial / 3800 effects) for small components like buttons and switches. Effects (color and opacity) must not overshoot. — [Material Motion.md](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md)
- Transform-based animations do not cause layout shifts. Use `transform: scale()` instead of `width`/`height` and `translate()` instead of `top`/`left`. — [web.dev: CLS](https://web.dev/articles/cls)
- Layout shifts within 500 ms of a tap, click or keypress are flagged `hadRecentInput` and excluded from CLS. Scroll-triggered shifts are not excluded. This matters for a sticky header that changes height while scrolling. — [web.dev: CLS](https://web.dev/articles/cls)
- Frequent animations should be the shortest and most subtle. — [NN/g](https://www.nngroup.com/articles/animation-duration/)

### Inferences
These are practitioner rules derived from the sources above; no single primary source states them.

- **Button press:**
  - `:active { transform: scale(0.97) }`. Use 0.96–0.98: subtle, not a "squish".
  - Transition about 80–120 ms with an ease-out curve, and instant or very short on press-down.
  - Release back in about 150–200 ms.
  - Pair it with a slight darkening of the background color.
  - Never animate `width`, `height` or `padding`.
- **Hover:**
  - Wrap hover in `@media (hover: hover) and (pointer: fine)` so touch devices do not get "sticky" hover states after a tap.
  - Change color, shadow or a small translateY (1–2 px) over 120–150 ms.
- **Focus:**
  - Use `:focus-visible`, not `:focus`, so mouse clicks do not show rings but keyboard users do.
  - Use a clearly visible 2–3 px outline with an offset, in brand color, with sufficient contrast.
  - Never `outline: none` without a replacement.
- **Sticky header:**
  - Keep it compact (about 56–64 px on mobile).
  - Avoid height changes on scroll. If it shrinks or hides, use `transform: translateY(-100%)` (hide on scroll down, show on scroll up) so it does not push content and cause CLS.
  - Add a subtle shadow or border only after scrolling starts. That can be done with a scroll-driven animation or an IntersectionObserver sentinel, not a scroll listener on every frame.
- **Smooth scrolling:**
  - `html { scroll-behavior: smooth }` only inside `@media (prefers-reduced-motion: no-preference)`.
  - Set `scroll-margin-top` on anchor targets equal to the sticky header height.
  - Never hijack the scroll wheel or touch scrolling (NN/g: scroll-jacking is "frustrating, dizzying").
- **Tap highlight:**
  - `-webkit-tap-highlight-color: transparent` is acceptable only if the element has its own clear `:active` state. Otherwise the tap feedback is lost.

### Gaps
- No primary source (design-system docs) was fetched that prescribes a specific `:active` scale value. The 0.96–0.98 range is a practitioner convention, not a documented standard.
- No source fetched on `-webkit-tap-highlight-color` behavior; it is not standardized (WebKit/Blink-specific).

---

## 3. Perceived performance: Core Web Vitals, business evidence, fonts, images, lazy loading, skeletons

### Takeaway
"Fast" in 2026 means passing Core Web Vitals at the 75th percentile on mobile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. For a static landing page the biggest levers are:
- Never lazy-load the hero/LCP image.
- `fetchpriority="high"` on that image.
- AVIF/WebP at the right size.
- Little render-blocking CSS and JS.
- Fonts that do not block or shift text.

Business evidence (Deloitte/Google 2020, Akamai 2017, Google 2016) consistently links tenths of a second to conversion, but all of these studies are sponsored and somewhat dated.

### Cited Findings

**Core Web Vitals thresholds (current, 75th percentile of page loads, measured separately for mobile and desktop)**
- LCP: good ≤ 2.5 s; poor > 4.0 s. — [web.dev: Vitals](https://web.dev/articles/vitals); [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)
- INP: good ≤ 200 ms; needs improvement 200–500 ms; poor > 500 ms. INP measures input delay, processing duration and presentation delay, from tap, click or keypress until the next frame is painted. — [web.dev: INP](https://web.dev/articles/inp)
- INP "became a stable Core Web Vital metric in 2024," replacing FID. — [web.dev: Vitals](https://web.dev/articles/vitals)
- CLS: good ≤ 0.1; needs improvement 0.1–0.25; poor > 0.25. — [web.dev: CLS](https://web.dev/articles/cls)
- A page passes only if all three metrics are "good" at the 75th percentile. — [web.dev: Vitals](https://web.dev/articles/vitals)

**LCP breakdown and tactics**
- Target shares of LCP time:
  - Time to First Byte (TTFB): about 40%.
  - Resource load delay: under 10%.
  - Resource load duration: about 40%.
  - Element render delay: under 10%.
  — [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)
- "Never lazy-load the LCP image". It always adds delay. Put the LCP image in the initial HTML so the preload scanner finds it. — [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)
- Use `fetchpriority="high"` on the likely LCP image, but only on one or two images. Use `fetchpriority="low"` for off-screen images. Use `<link rel="preload" as="image" fetchpriority="high">` if the image is only referenced in CSS. — [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)
- Use modern image formats such as AVIF or WebP, at optimal size and compressed. Use a CDN with efficient caching. Use data URLs only for small resources. — [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)
- Keep render-blocking CSS smaller than the LCP resource and inline only small critical CSS. Load scripts with `async` or `defer`, never synchronously in `<head>`. Break up long tasks. — [web.dev: Optimize LCP](https://web.dev/articles/optimize-lcp)

**Font loading without layout shift**
- `font-display` behavior:

  | Value | Block period | Swap period | Notes |
  |---|---|---|---|
  | `block` | 2–3 s | Infinite | Text invisible while loading |
  | `swap` | 0 ms | Infinite | Text appears at once; a late font causes a visible shift |
  | `fallback` | 100 ms | 3 s | Font swaps only if it arrives within 3 s |
  | `optional` | 100 ms | None | Lowest shift risk; web font skipped if late |

  Chromium and Firefox hide text for up to 3 s by default; Safari blocks indefinitely. — [web.dev: Font best practices](https://web.dev/articles/font-best-practices)
- Recommendation: `optional` for body text when performance is the priority, `swap` for branding fonts delivered early. Use `size-adjust` on the fallback font to reduce CLS. — [web.dev: Font best practices](https://web.dev/articles/font-best-practices)
- Use WOFF2 (about 30% better compression than WOFF), subset fonts and use `unicode-range`, and use fewer fonts. `system-ui` avoids a font download entirely. Variable fonts pay off only when many weights are used. Replace icon fonts with SVG. — [web.dev: Font best practices](https://web.dev/articles/font-best-practices)
- Common CLS causes:
  - Images or videos without dimensions.
  - Web fonts that render a different size than their fallback.
  - Late-resizing third-party widgets.
  - Content injected above existing content.
  — [web.dev: CLS](https://web.dev/articles/cls)

**Business evidence (speed vs. conversion and bounce)**
- **Deloitte "Milliseconds Make Millions"** (commissioned by Google, 2020; 4 weeks of mobile data; retail findings based on 20.5 million sessions across 15 brands):
  - A 0.1 s mobile speed improvement raised retail conversions by 8.4% and average order value by 9.2%.
  - Travel conversions rose by 10.1%.
  - The PDF executive summary rounds these to about 8% and 10%.
  — [Deloitte](https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html); [web.dev case study](https://web.dev/case-studies/milliseconds-make-millions); [report PDF](https://www2.deloitte.com/content/dam/Deloitte/ie/Documents/Consulting/Milliseconds_Make_Millions_report.pdf)
- **Akamai (formerly SOASTA), Spring 2017, about 10 billion retail visits:**
  - A 100 ms delay can reduce conversion by up to 7%. The 7% figure is mainly a smartphone result: −7.1% on smartphones, −3.8% on tablets, −2.4% overall at 2.8 s vs. 2.7 s.
  — [Akamai press release 2017](https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report)
- **Google 2016 "Need for Mobile Speed":** 53% of mobile visits are likely abandoned if a page takes longer than 3 s to load. This is the original source; Akamai repeats the number. — [Google blog](https://blog.google/products/admanager/the-need-for-mobile-speed/)

**Progress and skeleton feedback**
- Show that the system is working for delays above 1 s. For 2–10 s use a light indicator, not a full percent bar, which can flicker distractingly. Use a percent-done bar above about 10 s. — [NN/g Response Times](https://www.nngroup.com/articles/response-times-3-important-limits/)

### Inferences
- **For a static landing page, skeletons are rarely needed.** Content should be in the HTML. Skeletons and placeholders matter mainly for any async block (for example a form-submit state or a loaded map). The better pattern is reserving space (`aspect-ratio`, `width`/`height` attributes) so nothing shifts.
- **Lazy loading:** native `loading="lazy"` on below-the-fold images only, with explicit `width`/`height` or `aspect-ratio`, plus `decoding="async"`. Use `<picture>` with AVIF, then WebP, then JPEG fallback, and `srcset`/`sizes`.
- **Hero:** one optimized hero image (or a CSS/SVG hero), `fetchpriority="high"`, no carousel/slider in the hero.
- **The business studies are vendor-sponsored** (Google, Akamai), focus on large e-commerce, and are 6–10 years old. Use them directionally ("every 100 ms counts"), not as precise forecasts for a small local business site.
- **Static HTML has a natural advantage** (fast TTFB from a CDN, no hydration). The main risks are heavy images, web fonts and third-party scripts (chat widgets, analytics, map embeds). Load embeds like Google Maps only on interaction (click-to-load) to protect LCP and INP.

### Gaps
- No primary 2025/2026 study with new conversion-vs-speed figures was found. The most-cited numbers are still from 2016–2020.
- No primary source fetched on skeleton screens vs. spinners (for example NN/g's skeleton article). No numbers on perceived wait reduction from skeletons can be given.
- LCP "needs improvement" (2.5–4.0 s) is implied by the sources (good ≤ 2.5, poor > 4.0).

---

## 4. Mobile feel: touch targets, thumb zone, sticky bottom CTA, viewport units, safe areas, input zoom

### Takeaway
Use a design target of at least 44–48 px for all tap targets, with 8 px spacing. The legal/accessibility floor is 24 px (WCAG 2.2 AA). Put the primary CTA within easy thumb reach (bottom of the screen). Use `svh`/`dvh` instead of `100vh` for full-height sections. Keep all form inputs at a 16 px font size or larger to avoid iOS auto-zoom.

### Cited Findings
- **WCAG 2.2 SC 2.5.8 Target Size (Minimum), Level AA:** pointer targets must be at least 24 × 24 CSS px. Exceptions:
  - Spacing: a 24 px circle centered on each target does not intersect another target.
  - Equivalent control elsewhere on the page.
  - Inline links in text.
  - User-agent default controls.
  - Essential presentation.
  — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- SC 2.5.5 Target Size (Enhanced) uses 44 × 44 CSS px, and W3C recommends aiming for it for important links and controls. 2.5.5 is Level AAA (per secondary sources). — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html); [search summary](https://www.w3.org/WAI/GL/mobile-a11y-tf/wiki/Proposed_SC_Target_Size)
- **Apple:** "Create controls that measure at least 44 points x 44 points so they can be accurately tapped with a finger." — [Apple Developer: Design tips](https://developer.apple.com/design/tips)
- **Google/Android:** touch targets at least 48 × 48 dp, spaced at least 8 dp apart. The visible icon can be smaller (for example 24 dp) with padding making up the 48 dp area. — [Android Accessibility Help: Touch target size](https://support.google.com/accessibility/android/answer/7101858)
- **Hoober 2013 observational study of phone grips:** one-handed 49%, cradled 36%, two-handed 15%. Of the one-handed users, 67% used the right thumb. Hoober later updated his guidance (in the "Design for Fingers, Touch, and People" series) and warned that the classic thumb-zone graphic is "not correct as the only standard". — [UXmatters: How Do Users Really Hold Mobile Devices?](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)
- A List Apart's thumb-zone summary: only about a third of the screen is effortless to reach (bottom, opposite side of the thumb). — [A List Apart (thumb zone figure)](https://alistapart.com/1-2-phone-grips-jpg/); [Smashing: Design for one-hand usage](https://smashingmagazine.com/2020/02/design-mobile-apps-one-hand-usage/)
- **Viewport units:**
  - `svh` = viewport with the browser UI expanded (smallest).
  - `lvh` = viewport with the UI retracted (largest).
  - `dvh` switches between the two.
  - `100vh` is too tall on load on mobile because the toolbars are expanded.
  - Support: Chrome/Edge 108, Firefox 101, Safari 15.4.
  - Dynamic viewport values "do not update at 60fps"; browsers throttle or debounce them.
  — [web.dev: The large, small, and dynamic viewports](https://web.dev/blog/viewport-units)
- **iOS input zoom:** iOS Safari zooms into inputs whose computed font size is under 16 px.
  - Fix: `font-size: max(16px, 1em)` (or 16px or more) on `input`, `select`, `textarea`.
  - Watch inherited rem sizes.
  - Do not use `maximum-scale=1` / `user-scalable=no`, which harms accessibility.
  — [Rick Strahl: Preventing iOS Textbox Auto Zooming](https://weblog.west-wind.com/posts/2023/Apr/17/Preventing-iOS-Textbox-Auto-Zooming-and-ViewPort-Sizing); [CSS-Tricks (Josh Comeau TIL)](https://css-tricks.com/?p=339455); [dev.to: CSS micro tip](https://dev.to/danburzo/css-micro-tip-make-mobile-safari-not-have-to-zoom-into-inputs-1fc1)

### Inferences
- **Practical size rule:** 48 × 48 px minimum hit area for all primary taps (CTA, menu, phone/WhatsApp buttons), at least 44 px for secondary, at least 8 px gap. On mobile, primary CTA buttons should be full-width or nearly full-width, about 48–56 px tall.
- **Sticky bottom CTA on mobile:**
  - A fixed bar at the bottom ("Anrufen" / "Termin anfragen") puts the main action in the thumb zone. This is the most "app-like" single pattern.
  - Pad it with `padding-bottom: calc(12px + env(safe-area-inset-bottom))` and set `viewport-fit=cover` in the viewport meta so it clears the iPhone home indicator.
  - Reserve matching `padding-bottom` on `body` so the bar never covers the last content or the footer.
  - Hide it while the hero CTA is visible (IntersectionObserver) so the same CTA does not appear twice.
- **Full-height hero:** `min-height: 100svh` (fallback `100vh` first) avoids the jump of `dvh` while scrolling. `dvh` can resize during scroll and feel janky; this is an inference from web.dev's throttling note.
- **No horizontal scroll:**
  - `max-width: 100%` on media and `overflow-wrap: anywhere` for long words and URLs.
  - Test at 320–390 px width.
  - Avoid `100vw` widths: they include the scrollbar on desktop and can cause overflow.
  - `overflow-x: clip` on wrappers, not `hidden` on `body`, which breaks `position: sticky`.
- **Input types:** use `type="tel"`, `type="email"`, `autocomplete`, and `inputmode` to get the right mobile keyboards.

### Gaps
- No primary source fetched for `env(safe-area-inset-*)` and `viewport-fit=cover` (MDN/WebKit). These are standard practice but not verified in this session.
- No controlled study found on conversion lift from sticky bottom CTAs on mobile landing pages.
- Apple HIG's full layout and motion pages could not be fetched (JS-rendered). Only the Apple "Design tips" 44 pt line was confirmed.

---

## 5. prefers-reduced-motion and accessibility as quality signals

### Takeaway
Respecting `prefers-reduced-motion` is cheap and a clear quality signal. Replace scaling, panning and parallax with opacity fades or no motion, rather than removing feedback entirely. Combine it with visible focus states, WCAG 2.2 target sizes and layout-stable animation for a site that feels "built properly".

### Cited Findings
- `prefers-reduced-motion` has the values `no-preference` and `reduce`. It is set by OS settings:
  - iOS: Settings > Accessibility > Motion.
  - macOS: Accessibility > Display/Motion > Reduce motion.
  - Android 9+: "Remove animations".
  - Windows 10/11: Animation effects.
  - GNOME and KDE settings.
  — [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- "Scaling or panning large objects can be vestibular motion triggers". MDN's example replaces a scaling animation with an opacity-only "dissolve" as "a more muted animation that is not a vestibular motion trigger." — [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- web.dev's CLS guidance explicitly says to respect `prefers-reduced-motion` when animating. — [web.dev: CLS](https://web.dev/articles/cls)
- Parallax and scroll-jacking are "dizzying" (NN/g). This is a usability and a vestibular concern. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- Visible focus and target sizes are WCAG 2.2 requirements (2.5.8, 24 px AA). — [W3C 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

### Inferences
- **Recommended pattern:** write motion "opt-in", for example `@media (prefers-reduced-motion: no-preference) { … transitions/animations … }`. Under `reduce`:
  - Keep color and opacity state changes, at 0–100 ms.
  - Remove translate, scale and parallax.
  - Disable `scroll-behavior: smooth`.
  - Disable View Transitions (for example `@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none } }`).
- **Quality checklist:**
  - `:focus-visible` rings.
  - `lang="de"`.
  - Contrast AA (4.5:1 for text).
  - Tap targets of 44–48 px or more.
  - No motion-only information.
  - No autoplay video with motion, or provide pause.
- **In Germany:** the BFSG (Barrierefreiheitsstärkungsgesetz, in force since 28 June 2025) makes accessibility increasingly expected for B2C services. This needs separate legal verification before it is used as a claim, since small businesses may be exempt.

### Gaps
- WCAG 2.3.3 "Animation from Interactions" (AAA) was not fetched in this session. Its exact wording is not verified here.
- BFSG applicability to the target businesses' websites was not researched (out of scope; needs legal check).

---

## 6. Modern CSS for an app-like feel: View Transitions, scroll-driven animations, @starting-style, text-wrap (browser support 2026)

### Takeaway
Safe to use now:
- `@starting-style`: all engines.
- `text-wrap: balance`: all engines.
- Same-document View Transitions: Baseline since Oct 2025.

Use as progressive enhancement:
- Cross-document (MPA) View Transitions: Chrome/Edge 126+ and Safari 18.2+; Firefox only listed from version 162.
- Scroll-driven animations: Chrome 115+, Safari 26+, Firefox 159+.
- `text-wrap: pretty`: no Firefox.

All degrade gracefully, so a static page can use them without polyfills, provided content never depends on them.

### Cited Findings (MDN browser-compat-data, fetched 2026-12-06)
- **Scroll-driven animations** (`animation-timeline`, `scroll()`, `view()`): Chrome/Edge 115, Firefox 159 (Android 159), Safari/iOS 26. No flags noted. — [BCD animation-timeline.json](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/animation-timeline.json)
  - Conflict: one web source claims Baseline "Newly available" since 27 Oct 2026 with Firefox 159; another says Firefox was still behind a flag in mid-2026. The Firefox 159 stable release date could not be verified against Mozilla release notes. — [search results, e.g. css-animation.com](https://www.css-animation.com/modern-view-transitions-scroll-apis/)
- **Cross-document View Transitions** (`@view-transition { navigation: auto }`): Chrome/Edge 126, Safari/iOS 18.2, Firefox 162 (per BCD). Web sources disagree on Firefox, and some say it is not in release builds. Treat it as Chromium + Safari only until confirmed. — [BCD view-transition.json](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/at-rules/view-transition.json); [search summary](https://blogs.abhipanseriya.dev/blog/view-transitions-went-cross-browser-the-spa-lost-its-best-excuse)
- **Same-document View Transitions** (`document.startViewTransition()`): Baseline Newly available as of 14 Oct 2025 (Firefox 144). — [web.dev blog](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
- **`@starting-style`:** Chrome/Edge 117, Firefox 129, Safari/iOS 17.5, so it works in all engines. It enables CSS-only entry animations for elements that appear (e.g. `display: none` → `block`, popovers, dialogs). — [BCD starting-style.json](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/at-rules/starting-style.json)
  - It covers same-document insertions only. For cross-document entries, animate `::view-transition-new` instead. — [search summary](https://www.css-animation.com/modern-view-transitions-scroll-apis/)
- **`text-wrap-style` / `balance`:** Chrome/Edge 130, Firefox 124, Safari/iOS 17.5. — [BCD text-wrap-style.json](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/text-wrap-style.json)
- **`text-wrap: pretty`:** Chrome/Edge 130, Safari/iOS 26, Firefox not supported. — [BCD text-wrap-style.json](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/text-wrap-style.json)

### Inferences
- **Headings:** `h1, h2, h3 { text-wrap: balance }` and `p { text-wrap: pretty }`. Zero risk, instant "typeset" polish, and unsupported browsers fall back to normal wrapping.
- **Menu, accordion, toast entry:** `transition` plus `@starting-style` (and `transition-behavior: allow-discrete` for `display`). This gives native, JS-free entry animations, e.g. opacity 0 → 1 and translateY(8px) → 0 over 200 ms with a decelerate curve.
- **Multi-page site (e.g. Impressum/Datenschutz pages):**
  - `@view-transition { navigation: auto; }` gives an app-like cross-fade between pages in Chrome and Safari at no cost; Firefox simply navigates normally.
  - Keep the default cross-fade short (about 150–250 ms) and wrap it in `prefers-reduced-motion: no-preference`.
  - Optionally give the header a `view-transition-name` so it stays still.
- **Scroll-driven animations:**
  - Use them sparingly: a header shadow or a reading-progress bar, not "everything fades up" (see section 1).
  - Wrap them in `@supports (animation-timeline: view())` plus reduced-motion guards.
  - Make sure content is visible by default (no `opacity: 0` without support), so no browser ever shows invisible content.
- **Performance:** animate only `transform` and `opacity` (compositor-friendly, no CLS). Use `will-change` only temporarily, not globally.

### Gaps
- Exact stable release dates for Firefox 159 and 162 could not be verified against Mozilla's release calendar. At Firefox's roughly 4-week cadence (144 shipped 14 Oct 2025), 159 and 162 may still be upcoming in Dec 2026 or early 2027. The release schedule should be checked before claiming "Baseline".
- `transition-behavior: allow-discrete`, the Popover API and `interpolate-size` / `calc-size()` (for animating to `height: auto`) were not checked in BCD this session.
