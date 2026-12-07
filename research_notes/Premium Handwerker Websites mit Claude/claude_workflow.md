# Premium-Websites mit Claude: Workflow, Belege, Werkzeuge (Stand 07.12.2026)

Scope: what Anthropic officially recommends for frontend design quality, which prompt patterns are backed by evidence, visual feedback loops, ecosystem tools, pitfalls ("AI slop" waves), and how to scale for a one-person business that generates static HTML/CSS demo sites for German Handwerk businesses (Netlify hosting).

Note on access: the GitHub API and GitHub HTML pages were blocked from this session, so star counts come from a third-party aggregator snapshot (generated 2026-12-06), not directly from GitHub. The frontend-design SKILL.md text was downloaded raw from raw.githubusercontent.com and is quoted verbatim.

## 1. What Anthropic officially recommends for frontend design quality

### Takeaway
Anthropic's official line has three layers. (a) The Nov 2025 blog post and the `<frontend_aesthetics>` prompt explain the root cause, "distributional convergence", and say to avoid default fonts and purple gradients. (b) The current model docs (Opus 4.8, Sonnet 5, Sonnet 5.5) say generic bans only move the model to another fixed palette. Two things work reliably: a concrete, fully specified design direction, or asking for 4 distinct directions and picking one. (c) The current frontend-design skill (2026 rewrite) prescribes a process: brief, token plan, review against brief, build, then screenshot self-critique. It also names the "second-wave" tells explicitly: cream + serif + terracotta, near-black + acid accent, broadsheet look, SaaS card kit, and template chrome.

### Cited Findings
**Blog post "Improving frontend design through Skills" (Nov 12, 2025; Prithvi Rajasekaran, Justin Wei, Alexander Bricken, Applied AI team)**
- Root cause is "distributional convergence": safe, common design choices dominate training data, so unguided output drifts to an "AI slop" default. Generic output makes AI-built interfaces easy to recognize and dismiss. — [Claude blog](https://www.claude.com/blog/improving-frontend-design-through-skills)
- Typography rule: "Never use: Inter, Roboto, Open Sans, Lato, default system fonts". Use contrast extremes: "Use extremes: 100/200 weight vs 800/900, not 400 vs 600". Size jumps of 3x or more. One distinctive font, used decisively. — [Claude blog](https://www.claude.com/blog/improving-frontend-design-through-skills)
- Color: "Commit to a cohesive aesthetic. Use CSS variables for consistency." "Dominant colors with sharp accents outperform timid, evenly-distributed palettes." — [Claude blog](https://www.claude.com/blog/improving-frontend-design-through-skills)
- Motion: CSS-only for HTML, and one orchestrated page load with staggered reveals rather than scattered micro-interactions. Backgrounds: "Create atmosphere and depth rather than defaulting to solid colors." — [Claude blog](https://www.claude.com/blog/improving-frontend-design-through-skills)
- Even with bans in place, the model drifts to the next common pick (the post names "Space Grotesk"). The general prompt is about 400 tokens and ends with "make unexpected choices". — [Claude blog](https://www.claude.com/blog/improving-frontend-design-through-skills)
- Evidence is qualitative only: three before/after pairs (SaaS landing page, blog, admin dashboard). No benchmark metrics. — [Claude blog](https://www.claude.com/blog/improving-frontend-design-through-skills)

**Prompting best practices (platform docs, current)**
- The docs ship a verbatim `<frontend_aesthetics>` system-prompt block. It covers Typography ("Avoid generic fonts like Arial and Inter"), Color & Theme ("Draw from IDE themes and cultural aesthetics for inspiration"), Motion ("one well-orchestrated page load with staggered reveals (animation-delay)"), and Backgrounds ("Layer CSS gradients, use geometric patterns"). It ends: "Vary between light and dark themes, different fonts, different aesthetics. You still tend to converge on common choices (Space Grotesk, for example) across generations. Avoid this: it is critical that you think outside the box!" — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-4-best-practices)
- For design work outside the API, the docs point to Claude Design, "a canvas and design tools where Claude generates and iterates on designs interactively". — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-4-best-practices)

**Model-specific docs (Opus 4.8 / Sonnet 5 / Sonnet 5.5): the most important 2026 update**
- Opus 4.8 "has strong design instincts, with a consistent default house style: warm cream/off-white backgrounds (~#F4F1EA), serif display type (Georgia, Fraunces, Playfair), italic word-accents, and a terracotta/amber accent." This is "a poor fit for dashboards, dev tools, fintech, healthcare, or enterprise apps." — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- "This default is persistent. Generic instructions ('don't use cream,' 'make it clean and minimal') tend to shift the model to a different fixed palette rather than producing variety. Two approaches work reliably: 1. Specify a concrete alternative … 2. Have the model propose options before building." — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- Sonnet 5 docs say the same thing ("might settle into a consistent default visual style"). Because `temperature` is no longer accepted (it returns a 400), "this approach [propose options] is the recommended way to produce meaningfully different design directions across runs." Verbatim prompt: "Before building, propose 4 distinct visual directions tailored to this brief (each as: bg hex / accent hex / typeface, plus a one-line rationale). Ask the user to pick one, then implement only that direction." — [Prompting Claude Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)
- The "concrete alternative" example in the docs is a long natural-language art-direction brief. It includes the atmosphere ("cold monochrome … misted metallic surface"), an exact radius ("4px corner radius consistently"), type character ("square, angular sans-serif with wider letter spacing"), section order (hero, then benefit grid, then ingredients, then CTA), a motion spec ("transition: all 160ms ease out"), and a closed palette ("#E9ECEC, #C9D2D4, #8C9A9E, #44545B, #11171B"). — [Prompting Claude Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)
- Newer models need less anti-slop prompting. A short snippet is enough: "NEVER use generic AI-generated aesthetics like overused font families (Inter, Roboto, Arial, system fonts), cliched color schemes (particularly purple gradients on white or dark backgrounds), predictable layouts … Use unique fonts, cohesive colors and themes, and animations for effects and micro-interactions." — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- Sonnet 5 / Opus 4.8 interpret prompts literally: "If you need Claude to apply an instruction broadly, state the scope explicitly." Front-load task, intent and constraints in the first turn; progressive multi-turn specs reduce efficiency and sometimes performance. — [Prompting Claude Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)
- Sonnet 5.5 (the project's `MODEL_CREATIVE`): existing Sonnet 5 prompts "should perform well without changes". Effort was recalibrated, so start at `high` and move to `medium` for well-specified agentic tasks. At `low` the model "can skip verifying a change". For agentic coding, set `max_tokens` to 128,000 and stream. — [Prompting Claude Sonnet 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5)

**Current frontend-design SKILL.md (anthropics/skills, fetched verbatim 07.12.2026)**
- Persona: "Approach this as the design lead at a design studio known for giving every client a distinct visual identity … This client has already rejected proposals that felt cliché or templated." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Grounding: "The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from." Also: "Build with the brief's real content and subject matter throughout." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Hero: "Open with the most characteristic thing in the subject's world … a big number with a small label, supporting stats, and a gradient accent is the default treatment, so only use it if that's truly the best option." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Typography tells to avoid: "Accenting just a single word or phrase in a headline", "Using all caps for labels", "Adding unnecessary typographic labels above content". Line length under 80 characters. Type scale "following the default guidance of The Elements of Typographic Style". — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- "Visual structure is information": numbered markers (01/02/03) only for real sequences. Motion: "fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- The five calibration clusters of AI-generated design: (1) warm cream (~#F4F1EA) + high-contrast serif + terracotta (~#D97757, "Anthropic's own Claude-interaction accent"); (2) near-black + single acid-green/vermilion accent; (3) broadsheet layout with hairline rules, zero radius, newspaper columns; (4) SaaS card kit (identical rounded cards, one radius everywhere, rgba(0,0,0,.1) shadow, gradient washes); (5) template chrome (tracked-out ALL-CAPS eyebrows, 'A · B · C' meta strings, 'WORD — fragment' labels, #0B0B0B/#111 instead of black, monospace data labels, '→' on buttons). "Where the brief pins down a visual direction, follow it exactly — the brief's own words always win." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Two-pass process: first a compact token plan (4–6 named hex colors, typefaces and roles, layout concept with "ASCII wireframes", principles). Then "review that plan against the brief … if any part of it reads like the generic default … revise that part, say what you changed and why". Only then write code. — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Restraint: "Spend your boldness in one place." Quality floor: responsive, visible focus, reduced motion, accessible. "Critique your own work as you build, taking screenshots to review if your environment supports it — a picture is worth 1000 tokens." Chanel advice: remove one accessory. "if you have a space to quickly jot down notes about what you've tried, it can help you in future passes." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Copy: write from the user's perspective, use active voice, and make CTAs say exactly what happens. — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- The same skill also ships as a Claude Code plugin (`anthropics/claude-code/plugins/frontend-design`), which the docs link. — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-4-best-practices)

### Inferences
- For Handwerk demos, the official guidance points toward deriving the look from the trade's materials and vernacular: wood grain and joinery for a Tischler, tile grids for a Fliesenleger, copper/pipe for SHK, safety yellow and ladders for a Dachdecker. Avoid generic "premium" signals.
- Since the project runs Sonnet 5.5 via the API (no temperature), the documented variety lever is: propose N directions, then select. In an unattended pipeline, selection can be automated (an LLM judge plus rules), or the operator picks from thumbnails in the review queue.
- The repo already has `packages/templates/src/art-direction.ts`, `palettes.ts` and `design-fonts.ts`. That matches the "concrete alternative" approach (a closed palette and type spec per direction) better than open-ended generation.

### Gaps
- The exact date of the SKILL.md rewrite could not be verified via GitHub's commit API (access blocked). Secondary sources say "September 2026" ([Monstric](https://monstric.com/blog/why-claude-code-websites-look-the-same)), unconfirmed.
- No dedicated "Prompting Claude Sonnet 5.5" design section exists. The Sonnet 5 design guidance is inherited.
- Anthropic publishes no quantitative design-quality metric for the skill or the prompts.

## 2. Which prompt patterns work (evidence vs. practitioner claims)

### Takeaway
Best supported (official docs): (1) a fully specified art direction with a closed hex palette, named typefaces, radius, section order and motion spec; (2) "propose 4 directions, then build one"; (3) a plan → self-review → build process; (4) short anti-default bans as a supplement, not the main lever. Banning a look on its own just produces the next default. "Make it award-winning" style prompts have no official backing. The docs say "be ambitious" helps for scope, not style.

### Cited Findings
- Generic negative instructions shift to another fixed palette, while concrete specs are "followed precisely". — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- "Propose 4 distinct visual directions … then implement only that direction" is the recommended replacement for temperature-based variety. — [Prompting Claude Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)
- Claude Code best practices: "One phrase that does still help is `be ambitious`. Claude tends to read a request conservatively and build the smallest thing that satisfies it." The docs give the example "build the settings page from the mockup. be ambitious: empty and error states…" (scope, not aesthetics). The docs also recommend pasting "the screenshot of the design" into the prompt and writing a SPEC.md, then building in a fresh session. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- Positive examples beat negative instructions (general guidance, stated for verbosity): "Positive examples … tend to be more effective than negative examples or instructions that tell the model what not to do." — [Prompting Claude Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)
- Persona plus a "client already rejected cliché proposals" framing, grounding in subject matter, and a token plan before code are all built into Anthropic's own skill. — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Practitioner view (vendor blog, Nov 2026): CLAUDE.md bans remove "the worst tells" but Claude "still picks the next most likely choice". The recommended fix is "brand before code" (name, hex palette, typeface, character, mockup decided first). The author sells a brand tool, and the effectiveness is "argued, not measured". — [Monstric](https://monstric.com/blog/why-claude-code-websites-look-the-same)
- Community reports that the "anti-slop look is now AI slop", i.e. the second-wave defaults, are themselves recognizable. — [Medium, A. Karanjkar](https://medium.com/@anup.karanjkar08/the-anti-slop-look-is-now-ai-slop-11-claude-design-secrets-nobody-tells-you-0c11c2bb2359) (secondary, not verified in detail)
- References and moodboards: Claude Design and community tools extract design systems from existing sites into tokens or DESIGN.md (e.g. `Manavarya09/design-extract` → DTCG tokens with an MCP server; `bergside/design-md-chrome` → DESIGN.md). — [awesome-claude-design-skills](https://github.com/zhuyansen/awesome-claude-design-skills)

### Inferences
- A strong pattern for this project: keep a fixed library of 6–12 hand-curated "art directions" for Handwerk. Each one gets a closed palette, two named fonts (self-hosted for DSGVO, no Google Fonts CDN), a radius, a hero archetype, a motion spec, and 1–2 reference screenshots. Claude picks or receives one direction per business and only varies content, photo crops and accent details. This is the "concrete alternative" approach industrialized.
- "Make it award-winning / Awwwards-level" prompts are unsupported by evidence. Specificity (hex values, font names, section order) is what the docs show working.

### Gaps
- No controlled A/B study (official or independent) was found that compares prompt styles on rated design quality. All evidence is qualitative or vendor-anecdotal.

## 3. Visual feedback loops (screenshots, iterations, desktop + mobile)

### Takeaway
Anthropic's Claude Code docs make verification the central lever: "give Claude a check to run". For UI, that means a browser screenshot next to the mockup, plus asking for evidence. The current skill tells Claude to take screenshots to critique its own work. Practitioners run a Playwright (MCP or script) loop: render, screenshot at desktop and mobile, critique, fix. They report diminishing returns after about 2 passes.

### Cited Findings
- "Claude stops when the work looks done. If it has nothing to run that tells it whether the work actually *is* done, 'looks done' is all it has to go on." Checks listed include "A browser screenshot next to the mockup". "Whichever option you use, ask Claude for *evidence*: … the screenshot." `/verify` has Claude build and run the app and look at the result. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- "Critique your own work as you build, taking screenshots to review if your environment supports it — a picture is worth 1000 tokens." — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Sonnet 5.5: at `low` effort it "sometimes reports a change as done without running a check that exercises it". A verbatim system-prompt paragraph forces a real check. For dense visual inputs, crop or zoom tools help more than raising effort. — [Prompting Claude Sonnet 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5)
- Computer/browser use: images at 1080p are a good balance, and 720p or 1366×768 are cheaper. — [Prompting Claude Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)
- Testing shows "consistent uplift on image evaluations when Claude is able to 'zoom' in on relevant regions". There is a crop-tool cookbook recipe. — [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-4-best-practices)
- Practitioner loop: build, navigate to localhost, screenshot, evaluate (contrast, alignment, hierarchy), iterate. Check mobile and desktop. "Two passes are often enough." Some setups block `browser_evaluate`/`browser_run_code` to reduce attack surface. — [claude-codex.fr workflow](https://claude-codex.fr/en/mcp/workflow-design-playwright/); [Tutorials Dojo](https://tutorialsdojo.com/claude-code-the-web-design-workflow-that-actually-works/); [Medium, Rotbart](https://medium.com/@rotbart/giving-claude-code-eyes-round-trip-screenshot-testing-ce52f7dcc563) (secondary blogs)
- Packaged loops: `design-loop` plugin (stop hook keeps iterating against a localhost URL), `Cheggin/ui-loop` (prompt system), `oil-oil/oil-ui` (explores directions side by side and refines against screenshots, ~4.3k stars). — [design-loop](https://design-loop.vercel.app); [ui-loop](https://github.com/Cheggin/ui-loop); [awesome-claude-design-skills](https://github.com/zhuyansen/awesome-claude-design-skills)
- Automated "tell" detection is feasible without an AI judge. A Playwright DOM/CSS rule scan of 1,590 Show HN pages found 22% with 4+ AI patterns (Adrian Krebs, Apr 2026, as reported). — [Monstric](https://monstric.com/blog/why-claude-code-websites-look-the-same); a zero-dependency scanner exists in [funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design)

### Inferences
- For a batch pipeline (no human in the loop per page), use a scripted Playwright render instead of an interactive MCP. The repo already uses Playwright for screenshots: desktop 1440×900 and mobile 390×844, see CLAUDE.md §5.3. Feed both screenshots back to Claude with a fixed critique rubric (hierarchy, contrast, spacing rhythm, the tell list, the German text overflow from long compound words). Allow at most 2 fix rounds, plus a deterministic lint (fonts used, forbidden patterns, contrast via axe, Lighthouse ≥ 90).
- Mobile matters more than desktop for QR-scan traffic (the letter → phone camera flow), so the mobile screenshot should be the primary judged artifact.

### Gaps
- No source quantified the quality gain per iteration. "Two passes" is practitioner opinion.

## 4. Other tools in the Claude ecosystem (and which are worth it)

### Takeaway
Worth it: Anthropic's frontend-design skill (free, official, current tell list); Playwright (script or MCP) for the visual loop; optionally Claude Design for hand-crafting the fixed design system and art directions once, since it exports standalone HTML and hands off to Claude Code. Figma MCPs only matter if you design in Figma. Large community skills (ui-ux-pro-max, taste-skill, impeccable, hallmark) are popular but mostly repackage the same anti-default advice. Their big style catalogs also risk pulling in yet another generic look. Use them as reference reading, not pipeline dependencies.

### Cited Findings
- Claude Design (Anthropic Labs): launched April 2026 as a research preview for prototypes, slides and one-pagers. It builds a design system from a team's codebase or design files and applies it to later projects. A September 2026 update added design-system import from GitHub, design files or uploads, checks output against the system, and lets admins lock a team to one system. Export to PDF, PPTX, standalone HTML, Canva, and later Vercel, Wix and others, with handoff to Claude Code. No confirmed native Figma import/export. Available on paid plans (Pro/Max/Team/Enterprise). — [Anthropic announcement](https://www.anthropic.com/news/claude-design-anthropic-labs); [VentureBeat](https://venturebeat.com/technology/anthropic-ships-major-claude-design-overhaul-with-design-system-imports-code-round-trips-and-a-fix-for-its-token-burning-problem); [Claude Design product page](https://claude.com/product/claude-design); [DataCamp](https://www.datacamp.com/sv/blog/claude-design) (search-result summaries; not fetched in full)
- Star counts below are from an aggregator snapshot generated 2026-12-06. The aggregator itself shows inconsistent numbers across its sections, so treat them as rough: — [awesome-claude-design-skills](https://github.com/zhuyansen/awesome-claude-design-skills)
  - `nextlevelbuilder/ui-ux-pro-max-skill`: ~159.8k. Design-system generator; other sources cite 79 styles, 192 palettes, 74 font pairings ([skill roundup](https://www.fadeadeniyi.com/guide/top-10-claude-design-skills), secondary).
  - `Leonxlnx/taste-skill`: ~126.3k (93.7k in another section of the same page). Art direction, reference images, browser check.
  - `nexu-io/open-design`: ~111.3k. Local-first open-source design agent workspace.
  - `Nutlope/hallmark`: ~67.6k (29.8k elsewhere on the page). Anti-slop skill.
  - `emilkowalski/skills`: ~63.2k.
  - `GLips/Figma-Context-MCP`: ~16.4k. Figma layout data for coding agents.
  - `google-labs-code/stitch-skills`: ~16.9k. `onlook-dev/onlook`: ~28.2k.
  - `Manavarya09/design-extract`: ~5.3k. Site → DTCG tokens, with an MCP server.
  - `oil-oil/oil-ui`: ~4.3k. Direction exploration plus screenshot refinement.
- `pbakaus/impeccable`: estimates range from 80k to 122k stars. Described as 24 commands and 62 detector rules against generic AI design, Apache-2.0. — [search summary of skill roundups](https://www.paralect.com/skills/top-design-skills) (secondary, star counts unverified)
- Anthropic's `anthropics/skills` repo was reported at ~179k stars on Sep 29, 2026, and frontend-design at 1,134,112 installs as of Nov 10, 2026. — [Monstric](https://monstric.com/blog/why-claude-code-websites-look-the-same) (secondary)

### Inferences
- The Netlify MCP connector in this environment exposes an `import-claude-design-from-url` tool (observed in this session's tool list). That suggests a Claude Design → Netlify path for one-off designs. For a batch pipeline, the existing in-repo template and renderer path stays the better fit.
- Figma MCP adds value only if the operator maintains masters in Figma. For a one-person shop, Claude Design or hand-written tokens in code are simpler.

### Gaps
- No independent quality comparison of community skills with real measurement was found. Star counts could not be verified directly on GitHub (blocked).

## 5. Pitfalls: why output looks generic, and the second-wave look

### Takeaway
Generic output comes from distributional convergence. Every ban creates a new attractor: wave 1 was purple gradient + Inter + three cards; wave 2 is cream #F4F1EA + serif (Fraunces/Playfair) + terracotta #D97757 + italic word accents + eyebrow labels. Anthropic now documents wave 2 itself. The way out is not more bans but an explicit, subject-derived direction, plus a deterministic tell-check.

### Cited Findings
- Opus 4.8 house style: cream ~#F4F1EA, Georgia/Fraunces/Playfair, italic word accents, terracotta/amber. "This default is persistent." — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- The skill's five clusters: cream/serif/terracotta, near-black + acid accent, broadsheet, SaaS card kit, and template chrome (eyebrows, middots, em-dash labels, monospace labels, → on buttons). — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Study (as reported): 4,725 Show HN pages from 2016–2026. Pages with AI-era tells went from 2/310 in 2016 to 199/425 (47%) in 2026. Inter was the body font on 23% of 2026 pages. Basic defects fell from 72% to 37%, so quality rose while sameness rose too. — [Monstric, citing Pavithra Lamahewa "The Same Page"](https://monstric.com/blog/why-claude-code-websites-look-the-same)
- Typical tells: purple/indigo gradients (linked to Tailwind's indigo-500 default), three identical feature cards, pill badges, eyebrow labels, invented stat banners, fade-up animations, glass/glow, generic copy. — [Monstric](https://monstric.com/blog/why-claude-code-websites-look-the-same)
- One 2026 practitioner test found teal on cream with a serif headline as the new default in its sample (22 pages, none with purple gradient). — search summary of [Medium/agentskillshub roundups](https://agentskillshub.top/best/ai-design/) (secondary, unverified)

### Inferences
- Several German Handwerk-specific pitfalls fall out of the official tell list. Invented stat banners ("500+ zufriedene Kunden") are also a § 5 UWG problem, which matches project rule 8. Eyebrow labels over every section are another. Stock "01/02/03" process steps are fine only when they reflect a real process (e.g. Anfrage → Aufmaß → Angebot → Ausführung). Cream + serif + terracotta reads "boutique café", not "Meisterbetrieb".
- Long German compound words (e.g. "Sanitärinstallationsmeisterbetrieb") break large display type on 390 px mobile. Add `hyphens: auto` with `lang="de"` and test it in the screenshot loop.

### Gaps
- No source specific to German Handwerk web aesthetics was found in this research scope.

## 6. How to scale: many demos per week, consistent quality

### Takeaway
Anthropic's guidance and the evidence favor a hybrid. A fixed, human-curated design system with a small set of concrete art directions (closed palettes, fonts, layout archetypes) handles quality and brand consistency. Claude generates per-business content and picks or adapts a direction within those constraints. A screenshot-critique loop plus a deterministic tell/a11y linter guards each output. Fully free generation per page is the most likely to converge on a house style and the hardest to QA at volume.

### Cited Findings
- Explicit specs are followed precisely, and generic instructions don't produce variety. — [Prompting Claude Opus 4.8](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8)
- Front-load full specs in the first turn for autonomous agents; it improves token efficiency and performance. — [Prompting Claude Sonnet 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5)
- The skill recommends keeping notes on what was tried, because "Human creatives have memory and always try to do something new". — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Claude Design's model is to build the design system once and apply it everywhere, with output checked against it and teams lockable to one system. — [VentureBeat](https://venturebeat.com/technology/anthropic-ships-major-claude-design-overhaul-with-design-system-imports-code-round-trips-and-a-fix-for-its-token-burning-problem)
- Critique of free-form skill generation: it "builds a new direction from the brief each time and provides no persistent brand". — [Monstric](https://monstric.com/blog/why-claude-code-websites-look-the-same)
- Prompt caching and the effort parameter control cost. With Sonnet 5.5, changing top-level effort between requests invalidates the cache. — [Prompting Claude Sonnet 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5)

### Inferences: recommended step-by-step workflow (synthesized from the findings above)
1. **One-off design-system phase (human + Claude Code/Claude Design, ~1–2 days).** Use the frontend-design skill's two-pass process to create 6–12 Handwerk art directions. Derive each from trade materials and vernacular (Holz, Fliese, Kupfer, Beton, Stahl, Glas). Each direction gets 4–6 named hex values, two self-hosted fonts, a radius, a hero archetype, a motion spec (one orchestrated load sequence, `prefers-reduced-motion`) and an ASCII wireframe. Review each against the five tell clusters and the Handwerk pitfalls. Store them as tokens in code (the repo already has `art-direction.ts`, `palettes.ts`, `design-fonts.ts`).
2. **Per-business brief (automated).** Inputs: trade, city, real services from OSM/Places, rating (only if allowed), and the operator's contact block. Claude Sonnet 5.5 returns structured JSON for content only: headline, service examples marked as examples, FAQ. The direction is chosen by rule (trade → allowed directions, rotated to avoid repeats in the same street or city), or by having Claude "propose 3 directions from the allowed set with a one-line rationale" and an automated judge picking one.
3. **Render (deterministic).** Fill a static HTML/CSS template from the chosen direction's tokens. No free CSS generation per page, or only within a scoped "accent" slot.
4. **Visual QA loop.** Playwright screenshots at 1440×900 and 390×844 go to Claude, using a fixed rubric (hierarchy, contrast, crop of hero photo, text overflow with German compounds, tells present?). Allow at most 2 fix rounds, editing only tokens and content slots. Then run a deterministic gate: axe/contrast, Lighthouse ≥ 90, a forbidden-pattern scan (fonts list, eyebrows, invented numbers, → in buttons), and noindex present.
5. **Human review** (first 30 per project rule, then sampling) from thumbnails in the review queue.
6. **Learn.** Log direction × trade × scan/CTA rate (fits the existing L5 optimizer). Retire directions that start looking samey, and add new ones by hand every few months, since the "next default" drifts.
7. **Deploy** static output to Netlify. Self-host fonts and images (no third-party CDN, DSGVO).

### Gaps
- No published data on conversion differences between template-based and fully generated small-business sites.
- Costs per demo were not researched here; they depend on token volume and screenshot count.
