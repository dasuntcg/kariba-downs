---
name: Kariba Downs
description: A thoroughbred farm on Goulburn River country, shown by its own land at full bleed and read like a stud prospectus.
colors:
  night: "#121a20"
  charcoal: "#1e2a32"
  ink: "#1e2a32"
  ink-soft: "#55616b"
  ink-faint: "#6b7680"
  white: "#ffffff"
  line: "rgb(30 42 50 / 0.14)"
  fog: "rgb(255 255 255 / 0.74)"
  fog-line: "rgb(255 255 255 / 0.18)"
  red: "#d60f0f"
  red-bright: "#ff5a4e"
  green: "#428c48"
  paddock: "#2f6b35"
  green-ink: "#2f6b35"
  green-deep: "#265a2c"
  green-bright: "#8fd095"
  error: "#b3261e"
typography:
  display:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(2.75rem, 1.4rem + 5.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.5rem + 3vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  figure:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(3rem, 1.6rem + 5.6vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontFeature: "tnum, lnum"
  title:
    fontFamily: "Gilda Display, Georgia, serif"
    fontSize: "clamp(1.625rem, 1.35rem + 0.9vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.12
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.14em"
  button:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 4rem)"
  section: "clamp(5rem, 3rem + 7vw, 10rem)"
  row: "1.75rem"
  row-lg: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.green-ink}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.6rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.white}"
  button-on-paddock:
    backgroundColor: "{colors.white}"
    textColor: "{colors.paddock}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.6rem"
    height: "3.25rem"
  button-ghost:
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.6rem"
    height: "3.25rem"
  button-ghost-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  text-link:
    textColor: "{colors.green-ink}"
    typography: "{typography.button}"
  text-link-on-dark:
    textColor: "{colors.green-bright}"
    typography: "{typography.button}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1rem"
    height: "3.25rem"
  film-control:
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    size: "2.75rem"
---

# Design System: Kariba Downs

## Overview

**Creative North Star: "The Land Is the Argument"**

The farm itself makes the case. Drone film and stills of the avenue, stables, garden and paddocks run at full bleed in charcoal and night. Between them, white reading regions set out the farm the way a good stud prospectus does: a large, quiet serif heading on the left and the record on the right, in hairline-divided rows. The interface stays small and square so the land and the type carry the page.

The density is low and the pace is cinematic. Sections breathe on a fluid vertical rhythm of 5 to 10rem. The rhythm alternates footage and dark charcoal with white reading regions, so no two neighbouring regions share a surface. The logo's colours run through the page (revised 6 Dec 2026, at the user's request for more brand colour). Paddock green, the deep shade of the logo's green, is the action colour and also grounds the farm's own sections and every closing strip. Kariba red, the logo's red, marks where the visitor is. The footer closes every page on white with the full-colour logo.

The user rejected the earlier notebook concept (cream paper, margin rules, a script face) on 5 Dec 2026. This system carries none of it: no cream or warm off-white, no metaphor dressing and no handwriting.

**Key Characteristics:**
- Full-bleed drone film and photographs, never boxed or framed as small pictures.
- Charcoal and night for footage and dark regions; clean white for reading.
- Paddock green for action and for the farm's own section grounds; Kariba red for "you are here".
- Gilda Display, large and quiet, at weight 400 only; Hanken Grotesk for everything else.
- Hairline rows instead of cards; square corners everywhere except the round film control.
- Scroll-linked motion with ease-out-expo, all of it off under reduced motion.

## Colors

The palette is cool charcoal and white carrying the logo's two colours: Downs green as the action colour and a section ground, and Kariba red as a small marker of place.

### Primary
- **Paddock Green** (green-ink / paddock, #2f6b35): the deep shade of the logo's green. It is the action colour: it fills the primary button, colours text links on white and marks focus outlines and the field focus ring. As **paddock** it is also a section ground: the home farm facts, About's "Three things", the Services quote steps and every next-step strip. White type on it is 6.4:1, and its secondary text is white at 0.86.
- **Downs Green** (green, #428c48): the logo's green, kept for the logo artwork and large marks. White text on it is 4.1:1, so it never carries body copy.
- **Kariba Red** (red, #d60f0f): the logo's red, used on white as the marker of place: the stage track's bar and segments, and text selection. 5.3:1 on white.
- **Lifted Red** (red-bright, #ff5a4e): the same red lifted for dark grounds: the current section's 2px underline in the header and the current-page dot in the phone menu.
- **Deep Paddock Green** (green-deep): the hover state of the primary button, and nothing else.
- **Spring Green** (green-bright): text links on charcoal and night, where Paddock Green would be too dark to read.

### Neutral
- **Paddock Night** (night): the deepest surface. It sits behind the hero film, the photo bands, the footer, the phone menu and the page's overscroll. Footage scrims are night at 0.55 to 0.92 alpha.
- **Stud Charcoal** (charcoal): the brand slate. It owns the dark reading regions (the farm facts, horses for sale and sale results) and is the browser theme colour.
- **Charcoal Ink** (ink): the same slate used as text on white, and as the hover fill of white controls.
- **Weathered Slate** (ink-soft): secondary copy on white, such as ledes, summaries, form labels and stages already passed.
- **Rail Grey** (ink-faint): the quietest text, such as service seasons, placeholders, upcoming stages and the disabled button fill.
- **Clean White** (white): the reading surface, button text on green, and all text on dark regions.
- **Hairline** (line): 1px row dividers and the stage-track rail on white.
- **Fog** (fog): secondary text on dark regions and over footage.
- **Fog Hairline** (fog-line): 1px row dividers on dark regions.
- **Error Red** (error): field errors and the form's failure message only. It is not the brand red.

### Named Rules
**The Logo's Colours Rule.** Green is for acting and for the farm's own grounds; red marks "you are here". Neither tints a photograph or decorates a heading.

**The Red Is Not an Alarm Rule.** Kariba red is never used for errors, warnings or prices. Field errors use Error Red (#b3261e), which is a different colour, and figures stay ink or white.

**The Full-Colour Logo Rule.** The logo appears in its white variant over footage and dark grounds (the header), and in full colour on white (the footer). It is never recoloured to anything else.

**The No Cream Rule.** Reading regions are pure white (#ffffff). The page has no cream, warm off-white or paper tint anywhere.

## Typography

**Display Font:** Gilda Display (with Georgia, serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif)

**Under trial (6 Dec 2026):** the user asked to try other pairs. In development (or with `NEXT_PUBLIC_FONT_TRIAL=1`) a small panel switches between Gilda Display + Hanken Grotesk, Cormorant Garamond + Manrope, Bodoni Moda + Instrument Sans, Libre Caslon Display + Libre Franklin, and Newsreader + Geist. Once one is chosen, update this section and remove the others (`src/app/fonts.ts`, the `[data-fonts]` rules, the panel).

**Character:** Gilda Display is a high-contrast, quiet serif. It is set large at its only weight (400) with slightly tight tracking, and it carries headings, row titles, facts, prices and the stage names. Hanken Grotesk is a clean grotesk for reading and for the small, tracked uppercase that names things.

### Hierarchy
- **Display** (400, clamp 2.75 to 6rem, 1.02): the hero line only, balanced and capped at about 16ch.
- **Headline** (400, clamp 2.25 to 4.25rem, 1.06): section headings, always on the left of a spread or above its lede.
- **Figure** (400, clamp 3 to 6rem, 1, tabular lining numerals): the lead sale price, the one number set at display scale.
- **Title** (400, clamp 1.625 to 2.25rem, 1.12): row titles for services, horses and results, and the form's thank-you line.
- **Fact** (Gilda 400, 1.25 to 1.5rem): values in fact lists and prices at the end of rows.
- **Lede** (Hanken 400, clamp 1.125 to 1.3125rem, 1.6, max 58ch): the paragraph that follows a heading.
- **Body** (Hanken 400, 1.0625rem, 1.65, about 52ch in rows): summaries and descriptions.
- **Label** (Hanken 600, 0.75rem, 0.14em, uppercase): nav, fact keys, dates, seasons, photo captions and form field labels.
- **Button** (Hanken 600, 0.8125rem, 0.12em, uppercase): buttons and text links.

### Named Rules
**The Labels Name Things Rule.** Tracked uppercase is for nav, field labels and meta (dates, seasons, captions, fact keys). It never sits above a heading as an eyebrow or kicker. Each heading starts its own section.

**The One Weight Serif Rule.** Gilda Display is used at 400 only. It gets hierarchy from size and space, never from bold or italic.

**The Tabular Figures Rule.** Prices, dates and counts use tabular lining numerals, so the columns of figures line up row to row.

## Layout

The page sits in a centred wrap of up to 90rem with a fluid gutter (`spacing.gutter`). Sections are separated by fluid vertical padding (`spacing.section`).

- **Full-bleed bands.** The hero film fills 100svh. Photo bands run edge to edge at 78svh (minimum 30rem) on phones. On wide screens they take the photograph's own aspect or up to 86vh. Each band shows its portrait crop below 48rem and its wide crop above. Captions sit bottom-left as labels over a night gradient.
- **Prospectus spreads.** From 64rem, a section heading takes the left column (1fr) and its record takes the right (2fr, or 1.35fr to 1fr for the farm facts), with a 4 to 6rem gap. Below 64rem the two stack.
- **Rows, not cards.** Lists are stacks of rows divided by 1px hairlines, with a rule above every row and one under the last. Rows are padded at `spacing.row`, rising to `spacing.row-lg` from 48rem. Inside a row the title sits left and its detail sits right, or a price sits at the end on the baseline.
- **Fact lists.** These are definition lists with an 8rem key column (label) and a Gilda value.
- **Split enquiry.** From 64rem the enquiry section is a half-and-half split. The garden photograph pins full height (sticky) on the left and the form sits on white on the right, capped at 38rem. On phones the photograph sits above the form at 70svh.
- **Breakpoints.** The layout uses the stock steps of 40, 48, 64 and 80rem. The hero film switches to its 9:16 cut when the viewport is narrower than 4:5.

## Elevation & Depth

The system is flat. Depth comes from footage and from alternating night, charcoal and white regions, not from shadows. Legibility over footage comes from night-tinted gradient scrims: the hero has a bottom scrim at 0.92 to 0 alpha by 62% and a top scrim at 0.55 to 0 alpha by 22% for the header. Photo bands have a bottom scrim at 0.7 to 0 alpha by 38%.

### Shadow Vocabulary
- **Field focus ring** (`box-shadow: 0 0 0 1px` green-ink): thickens a focused field's border to 2px. It is a ring, not a lift.
- **Overlay drop** (`box-shadow: 0 24px 40px -12px rgb(0 0 0 / 0.5)`): only on the phone menu panel, which drops over the page from the header.

### Named Rules
**The Flat Page Rule.** No card, row, button or photograph casts a shadow. The only drop shadow belongs to a panel that overlays page content.

## Shapes

Every edge is square (0 radius): buttons, fields, the hero enquiry starter, photographs and the stage bar. The one exception is the film's pause control, a 44px circle with a half-white 1px border. Its round form marks it as a player control, separate from the page's actions. Borders are 1px throughout. Photographs fill their frames with `object-fit: cover` and have no border, mat or rounded corner.

## Components

### Buttons
Square, uppercase and tracked, at a confident 3.25rem tall.
- **Shape:** square (0), 1px border, minimum height 3.25rem, horizontal padding 1.6rem. A trailing 18 × 10 line arrow sits 0.75rem from the text.
- **Primary (green):** a Paddock Green fill with white text. It is used for Continue in the hero starter and for Send enquiry.
- **Hover / Focus:** the fill deepens to Deep Paddock Green over 300ms ease-out-expo, and the arrow slides 4px right over 400ms. Focus shows a 2px Paddock Green outline at a 3px offset (white on dark regions).
- **Disabled / Pending:** the fill turns Rail Grey, the label reads "Sending…" and the arrow is removed.
- **White (on Paddock):** a white fill with Paddock Green text; on hover the fill drops to white at 0.86. It is the one button of a next-step strip.
- **Ghost (on dark):** transparent, with a white 1px border at 0.6 alpha and white text. On hover it fills white with charcoal ink text. It is used for the header's Enquire and the phone Menu.

### Text Links
- **Style:** the button typography with no underline and a trailing arrow. Paddock Green on white; Spring Green on dark.
- **Hover:** the arrow slides 4px right. When the link sits in a hovered service row, its arrow slides too.
- **Plain links** (footer): inherit their colour and underline at 1px with a 0.28em offset. Faded underlines go solid on hover.

### Inputs / Fields
- **Style:** a white field with a 1px border in charcoal at 0.28 alpha, square corners, 3.25rem tall and padded 0.8rem by 1rem, with inherited body type. Selects use a drawn chevron. Textareas start at 8.5rem.
- **Hover:** the border darkens to charcoal at 0.5 alpha.
- **Focus:** the border turns Paddock Green and gains a 1px Paddock Green ring.
- **Error:** the border turns Error Red, with a 0.875rem Error Red message underneath.
- **Labels:** sit above each field in the label style, in Weathered Slate. An "(optional)" hint is set in sentence case at normal tracking.

### Hero Enquiry Starter
A select set into the footage: "Enquire about [service]", followed by a green Continue button.
- **Style:** a 1px white border at 0.55 alpha around a night tint at 0.38 alpha, up to 36rem wide. The "Enquire about" label is in Fog. The chosen value is set in Gilda Display at 1.25rem in white, with a white chevron.
- **Behaviour:** Continue scrolls to the enquiry form with the type already chosen and focuses the name field. The same prefill runs from every service row's Enquire link.

### Navigation
- **Header:** transparent and laid over every page's photograph (or the Charcoal band on Privacy). It holds the white logo (3 to 3.75rem tall) on the left and, from 1280px, the six section links (About, The farm, Services, For sale, Results, News) in the label style at 0.85 opacity, which goes to full opacity and underlines on hover. The current section keeps a 2px Lifted Red underline and carries `aria-current`. A ghost Enquire button, linking to Contact, ends the row.
- **Phone and tablet (below 1280px):** a ghost Menu/Close toggle opens a Night panel under the header. It lists Home, the six sections and Contact in Gilda Display at 1.625rem in fog-hairline rows; the current one is white with a small Lifted Red dot, the rest are Fog. It closes when a link is chosen.
- **Current section:** each page passes its section to the header, so the menu never reads the URL (that keeps dynamic pages prerenderable).
- **Footer:** White with a hairline above, the full-colour logo, Paddock Green column labels (Find us, The farm, Services listing all seven), and a hairline rule above the copyright and the Privacy link.

### Inner Pages
- **Page hero:** the home film's language. A full-bleed farm still (portrait cut below 4:5, one download via `<picture>`) at `max(34rem, min(88svh, 62rem))`, the same shade, settle-in, rise and recede. When the still has a loop, the loop fades in over it (see Page Films). The title is `h-hero`, bottom-left, with a Fog lede and at most one action. No label or breadcrumb above the title.
- **Plain hero:** Charcoal band, same title and lede, for pages with no photograph (Privacy, a News Post without a main photo).
- **Every page gets its own footage,** chosen for what the page is about: a mare and her newborn for Foaling, young horses galloping for Weaning, a yearling led past the stables for Yearling Prep, fog at sunrise for The farm. Horses lead wherever the page is about horses. Alt text describes only what is visible.
- **Record rows:** facts sit in a `dl` of hairline rows, label left and Gilda value right; on service and horse pages the column is sticky at 18vh beside the text.
- **Closings:** a page that offers something ends with the Enquiry section (photograph held beside the form, type prefilled where the page knows it). Other pages end with a Paddock next-step strip: one heading, one sentence, one white button with green text.
- **Service pages** walk the life: a Charcoal band links to the service before and after this one.
- **Empty states** say plainly what isn't there yet and offer the next useful action (an enquiry, or this month on the farm). They never invent content.

### Stage Track (signature)
Services run as one life, in order: Foal, Yearling, Racehorse, Broodmare, Any stage.
- **Wide screens:** a sticky column (top 18vh) beside the service rows. Stage names are set in Gilda Display at 1.5 to 2.25rem. The current stage is in Charcoal Ink, passed stages in Weathered Slate and stages still to come in Rail Grey. A 1px Hairline rail runs down the left, and a 3px Kariba Red bar fills from the top to the bottom of the current stage. The colour change takes 500ms and the bar's growth takes 700ms, both ease-out-expo.
- **Phones:** a sticky white strip at the top of the viewport. It is a five-segment bar of 3px segments with a 4px gap: segments up to the current stage fill Kariba Red, and the rest are Hairline. The current stage's name sits to the right in a label.
- **Reading line:** the current stage belongs to the last service row whose top has passed 45% of the viewport height.

### Hero Film
- A muted, looping 21-second reel at full bleed, cut from the farm's films. It opens on horses in motion: young horses galloping, a newborn foal, mares and foals under the gums, mares in late light, mares at sunset, fog at sunrise, then dissolves back to the galloping horses. The wide cut plays on wide screens and a 9:16 cut plays on viewports narrower than 4:5. A poster still sits underneath it. Under reduced motion or save-data, only the still shows.
- **Pause control:** a 44px circle with a 1px white border at 0.5 alpha. It sits bottom-right on wide screens and top-right below the header on phones. On hover it fills white with ink.

### Page Films
- **Source:** short loops (4 to 8 seconds) cut from the farm's own films on its previous website, with the Noorilim name, logo, freeze brand, entrance sign and the former staff interviews left out. Each loop's end dissolves into its start over 0.7s, so it never jumps.
- **Files:** `film-{name}-1080.mp4` (wide screens) and `film-{name}-720.mp4` (screens up to 56rem), with the first frame as the still and a 608 × 1080 portrait cut. `focus` keeps the subject in frame when the frame is narrower than the film.
- **Loading:** the hero's loop starts at once; a band's loop loads only when it comes within a quarter screen and pauses when it leaves. Under reduced motion or save-data only the still shows. The loop fades in over its still over 700ms.
- **Control:** every loop has the same 44px pause control (bottom-right of a band, as in the hero). A paused loop stays paused when scrolled back to.
- **Where:** page heroes and full-bleed bands. A still inside a list (the services still) never loops.

### Motion
One easing, ease-out-expo (`cubic-bezier(0.16, 1, 0.3, 1)`). It is scroll-linked wherever it follows the reader, and nothing loops except the films.
- **Arrival:** the film settles from 1.08 scale to 1 over 2600ms. The headline, lede and starter rise 28px out of a 6px blur over 1100ms, staggered at 0, 160 and 300ms.
- **Hero recede:** as the hero scrolls out, the film clips in to an inset frame (9% top, 5% sides) and dims to 0.55 brightness. The copy lifts 8vh and fades over the first 55% of the exit.
- **Opening frames:** photo bands and the services still open from an inset clip (7% by 6%) to the full frame as they arrive. The animation runs from the moment they enter until they cover 45% of the viewport.
- **Gating:** all keyframe and scroll-linked motion runs only under `prefers-reduced-motion: no-preference`, and scroll-linked effects also require support for `animation-timeline`. Under reduced motion, prefilled jumps to the form scroll instantly.

## Do's and Don'ts

### Do:
- **Do** let drone film and photographs run full bleed or full column, cropped with `object-fit: cover` and given a dedicated portrait crop for phones.
- **Do** alternate footage, charcoal or night regions, and white reading regions, so each reads as its own region.
- **Do** keep Paddock Green (#2f6b35) as the action colour and the farm's section ground, Kariba Red (#d60f0f) as the "you are here" marker, and switch to Spring Green (#8fd095) for links on charcoal and night.
- **Do** set headings large in Gilda Display 400, with the heading left and the record right from 64rem.
- **Do** divide lists with 1px hairlines (14% charcoal on white, 18% white on dark) and keep rows unboxed.
- **Do** use ease-out-expo for every transition, and gate all transform, clip and scroll-linked motion behind `prefers-reduced-motion: no-preference`.
- **Do** set prices and dates in tabular lining numerals.

### Don't:
- **Don't** use cream, warm off-white or paper tints. Reading regions are #ffffff.
- **Don't** use Kariba red for errors, warnings, prices or decoration. It marks place only.
- **Don't** wrap content in cards, rounded boxes or shadowed panels. Rows and hairlines do that work.
- **Don't** place a tracked uppercase label above a heading as an eyebrow or kicker.
- **Don't** show photographs as small framed or boxed pictures, or put borders or rounded corners on them.
- **Don't** use bold or italic Gilda, or a second display face, script or handwriting face.
- **Don't** round corners on buttons, fields or frames. The circle belongs to the film control alone.
- **Don't** add looping or ambient animation besides the films, and never loop without a pause control.
