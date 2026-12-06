# Website skills: command reference

Every installed Claude Code skill that helps with building websites, in one place.
Type these in the Claude Code chat, not the terminal.
For which command to use at each stage of the project, see [WORKFLOW.md](WORKFLOW.md).

- `[target]` means an optional file, page or component, e.g. `/impeccable polish index.html`. `<url>` means a page address.
- You can also just describe what you want. Claude picks the right skill on its own, except the ones marked **type-only**, which run only when you type them.
- Skills marked "global" live in `C:\Users\dasun\.claude\skills\` and work in every project. Skills marked "project" live in this folder's `.claude/skills/` and only work here.

---

## ⭐ Most wanted: start here

The commands you'll use most, in the order you'd normally use them on this site.

| # | Command | When |
|---|---|---|
| 1 | `/impeccable init` | **Once, first.** Records the business, audience and tone in `PRODUCT.md` so every other skill uses them. |
| 2 | `/grill-with-docs` | **Type-only.** Plan the site before building: Claude questions you about it and writes down the decisions. |
| 3 | `/seo plan local-service` | SEO strategy before the pages are written: keywords, site structure, content plan. |
| 4 | `/design-taste-frontend` | Build the site or a page. |
| 5 | `/run` | Start the site and screenshot it to see your change working. |
| 6 | `/impeccable critique [target]` | Design review of a page, with scores. |
| 7 | `/impeccable polish [target]` | Final quality pass on a page before it ships. |
| 8 | `/mobile-native` | Check it feels right on a phone. |
| 9 | `/fix-layout-shift` | Stop content jumping while the page loads (also helps Google ranking). |
| 10 | `/seo audit <url>` | Full SEO health check with a score and a fix list. |
| 11 | `/seo local <url>` | Google Business Profile, map pack, reviews, local search. |
| 12 | `/seo schema <url>` | Adds the structured data Google uses for rich results. |
| 13 | `/code-review` | Check your changes for bugs before committing. Add `--fix` to apply the fixes. |

> Until the site is live there's no URL for the SEO commands to check. Before launch, describe what you want instead, e.g. "check the SEO of index.html" or "add LocalBusiness schema to the home page".

---

## 1. Impeccable (Paul Bakaus): design, critique and polish

Global. Everything runs through `/impeccable <command> [target]`.
Typing `/impeccable` alone shows a menu suggested for your project.

### Set up first
| Command | What it does |
|---|---|
| `/impeccable init` | Interviews you and writes `PRODUCT.md` (the business, audience, tone). **Run this once per project first.** |
| `/impeccable document` | Writes `DESIGN.md` (colours, type, spacing) from the existing code. |
| `/impeccable extract [target]` | Pulls reusable tokens and components into the design system. |
| `/impeccable shape [feature]` | Plans the UX/UI of a feature before any code is written. |

### Review
| Command | What it does |
|---|---|
| `/impeccable critique [target]` | UX design review with scored heuristics. |
| `/impeccable audit [target]` | Technical checks: accessibility, performance, responsive. |

### Refine
| Command | What it does |
|---|---|
| `/impeccable polish [target]` | Final quality pass before shipping. |
| `/impeccable bolder [target]` | Pushes a safe or bland design further. |
| `/impeccable quieter [target]` | Tones down a loud or overstimulating design. |
| `/impeccable distill [target]` | Strips it back to the essentials. |
| `/impeccable harden [target]` | Production-ready: errors, edge cases, translations. |
| `/impeccable onboard [target]` | First-visit flows, empty states. |

### Enhance
| Command | What it does |
|---|---|
| `/impeccable animate [target]` | Adds purposeful motion. |
| `/impeccable colorize [target]` | Adds strategic colour to a monochrome UI. |
| `/impeccable typeset [target]` | Improves type hierarchy and font choices. |
| `/impeccable layout [target]` | Fixes spacing, rhythm and visual hierarchy. |
| `/impeccable delight [target]` | Adds personality and memorable touches. |
| `/impeccable overdrive [target]` | Pushes past conventional limits. |

### Fix
| Command | What it does |
|---|---|
| `/impeccable clarify [target]` | Better copy, labels and error messages. |
| `/impeccable adapt [target]` | Adapts the layout for other screen sizes. |
| `/impeccable optimize [target]` | Finds and fixes UI performance problems. |

### Iterate in the browser
| Command | What it does |
|---|---|
| `/impeccable live` | Click elements in the browser and try alternatives. |
| `/impeccable generate [n] [action] [element]` | Generates n variants of an element to choose between. |

### Maintenance
| Command | What it does |
|---|---|
| `/impeccable hooks on` / `off` / `status` | Turns the automatic design checker on or off for this project. |
| `/impeccable doctor` | Finds and repairs out-of-date Impeccable files. |
| `/impeccable foundations` | Checklist of site basics (404 page, icons, CI, secrets, …). |
| `/impeccable pin <command>` | Makes a shortcut, e.g. `pin polish` gives you `/polish`. |

> Impeccable also added hooks to your user settings that run a design check after every file edit and at the end of each turn, in every project. Turn them off per project with `/impeccable hooks off`.

---

## 2. Taste Skill: build whole company websites

Global.

| Command | What it does |
|---|---|
| `/design-taste-frontend` | Builds, redesigns or reviews a full company/landing site: one design system, real photography, a hero entrance, quiet micro-interactions. Checks the result in a real browser before calling it done. Works with static HTML/CSS, React, Next.js, Vue, Svelte, Astro, Tailwind. |

---

## 3. Emil Kowalski pack: motion and UI craft

Global. Not sure which to use? Start with **`/ask-emil`**.

### Build
| Command | What it does |
|---|---|
| `/emil-design-eng` | Main skill: UI polish, hover/press states, transitions and small details. |
| `/animate` | Builds one animation from scratch with the right curve, duration and properties. |
| `/choreograph` | Several things moving together: staggers, hero entrances, sequences. |
| `/gestures` | Drag, swipe and sheet interactions that follow the finger. |
| `/prototype` | **Type-only.** Builds several versions of a UI piece behind a switcher so you can pick one. |
| `/pick-ui-library` | **Type-only.** Recommends a trusted library for a task (dialogs, toasts, carousels, …). |
| `/ask-sonner` | Help with the Sonner toast library. |

### Review and fix
| Command | What it does |
|---|---|
| `/review-animations` | **Type-only.** Strict review of animations against Emil's rules. |
| `/improve-animations` | Audits every animation on the site and writes prioritised fix plans (doesn't edit code). |
| `/find-animation-opportunities` | Suggests where motion would help, and where it wouldn't (doesn't edit code). |
| `/remove-animations` | Removes unnecessary animations when the site feels slow or busy. |
| `/animation-performance` | Fixes janky or stuttering animations. |
| `/fix-layout-shift` | Finds content that jumps while loading and fixes the cause, with before/after videos. |
| `/mobile-native` | Makes the site feel right on phones: 100vh bug, tap highlights, zooming inputs, notch. |
| `/break-ui` | Stress-tests a component with worst-case content (long names, empty lists, emoji). |

### Reference
| Command | What it does |
|---|---|
| `/apple-design` | Apple's interface and motion principles, translated for the web. |
| `/animation-vocabulary` | Tells you the proper name of an effect you can only describe. |
| `/learn-taste` | **Type-only.** Run at the end of a session: turns your design corrections into rules in `DESIGN.md`. |
| `/ask-emil` | **Type-only.** Points you to the right skill or sequence of skills. |

---

## 4. Claude SEO (AgricIDaniel/claude-seo): search rankings

Project. Everything runs through `/seo <command>`. Each command also works on its own with a dash, e.g. `/seo-local <url>` is the same as `/seo local <url>`.
Not sure where to start? Run `/seo audit <url>`. It works out what kind of business the site is for and suggests the next commands.

### Audit and check
| Command | What it does |
|---|---|
| `/seo audit <url>` | Full site audit: crawls up to 500 pages, runs specialist checks in parallel, gives a health score and a prioritised fix list. |
| `/seo page <url>` | Deep check of one page: titles, meta tags, headings, content, schema, images, speed. |
| `/seo technical <url>` | Technical audit: crawling, indexing, security, URLs, mobile, Core Web Vitals, JavaScript rendering. |
| `/seo content <url>` | Content quality and trust signals (E-E-A-T), readability, thin content. |
| `/seo images <url>` | Alt text, file sizes, formats, lazy loading. Use `/seo images optimize` to convert images to WebP/AVIF. |
| `/seo sxo <url>` | Checks whether the page is the type Google wants to show for its keyword, from the visitor's point of view. |

### Build in
| Command | What it does |
|---|---|
| `/seo schema <url>` | Finds, validates and writes structured data (JSON-LD) for rich results. |
| `/seo sitemap <url>` / `/seo sitemap generate` | Checks an existing XML sitemap, or writes a new one. |
| `/seo geo <url>` | Gets the site quoted in Google AI Overviews, ChatGPT and Perplexity: AI crawler access, `llms.txt`, quotable passages. |
| `/seo hreflang [url]` | Language and region tags, if the site has more than one language. |

### Local business
| Command | What it does |
|---|---|
| `/seo local <url>` | Google Business Profile, name/address/phone consistency, directory listings, reviews, local schema. |
| `/seo maps [command] [args]` | Map ranking grid, competitors nearby, reviews across Google and Tripadvisor. Fullest results need DataForSEO. |

### Plan and write
| Command | What it does |
|---|---|
| `/seo plan <business-type>` | SEO strategy and roadmap. Types: `local-service`, `agency`, `ecommerce`, `publisher`, `saas`, `generic`. |
| `/seo content-brief <topic or url>` | Brief for writing a page: target keywords, outline, word counts per section, internal links. |
| `/seo cluster <seed-keyword>` | Groups keywords into topic clusters and plans the pillar pages and links between them. |
| `/seo competitor-pages [url or generate]` | Writes "X vs Y" and "alternatives to X" comparison pages. |
| `/seo programmatic [url or plan]` | Planning pages generated at scale from data (e.g. one page per location). |
| `/seo flow [stage] [url or topic]` | Step-by-step prompts from the FLOW framework (Find, Leverage, Optimize, Win). |

### Track over time
| Command | What it does |
|---|---|
| `/seo drift baseline <url>` | Saves a snapshot of the page's SEO before you change it. |
| `/seo drift compare <url>` | Compares the page with the snapshot to catch anything that broke. |
| `/seo drift history <url>` | Shows the changes over time. |
| `/seo backlinks <url>` | Who links to the site: referring domains, anchor text, harmful links. Free sources, or DataForSEO for more. |

### Needs extra setup (API keys or extensions)
| Command | What it does |
|---|---|
| `/seo google [command] [url]` | Real Google data: Search Console, PageSpeed, Core Web Vitals field data, indexing, GA4. Needs Google API credentials. |
| `/seo dataforseo [command]` | Live search results, keyword volumes and competitor data. Needs a DataForSEO account. |
| `/seo image-gen [og\|hero\|product\|infographic] <description>` | Generates social preview and hero images. Needs the Gemini "banana" extension. |
| `/seo ecommerce <url>` | Product SEO and Google Shopping. Only relevant if the site sells products. |

---

## 5. Matt Pocock skills: planning and architecture

Project.

| Command | What it does |
|---|---|
| `/grill-with-docs` | **Type-only.** Planning: Claude questions you hard about a plan or design and writes the agreed terms into `GLOSSARY.md` and big decisions into `docs/adr/` as it goes. |
| `/improve-codebase-architecture` | **Type-only.** Refactoring: scans the code, opens an HTML report of what to restructure with before/after diagrams, then questions you about the one you pick. |
| `/domain-modeling` | Keeps `GLOSSARY.md` and the decision records up to date. Starts on its own when you discuss terminology. |
| `/grilling` | The questioning part on its own, without writing docs. Also starts if you say "grill me". |
| `/codebase-design` | Vocabulary and rules for designing code modules. Used by `/improve-codebase-architecture`. |

---

## 6. Built into Claude Code: run, review, ship

| Command | What it does |
|---|---|
| `/run` | Starts the site and takes screenshots to check a change works. |
| `/code-review [low…xhigh]` | Reviews your current changes for bugs. Add `--fix` to apply the fixes. |
| `/simplify` | Cleans up the changed code (quality, not bugs). |
| `/security-review` | Security review of your pending changes. |
| `/dataviz` | Rules for any chart, graph or stats block on the site. |
| `/init` | Writes a `CLAUDE.md` describing this project for future sessions. |

---

## Which skill when?

Several packs overlap. A rough guide:

| You want to… | Use |
|---|---|
| Plan the site or a feature before building | `/grill-with-docs`, then `/impeccable shape` |
| Build a whole site or page from scratch | `/design-taste-frontend` or `/impeccable shape` → build |
| Review or improve a page that already exists | `/impeccable critique` → `/impeccable polish` |
| Add or fix motion | `/animate`, `/choreograph`, `/review-animations` (Emil) |
| Fix one specific aspect (type, colour, spacing) | `/impeccable typeset` / `colorize` / `layout` |
| Get found on Google | `/seo audit` → `/seo local` → `/seo schema` |
| Clean up messy code | `/improve-codebase-architecture` (structure) or `/simplify` (recent changes) |

Notes:
- `/animate` is Emil's skill. Impeccable's version is `/impeccable animate`.
- `/impeccable audit` checks design (accessibility, performance, responsive). `/seo audit` checks search rankings.

---

*Also installed but not for websites: `animate-expo` (React Native), `write-swift`, the Remotion video skills, and the Apex Turf brand skill.*
