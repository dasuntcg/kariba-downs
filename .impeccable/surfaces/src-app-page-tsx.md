---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Home page

**Scope:** `/`, the public home page. **Mode:** Persuade.

**Audience and job:** a first-time visitor on a phone, usually a horse Owner or buyer who heard the name, deciding whether Kariba Downs is worth contacting. **Action:** start an Enquiry (or call, once the farm phone is supplied). **Proof on hand:** 4K drone footage of the avenue, stables, homestead garden and paddocks (Sept 2026), the farm facts (1700 acres, 15 km Goulburn River frontage, irrigation, near Darley/Swettenham/Yulong/Widden), the seven services, and one real Sale Result (Miss Roseiano, $1.275m to Coolmore, July 2023, as Noorilim Park). **Constraints:** no invented testimonials, staff, rates or claims; the Noorilim Park sign must never be visible; Owners are never shown.

**History:** the first build ("The Farm Ledger", seed:368ad89cdd7c0632) was rejected by the user on 5 Dec 2026: the notebook concept, the small photos and the fonts. This direction replaces it.

## Direction contract

THESIS: The land is the argument. A premium stud page that lets 4K footage of the farm carry the first impression at full bleed, then reads like a well-made stud prospectus. It refuses the gimmick concept, the boxed small photo, and the template of headline-over-cards.

OWN-WORLD: Brand charcoal (#1e2a32) and a deeper night (#121a20) own the cinematic regions; clean white (#ffffff) with charcoal ink owns the reading regions. No cream. Brand green (#428c48) is the single action colour (its deep #2f6b35 on white); brand red stays in the logo only. Gilda Display, large and quiet, sets headlines; Hanken Grotesk sets body and UI, with wide-tracked small caps for nav and labels only (never as eyebrows above headings). Hairline rules (1px, 12-16% alpha) divide lists; no cards, no rounded boxes, no shadows except on film controls. Photography is always full-bleed or full-column, never framed.

STORY: The visitor arrives over the avenue in blossom, reads one line of who this is, can start an enquiry immediately, then sees the farm (stables, garden, paddocks), the seven services as one life in order, horses for sale, the Miss Roseiano result as proof, and enquires.

FIRST VIEWPORT: Full-viewport drone film climbing the pear avenue (landscape cut on wide screens, a native 9:16 cut on phones), a charcoal gradient from the bottom third. Transparent header over it: white logo left, nav and an outline "Enquire" right. Bottom-left, a Gilda headline "Every horse here is known by name." at up to 6rem, one line of farm facts beneath, and the working enquiry starter ("Enquire about [service] →") in the same block. A pause control bottom-right. On phones: headline, facts and starter stacked in the lower half over the portrait film.

FORM: seed: none (pinned) — "Cinematic stud: Full-screen drone video hero, dark charcoal and white, large refined serif, minimal UI. Feels like the premium studs next door (Darley, Widden). Land and horses do the talking." Craft bar: Darley, Widden, Coolmore.

Signature interaction: the hero film recedes as you scroll (scales down from full bleed into an inset frame and dims, scroll-linked) so the statement below rises out of the footage; the services run as one life, a sticky stage column (Foal, Yearling, Racehorse, Broodmare) whose current stage fills as rows pass. Motion grammar: ease-out-expo, scroll-linked where it follows the reader, nothing animates in a loop except the film; all of it off under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Farm phone, inbox and socials are not supplied, so the phone action hides until siteSettings has a phone.
- There are no people or horse photos yet. "Known by name" needs Staff content to prove it.
- Enquiry delivery needs a Sanity write token and an email provider.
