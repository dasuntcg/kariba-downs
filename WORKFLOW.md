# Project workflow: which command at each stage

A step-by-step guide to building the Kariba Downs website with the installed skills, from first idea to after launch.
The full description of every command is in [SKILLS.md](SKILLS.md).

Tick the boxes as you go. Steps marked *(optional)* can be skipped.

---

## Stage 0: Set up (once)

- [ ] `/impeccable init`: answer the questions about the business, audience and tone. Creates `PRODUCT.md`, which every design skill reads.
- [ ] `/impeccable hooks status`: confirm the automatic design checker is on.
- [ ] `/init` *(after the first code exists)*: writes `CLAUDE.md` so future sessions understand the project.

**Done when:** `PRODUCT.md` exists and describes the business correctly.

---

## Stage 1: Plan

Decide what the site is for and what goes on it, before any design or code.

- [ ] `/grill-with-docs`: Claude questions you about the plan: who visits, what they need, which pages, what counts as success. Agreed terms go into `GLOSSARY.md`, big decisions into `docs/adr/`.
- [ ] `/seo plan local-service`: SEO strategy: target keywords, page structure, content plan.
- [ ] `/seo cluster <main keyword>` *(optional)*: groups related searches into topics so each page has a clear job.
- [ ] `/impeccable shape <page or feature>`: plans the layout and user experience of each key page (start with the home page).

**Done when:** you have a page list, the main keywords for each page, and a plan for the home page.

---

## Stage 2: Design and build

- [ ] `/design-taste-frontend`: builds the site or a page, with one design system throughout.
- [ ] `/run`: after each change, start the site and look at it.
- [ ] `/prototype` *(optional)*: unsure between options? Builds several versions of a section so you can switch between them.
- [ ] `/impeccable live` *(optional)*: click on elements in the browser and try alternatives.
- [ ] `/pick-ui-library` *(when needed)*: before adding a carousel, gallery, booking widget or similar.
- [ ] `/impeccable document`: once the look is settled, writes `DESIGN.md` (colours, type, spacing) so later work stays consistent.

**Done when:** every page in the plan exists and looks right on your screen.

---

## Stage 3: Content and on-page SEO

- [ ] `/seo content-brief <page topic>`: one brief per important page, before writing or rewriting its text.
- [ ] `/impeccable clarify [page]`: sharpens headings, buttons and labels.
- [ ] Ask in plain words: "add page titles, meta descriptions and Open Graph tags to every page".
- [ ] Ask in plain words: "add LocalBusiness schema to the home page" (or the type that fits; `/seo schema` checks it after launch).
- [ ] Ask in plain words: "create a sitemap.xml and robots.txt".
- [ ] Ask in plain words: "make the content easy for AI search to quote" (`/seo geo` checks it after launch).

**Done when:** every page has real text, a title and a description, and the home page has schema.

> Most `/seo` commands need a live web address. Until launch, ask in plain words as shown above.

---

## Stage 4: Refine the design

Work page by page, the home page first.

- [ ] `/impeccable critique [page]`: scored review that tells you what's weak.
- [ ] Fix what the critique found with the matching command:
  - Hierarchy or spacing feels off → `/impeccable layout`
  - Text looks plain or hard to read → `/impeccable typeset`
  - Too dull → `/impeccable bolder` or `/impeccable colorize`
  - Too busy → `/impeccable quieter` or `/impeccable distill`
- [ ] `/find-animation-opportunities`: where motion would help.
- [ ] `/animate` or `/choreograph`: build the motion it suggested (a hero entrance, for example).
- [ ] `/review-animations`: strict check of the motion.
- [ ] `/impeccable polish [page]`: final pass on each page.

**Done when:** every page has been critiqued and polished.

---

## Stage 5: Pre-launch checks

- [ ] `/mobile-native`: feels right on a phone.
- [ ] `/impeccable adapt [page]`: layout works on all screen sizes.
- [ ] `/fix-layout-shift`: nothing jumps while loading (Google measures this).
- [ ] `/impeccable audit`: accessibility, performance and responsive checks.
- [ ] `/impeccable optimize` and `/animation-performance` *(if anything feels slow)*.
- [ ] `/break-ui`: tries long names, empty states and odd content on forms and cards.
- [ ] `/impeccable harden`: error states, edge cases, a 404 page.
- [ ] `/impeccable foundations`: checklist of site basics: favicon, 404, secrets.
- [ ] `/security-review`: especially for contact or booking forms.
- [ ] `/code-review`: final bug check.
- [ ] Test on a real phone, not just the browser.

**Done when:** every check passes and you've opened the site on a real phone.

---

## Stage 6: Launch (first week)

Now there's a live address, so the SEO commands can check the real site.

- [ ] `/seo audit <url>`: full health check with a score. Fix the critical items first.
- [ ] `/seo technical <url>`: confirms Google can crawl and index every page.
- [ ] `/seo schema <url>`: validates the structured data.
- [ ] `/seo sitemap <url>`: validates the sitemap.
- [ ] `/seo local <url>`: Google Business Profile, address/phone consistency, reviews.
- [ ] `/seo geo <url>`: AI search readiness.
- [ ] Set up Google Search Console and submit the sitemap. Then `/seo google` can pull real Google data (needs API credentials).
- [ ] `/seo drift baseline <url>`: saves a snapshot to compare later changes against.

**Done when:** the audit shows no critical issues, the sitemap is submitted, and the baseline is saved.

---

## Stage 7: After launch (ongoing)

### Every time you change the site
1. `/seo drift baseline <url>` before the change (if the page matters for search).
2. Make the change, checking it with `/run`.
3. `/code-review` before committing.
4. After it's live, `/seo drift compare <url>` to catch anything that broke.

### Adding a new page
`/seo content-brief` → `/impeccable shape` → build → `/impeccable critique` → `/impeccable polish` → `/seo page <url>` once it's live.

### Monthly
- [ ] `/seo audit <url>`
- [ ] `/seo google` *(once set up)*: clicks, impressions and Core Web Vitals from Google.
- [ ] `/seo local <url>` or `/seo maps`: local ranking and reviews.
- [ ] `/seo backlinks <url>` *(every few months)*: who links to the site.

### Maintenance (every few months, or when the code feels messy)
- [ ] `/improve-codebase-architecture`: report of what to restructure, then plan the change with you.
- [ ] `/simplify`: tidies recently changed code.
- [ ] `/impeccable doctor`: updates out-of-date Impeccable files.

---

## Every working session

| When | Command |
|---|---|
| Start | Say what you want to work on. Claude picks the skill, or check this file. |
| While working | `/run` to see changes |
| Before committing | `/code-review` |
| End of a design session | `/learn-taste`: turns the corrections you made into rules in `DESIGN.md` so they stick |

**Lost?** `/ask-emil` for motion and UI, `/impeccable` for design, `/seo` for search.
