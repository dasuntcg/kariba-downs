/**
 * Placeholder content used until Sanity is connected (and as defaults after).
 * Facts here are confirmed in PRODUCT.md or supplied by the partners. Nothing in
 * this file is invented marketing: no testimonials, rates or awards.
 */

export const FARM = {
  name: 'Kariba Downs',
  formerly: 'Noorilim Park',
  area: 'Arcadia, Northern Victoria',
  /** Street address, one line per row (rendered with pre-line). */
  address: '145 Carters Road\nArcadia VIC 3631',
  /** Confirmed by the partners (Sean Dingwall, 7 Dec 2026). The old site's 1,700 acres and 15 km were wrong. */
  acres: 460,
  river: 'Goulburn River',
  /** Where Arcadia sits, for visitors who don't know it (Luke Trevanion, 7 Dec 2026). */
  region: 'Victoria’s prime thoroughbred breeding country',
  neighbourStuds: ['Darley', 'Swettenham', 'Yulong', 'Widden'],
  /** Supplied later by the Proprietor. The call action stays hidden until set. */
  phone: null as string | null,
  email: null as string | null,
  social: {instagram: null as string | null, facebook: null as string | null},
}

export type Stage = 'Foal' | 'Yearling' | 'Racehorse' | 'Broodmare' | 'Any stage'

/**
 * A farm photograph with its phone (portrait) cut. Alt text describes only what is visible.
 * When `film` is set, the still is the first frame of a short muted loop (`{film}-1080.mp4`,
 * `{film}-720.mp4`) that plays over it; `focus` keeps the subject in frame on narrow screens.
 */
export type Still = {src: string; portrait: string; alt: string; film?: string; focus?: string}

export type ServiceEntry = {
  key: string
  title: string
  stage: Stage
  when: string
  summary: string
  /** Questions that help staff quote: prompts for the visitor, not claims about the service. */
  ask: string[]
  still: Still
}

const still = (name: string, alt: string): Still => ({src: `/media/${name}.jpg`, portrait: `/media/${name}-portrait.jpg`, alt})

/** Loops cut from the farm's own films on its previous website. `x` is the phone crop's left edge, of 1312px of travel. */
const film = (name: string, alt: string, x = 656): Still => ({...still(`film-${name}`, alt), film: `/media/film-${name}`, focus: `${Math.round((x / 1312) * 100)}% 50%`})

/** Every still the site uses, named for what it shows. */
export const STILLS = {
  avenueGround: still('farm-avenue-ground', 'The pear avenue in blossom, seen from the drive'),
  blossom: still('farm-blossom', 'Pear trees in full spring blossom along the avenue to the stables'),
  homestead: still('farm-homestead', 'The drive curving past the pergola garden to the homestead'),
  avenueFences: still('farm-avenue-fences', 'Pear trees in blossom along the avenue, between fenced paddocks'),
  avenueGums: still('farm-avenue-gums', 'The avenue running out between wide paddocks to a line of gums'),
  loneGums: still('farm-lone-gums', 'Open paddocks dotted with lone gum trees'),
  laneway: still('farm-laneway', 'An irrigated paddock beside a fenced laneway'),
  openPaddocks: still('farm-river-flats', 'Open irrigated paddocks under a clear sky'),
  stablesAerial: still('farm-stables-aerial', 'The stable yard, walking track and pergola garden from above'),
  avenueHigh: still('farm-avenue-high', 'The avenue from above, with paddocks either side'),
  avenueSymmetry: still('farm-avenue-symmetry', 'The pear avenue from above, running straight to the tree line'),
  avenueLawn: still('farm-avenue-lawn', 'The drive curving between striped lawns and blossoming pear trees'),
  avenueCurve: still('farm-avenue-curve', 'The avenue curving through the paddocks'),
  stables: {src: '/media/farm-stables-pano.jpg', portrait: '/media/farm-stables-portrait.jpg', alt: 'The stable block behind its lawn and walking track'},
  paddocks: still('farm-paddocks', 'Open irrigated paddocks running out to a line of gum trees'),
  garden: still('farm-garden', 'The homestead’s rose garden and pergola'),
  rosesStables: still('farm-roses-stables', 'The stables seen through white roses'),

  maresFoals: film('mares-foals', 'Mares and foals grazing beneath river red gums'),
  newborn: film('newborn', 'A mare nuzzling her newborn foal in long grass', 502),
  foalDusk: film('foal-dusk', 'A foal beside its mother at dusk', 560),
  ledYearling: film('led-yearling', 'A young horse led along the walking track in front of the stables', 886),
  weanlings: film('weanlings', 'Young horses galloping across an irrigated paddock', 598),
  mareGrazing: film('mare-grazing', 'A mare grazing in a paddock fringed by gums', 560),
  goldenMares: film('golden-mares', 'Mares and a foal grazing in late afternoon light'),
  fenceWalk: film('fence-walk', 'Horses walking along a paddock fence'),
  fog: film('fog', 'Morning fog over the paddocks at sunrise, from above'),
  riverGums: film('river-gums', 'River red gum country beside the paddocks, from above'),
  stablesFilm: film('stables-aerial', 'The stable block and walking track from above'),
  cattle: film('cattle', 'Cattle moving across a paddock, from above'),
  sunsetMares: film('sunset-mares', 'Mares silhouetted against the setting sun', 752),
  handFoal: film('hand-foal', 'A foal reaching out to a hand held out to it', 1251),
  stablesFront: film('stables-front', 'The stable breezeway behind the walking track'),
  dawnFeed: film('dawn-feed', 'A figure carrying a feed bucket across the paddock at first light', 810),
} satisfies Record<string, Still>

/** The seven services, ordered as one horse's life moves through the farm. */
export const SERVICES: ServiceEntry[] = [
  {
    key: 'foaling',
    title: 'Foaling',
    stage: 'Foal',
    when: 'Aug – Nov',
    summary: 'Mares foal down in an extensive foaling unit, watched by cameras and lit by floodlights, and stay with their foals through the first weeks.',
    ask: ['The mare’s name, and the stallion she is in foal to', 'Her due date', 'Whether she will stay on afterwards, or walk out to be covered again'],
    still: STILLS.newborn,
  },
  {
    key: 'weaning',
    title: 'Weaning',
    stage: 'Foal',
    when: 'Feb – May',
    summary: 'Foals are weaned from their dams, then grown out on irrigated pasture or prepared for the weanling sales.',
    ask: ['How many foals, and when they were foaled', 'Where they are now', 'How long you would like them to stay'],
    still: STILLS.weanlings,
  },
  {
    key: 'yearling-prep',
    title: 'Yearling Prep',
    stage: 'Yearling',
    when: 'Nov – Apr',
    summary: 'Yearlings are grown out and prepared for the sales ring, in two barns with horse walkers that keep each draft apart.',
    ask: ['How many yearlings', 'The sale you are aiming for', 'When they can arrive'],
    still: STILLS.ledYearling,
  },
  {
    key: 'pre-training',
    title: 'Pre-training',
    stage: 'Racehorse',
    when: 'Year-round',
    summary: 'Breaking-in, then early fitness work, before a young horse goes to its trainer.',
    ask: ['The horse’s age, and what it has done so far', 'Who will train it', 'When you would like it to go to its trainer'],
    still: STILLS.fenceWalk,
  },
  {
    key: 'spelling',
    title: 'Spelling',
    stage: 'Racehorse',
    when: 'Year-round',
    summary: 'Racehorses rest and recover between preparations, in individual yards and paddocks or in larger groups in open paddocks.',
    ask: ['How many horses, and who trains them', 'When they are coming off the track', 'How long a break you have in mind'],
    still: STILLS.mareGrazing,
  },
  {
    key: 'broodmare-care',
    title: 'Broodmare Care',
    stage: 'Broodmare',
    when: 'Year-round',
    summary: 'Care and boarding for dry mares, mares in foal and mares with foals at foot, with a walk-out service to every stallion in Victoria.',
    ask: ['How many mares', 'The stallions you are considering', 'Whether any are in foal now'],
    still: STILLS.goldenMares,
  },
  {
    key: 'agistment',
    title: 'Agistment',
    stage: 'Any stage',
    when: 'Year-round',
    summary: 'Grazing and daily care for horses at any stage, across 460 acres.',
    ask: ['How many horses, and at what stage of life', 'When they would arrive', 'How long they would stay'],
    still: STILLS.sunsetMares,
  },
]

export const ENQUIRY_CHOICES = [
  ...SERVICES.map((s) => ({value: s.key, label: s.title})),
  {value: 'horse-for-sale', label: 'a Horse for Sale'},
  {value: 'general', label: 'something else'},
]

/**
 * The thoroughbred year in the Southern Hemisphere, month by month.
 * General rhythm of the season, phrased as such, not a report of this year's events.
 */
export const SEASON: Record<number, string> = {
  0: 'Yearlings are in their final sales preparation, and this season’s foals are growing on beside their mothers.',
  1: 'Yearlings head to the summer sales, and the first foals of the season are nearly ready to wean.',
  2: 'Weaning begins, and the autumn yearlings are in their last weeks of preparation.',
  3: 'Weaning carries on as the autumn sales wind up.',
  4: 'Weanlings settle into their own paddocks, and racehorses come in for a winter spell.',
  5: 'Winter on the river paddocks: weanlings growing, mares heavy in foal.',
  6: 'The last weeks before 1 August, when the foaling unit is readied for the new season.',
  7: 'The new season starts on 1 August. Every horse turns a year older, and foaling begins.',
  8: 'Foaling is in full swing, and mares walk out to the studs nearby to be covered.',
  9: 'The busiest weeks of foaling and covering, with foals at foot in the paddocks.',
  10: 'The last foals of the season arrive, and yearling preparation starts.',
  11: 'Foals at foot with their dams, mares in foal again, and yearlings well into their sales preparation.',
}

export type SaleResultRow = {date: string; horse: string; slug?: string; result: string; price: number | null; note?: string}

export const SALE_RESULTS_FALLBACK: SaleResultRow[] = [
  {date: '2023-07', horse: 'Miss Roseiano', result: 'Sold to Coolmore', price: 1275000, note: 'as Noorilim Park'},
]

export type HorseForSaleRow = {slug: string; name: string; description: string; price: number | null}

/* ---------- About copy, supplied by Sean Dingwall (26 Nov 2026), lightly edited ---------- */

export const PARTNERS = ['Chris', 'Lynn', 'Luke', 'Kerry']

export const VISION =
  'Kariba Downs is a boutique horse farm offering the highest quality of care to our clients and their valuable bloodstock, providing the best possible platform for young athletes to launch their careers.'

export const STORY = [
  'Kariba Downs was born out of the partners’ shared love of racing and breeding, and their wish to create the perfect environment for horses to live, grow, rest and recuperate. The friendship and love of the horse shared by Chris, Lynn, Luke and Kerry is the fabric from which the farm has been crafted.',
  'They started Kariba Downs not only to give their own horses the best care and support, but to give current and new clients the same high level of care. We enjoy our horses, and we hope the farm lets others enjoy theirs to the utmost.',
  'Kariba Downs is just beginning its journey, but the foundations have been set deep to make sure that vision is met.',
]

export type StaffEntry = {name: string; role?: string; bio?: string}

/** Our People until staff are added in Sanity. Names, roles and bios as the partners supplied them. */
export const STAFF_FALLBACK: StaffEntry[] = [
  {name: 'Lynn Cole', role: 'Farm Director'},
  {name: 'Luke Trevanion', role: 'Farm Director'},
  {
    name: 'Cathy Dingwall',
    role: 'Farm Manager',
    bio: 'Cathy has more than 25 years’ experience in large farm management, most recently three and a half years as farm manager at Blue Gum Farm. A dedicated professional, she is excited to create an exceptional experience for owners and their horses.',
  },
  {
    name: 'Gabby Dingwall',
    role: 'Yearling Manager',
    bio: 'Gabby has recently returned from working in Europe to take on the role of yearling manager. She has been around horses, thoroughbreds and breeding farms her whole life, and with her tertiary studies complete, she is well placed to help build the farm’s vision.',
  },
  {name: 'Ty Siermans', role: 'Maintenance'},
]

/** The vets the farm works with. */
export const VETS: {name: string; role: string}[] = [
  {name: 'Claire Brown', role: 'Reproduction veterinarian'},
  {name: 'Tom Russell', role: 'Specialist surgeon'},
  {name: 'Racetrack Practice', role: 'General veterinary care'},
]
