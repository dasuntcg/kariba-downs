# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) with Sanity Studio embedded at `/studio`, hosted on Vercel (the developer's account). Sanity project created by the developer; the farm is given access later. See [docs/adr/0001-nextjs-sanity-vercel.md](docs/adr/0001-nextjs-sanity-vercel.md).

## Users

**Primary:** a first-time visitor on a phone who has heard the name Kariba Downs and is checking whether the farm is worth contacting. Typically a horse **Owner** (often part of a syndicate) looking for somewhere to foal, raise, spell or pre-train their horses, or a buyer looking at a **Horse for Sale**.

**Secondary:** people following the farm's horses (news and results), and farm staff who publish content through Sanity several times a week.

**Later (v2):** **Owners** and their **Members** logging in to an Owners Portal to see their own horses.

Domain terms are defined in [GLOSSARY.md](GLOSSARY.md) and used exactly.

## Product Purpose

The public website for Kariba Downs, a thoroughbred farm in Northern Victoria, formerly Noorilim Park, now under new ownership. It introduces the farm and its people, explains its seven services, lists **Horses for Sale**, shows **Sale Results** and **Race Results**, and publishes **News Posts**. Success means a visitor sends an **Enquiry** or picks up the phone.

## Positioning

In priority order:

1. **The people and their care.** An experienced, hands-on team that knows each horse individually.
2. **Every stage, one farm.** A horse can be foaled, weaned, prepped, spelled and pre-trained without leaving the property.
3. **The land itself.** 460 acres with substantial Goulburn River frontage, sand-based loam, irrigable throughout, in Victoria's prime thoroughbred breeding country.
4. **Next to the major studs.** Close to Darley, Swettenham, Yulong and Widden, which makes **Walk-out** practical.

## Operating Context

- Visitors mostly arrive on phones, often after hearing the name from someone in the industry.
- The thoroughbred industry runs on phone calls. Phone numbers must be easy to reach, and the **Enquiry** form requires a phone number.
- Services are quoted per horse, so the site shows no rates and every service ends with an enquiry.
- Farm staff publish **News Posts**, **Horses for Sale** and results in Sanity, often weekly. Editors are the **Proprietor** (admin) plus one or two staff.
- Australian thoroughbreds all age on 1 August. Foal and Yearling stages follow that rule.
- Australian English spelling throughout.

## Capabilities and Constraints

**v1 pages:** Home · About (the story, the Noorilim Park history and Our People) · The Farm (location, facilities and pasture) · Services (an overview plus Foaling, Broodmare Care, Agistment, Weaning, Yearling Prep, Spelling and Pre-training) · Horses for Sale · Results · News · Contact · Privacy.

- A **Horse** is one record for life. It is hidden unless staff publish it, and it is shown automatically while it is listed as a **Horse for Sale** or has a published result. Sire and dam are plain names.
- A **Horse for Sale** shows "price on application" by default, with an optional price. Marking it sold creates a **Sale Result**.
- **Race Results**: parked. They'll be a table fed from JSON data whose format is still to come. Manual entry must also work.
- **Ownerships**, **Owners** and **Members** are modelled now but never shown publicly in v1. See [docs/adr/0002-ownerships-modelled-before-portal.md](docs/adr/0002-ownerships-modelled-before-portal.md).
- **Enquiry** form: name, email, phone (required), enquiry type (one of the 7 services, Horse for Sale, or General), number of horses (optional), and message. Each Enquiry is emailed to one farm inbox and saved in Sanity.
- Videos are embedded from Vimeo. Analytics is GA4, disclosed on the Privacy page, with no cookie banner at launch.
- Domain: registered by the Proprietor, but access is still pending. Build on a Vercel preview URL. If the farm controls noorilimpark.com.au, its old URLs 301-redirect to the new ones.

**Undecided or pending:** the Race Results JSON format, the farm inbox address, the editors' names, social links (placeholders until supplied), the legal entity and ABN for the Privacy page, and the new staff for Our People.

## Brand Commitments

- **Name:** Kariba Downs. Mention Noorilim Park only as the farm's history.
- **Logo:** [assets/source/brand/kariba-downs-logo.svg](assets/source/brand/kariba-downs-logo.svg). "KARIBA" is in red serif capitals and "DOWNS" in green, with a line-drawn horse head whose mane flows into the lettering. Brand colours: red `#d60f0f`, green `#428c48` and slate `#1e2a32`. Variants may be derived by recolouring or cropping only. The artwork itself must not be redrawn.
- **Colour use (revised 6 Dec 2026, at the user's request for more brand colour):** slate/charcoal and white carry the site, and the logo's colours run through it. Paddock green (a deep shade of the logo green) is the action colour and grounds the farm's own sections and closings; the logo red marks the current place; the footer shows the full-colour logo on white. Red is never used for errors or prices. No cream or warm off-white backgrounds.
- **Type (agreed):** a large, refined serif for headings and sans-serif body text, unless the brand designer supplies fonts. No handwriting or script faces. The exact pair is being chosen (6 Dec 2026) from five on trial.
- **Look (agreed 5 Dec 2026):** cinematic premium stud, alongside Darley, Widden and Coolmore. Full-bleed farm footage and photography lead; minimal interface. No metaphor-driven concepts (the "farm ledger" notebook was rejected).
- **Voice:** warm and family-run, as if talking to the people who will care for your horse. Personal and welcoming, never hype.

## Evidence on Hand

- The logo files (above).
- A few photos and videos from the farm, to go in `assets/source/` and be used as working placeholders so the Proprietor can see progress. A professional shoot may replace them later. Videos are stored with Git LFS.
- The previous website's films (noorilimpark.com.au, downloaded 6 Dec 2026, in `assets/source/videos/noorilim-site/`): horses, foals, the stables and aerials, used as page loops. Anything showing the Noorilim name, logo, freeze brand or entrance sign, and the former staff interviews and portraits, is not used. **To confirm:** that the new owners hold the rights to this footage (it may belong to the previous owners or the videographer).
- Farm facts, corrected by the partners (Sean Dingwall, forwarded by Chris Dziedzic, 7 Dec 2026): 460 acres (not 1,700), substantial Goulburn River frontage (no km figure; the old 15 km was wrong), 145 Carters Road, Arcadia VIC 3631, the whole property irrigable, own cereal hay and lucerne, two barns with horse walkers, a foaling unit with cameras and floodlights, a high-care mare and foal barn, crushes in three places, a walk-out service to all Victorian stallions. Team, vision and story supplied by Sean (in `src/content/farm.ts`). **To confirm:** whether cattle are still run; Chris's and Kerry's titles and Kerry's surname; phone, email and socials.
- History: Miss Roseiano was sold to Coolmore for $1.275m in July 2023, under the Noorilim Park name.
- Privacy policy draft: [docs/content/privacy-policy.md](docs/content/privacy-policy.md).
- **Absent, do not fabricate:** testimonials, client names, Owner names, prices or rates, staff names and profiles under the new ownership, or awards.

## Product Principles

1. **Lead with people.** Every page should make it feel that someone specific will look after your horse.
2. **One horse, one story.** A horse's stages, sales and results belong to a single Horse, and the site tells that story in one place.
3. **The phone is the conversion.** Every page makes calling or enquiring effortless on a phone.
4. **Owners' privacy by default.** Nothing about Owners or which horses are on the farm is public unless staff deliberately publish it.
5. **Easy for staff to keep fresh.** If staff can't publish it in a few minutes, the site will go stale, as the old site did after 2023.
