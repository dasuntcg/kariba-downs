import type {Metadata} from 'next'
import {Band} from '@/components/band'
import {Arrow} from '@/components/enquiry-line'
import {NextStep} from '@/components/next-step'
import {FilmFrame} from '@/components/film'
import {PageHero} from '@/components/page-hero'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {FARM, SEASON, STILLS} from '@/content/farm'
import {getFarmMonth} from '@/lib/season'

const acres = FARM.acres.toLocaleString('en-AU')
const studs = `${FARM.neighbourStuds.slice(0, -1).join(', ')} and ${FARM.neighbourStuds.at(-1)}`

export const metadata: Metadata = {
  title: 'The farm',
  description: `${acres} irrigable acres at Arcadia, Northern Victoria, with ${FARM.river} frontage, two barns, a foaling unit and a high-care mare and foal barn, within an hour of ${studs}.`,
}

const MAP = 'https://www.google.com/maps/search/?api=1&query=145+Carters+Road%2C+Arcadia+VIC+3631'

export default async function FarmPage() {
  const month = await getFarmMonth()

  return (
    <>
      <SiteHeader current="/the-farm" />
      <main>
        <PageHero
          still={STILLS.fog}
          title="The farm at Arcadia"
          lede={`${acres} acres on the ${FARM.river}, in ${FARM.region}. Room for every horse to grow up properly.`}
        />

        {/* ---------- where it is ---------- */}
        <section id="where" aria-labelledby="where-title" className="on-dark section bg-charcoal">
          <div className="wrap grid gap-y-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-x-24">
            <div>
              <h2 id="where-title" className="h-section max-w-[15ch]">On the river, among the studs</h2>
              <p className="lede soft mt-8">
                The farm has substantial {FARM.river} frontage at Arcadia, within an hour of most of Victoria’s major studs, including {studs}.
                We offer a walk-out service to every stallion in Victoria.
              </p>
              <a href={MAP} className="text-link mt-10" rel="noopener">
                Arcadia on the map
                <Arrow />
              </a>
            </div>
            <dl className="rows self-end">
              {[
                ['Where', FARM.address.replace('\n', ', ')],
                ['River', `${FARM.river} frontage`],
                ['Neighbours', studs],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-x-4 py-4">
                  <dt className="label soft">{k}</dt>
                  <dd className="font-display text-[1.25rem] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Band still={STILLS.riverGums} caption="River red gum country beside the paddocks" />

        {/* ---------- on the ground ---------- */}
        <section id="facilities" aria-labelledby="facilities-title" className="section bg-white">
          <div className="wrap">
            <div className="grid gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-x-16">
              <h2 id="facilities-title" className="h-section max-w-[14ch]">What’s on the ground</h2>
              <p className="lede soft">
                Everything a horse needs from the night it is foaled, on the one property. Away from busy roads, it is a peaceful life for horses
                and people alike.
              </p>
            </div>
            <dl className="rows mt-16 lg:mt-24">
              {[
                ['Land', `${acres} acres of sand-based loam, and the whole property can be irrigated.`],
                ['Pasture', 'Natural grasses and improved fodder, managed as naturally as possible, with rotational grazing and cropping to replenish the soil.'],
                ['Hay', 'We grow much of our own, both cereal hay and lucerne.'],
                ['Barns', 'Two working barns with horse walkers, so drafts can be kept apart when preparing yearlings.'],
                ['Foaling unit', 'An extensive foaling unit with cameras and floodlights, beside the manager’s residence.'],
                ['Mare and foal barn', 'A separate high-care barn for mares and foals.'],
                ['Crushes', 'Mare and foal crushes in three places around the property.'],
                ['Paddocks', 'Well fenced, with a horse-rail top rail on every paddock.'],
                ['Feed', 'Several hay and feed sheds.'],
                ['Also farmed', 'Cattle, run alongside the horses.'],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-y-2 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-x-16 md:py-10">
                  <dt className="h-row">{k}</dt>
                  <dd className="soft max-w-[52ch] text-[1.125rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- two views of the place ---------- */}
        <section aria-label="Around the farm" className="bg-white pb-[var(--section-y)]">
          <div className="wrap grid gap-[var(--gutter)] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <figure>
              <div className="open-frame relative h-[70svh] min-h-[26rem] bg-night md:h-[min(80vh,46rem)]">
                <FilmFrame still={STILLS.stablesFilm} />
              </div>
              <figcaption className="label soft mt-4">The stable block and walking track</figcaption>
            </figure>
            <figure className="md:mt-[18vh]">
              <div className="open-frame relative h-[70svh] min-h-[26rem] bg-night md:h-[min(62vh,36rem)]">
                <FilmFrame still={STILLS.cattle} />
              </div>
              <figcaption className="label soft mt-4">Cattle, run alongside the horses</figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- this month ---------- */}
        <section aria-labelledby="month-title" className="on-dark section bg-night">
          <div className="wrap grid gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-x-24">
            <h2 id="month-title" className="h-section">{month.name} on the farm</h2>
            <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.375rem)] leading-snug text-fog">{SEASON[month.month]}</p>
          </div>
        </section>

        <NextStep title="Every stage of a horse’s life, here" href="/services" action="See the services">
          Foaling, weaning, yearling prep, pre-training, spelling, broodmare care and agistment.
        </NextStep>
      </main>
      <SiteFooter />
    </>
  )
}
