import Link from 'next/link'
import type {CSSProperties, ReactNode} from 'react'
import {Band} from '@/components/band'
import {Arrow} from '@/components/enquiry-line'
import {PrefillButton} from '@/components/prefill-button'
import {EnquirySection} from '@/components/enquiry-section'
import {HeroFilm} from '@/components/hero-film'
import {HorseList} from '@/components/horse-list'
import {SaleResults} from '@/components/sale-results'
import {ServicesLife} from '@/components/services-life'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {FARM, SEASON, STILLS} from '@/content/farm'
import {getHorsesForSale, getSaleResults, getServices} from '@/lib/content'
import {getFarmMonth} from '@/lib/season'

const delay = (ms: number) => ({'--d': `${ms}ms`}) as CSSProperties

/** Heading on the left, its record on the right: the prospectus spread. */
function Spread({id, title, children}: {id: string; title: ReactNode; children: ReactNode}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16">
      <h2 id={`${id}-title`} className="h-section">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export default async function Home() {
  const [services, forSale, sales, month] = await Promise.all([getServices(), getHorsesForSale(), getSaleResults(), getFarmMonth()])
  const acres = FARM.acres.toLocaleString('en-AU')

  return (
    <>
      <SiteHeader current="/" />
      <main>
        {/* ---------- the film ---------- */}
        <section aria-labelledby="hero-title" className="hero on-dark">
          <HeroFilm />
          <div className="lift relative z-10 flex min-h-svh flex-col justify-end">
            <div className="wrap pt-36 pb-[clamp(2.5rem,8vh,5.5rem)]">
              <h1 id="hero-title" className="h-hero rise max-w-[16ch]">Every horse here is known by name.</h1>
              <p className="lede rise mt-6 text-fog" style={delay(160)}>
                A {acres}-acre thoroughbred farm on the {FARM.river} at Arcadia, in {FARM.region}. Foaled, raised, prepared and rested,
                on the one farm.
              </p>
              <div className="rise mt-8" style={delay(300)}>
                <PrefillButton type="" className="btn btn-green">
                  Make an enquiry
                  <Arrow />
                </PrefillButton>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- the farm ---------- */}
        <section id="farm" aria-labelledby="farm-title" className="on-dark on-paddock section">
          <div className="wrap grid gap-y-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-x-24">
            <div>
              <h2 id="farm-title" className="h-section max-w-[16ch]">{acres} acres of Goulburn River country</h2>
              <p className="lede soft mt-8">
                Substantial {FARM.river} frontage, sand-based loam soils and irrigation across the whole property, away from busy roads.
                Room for every horse to grow up properly. Formerly {FARM.formerly}: a new name on the same land.
              </p>
              <div className="mt-12 max-w-[52ch] border-t border-fog-line pt-6">
                <p className="label">{month.name} on the farm</p>
                <p className="soft mt-2">{SEASON[month.month]}</p>
              </div>
              <Link href="/the-farm" className="text-link mt-10">
                More about the farm
                <Arrow />
              </Link>
            </div>
            <dl className="rows self-end">
              {[
                ['Land', `${acres} acres, all irrigable`],
                ['River', `${FARM.river} frontage`],
                ['Neighbours', `${FARM.neighbourStuds.slice(0, -1).join(', ')} and ${FARM.neighbourStuds.at(-1)}`],
                ['Grown here', 'Our own cereal hay and lucerne'],
                ['Where', FARM.address.replace('\n', ', ')],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-x-4 py-4">
                  <dt className="label soft">{k}</dt>
                  <dd className="font-display text-[1.25rem] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Band still={STILLS.rosesStables} caption="The stables from the garden" />

        {/* ---------- a horse's whole life ---------- */}
        <section id="services" aria-labelledby="services-title" className="section bg-white">
          <div className="wrap">
            <div className="grid gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-x-16">
              <h2 id="services-title" className="h-section max-w-[14ch]">A horse’s whole life, on one farm</h2>
              <p className="lede soft">
                From the night it is foaled to its first start, and back again one day as a broodmare, a horse can spend its whole life
                here without leaving the property.
              </p>
            </div>
            <div className="mt-16 lg:mt-24">
              <ServicesLife services={services} scope="services" />
            </div>
          </div>
        </section>

        <Band still={STILLS.sunsetMares} caption="Mares at sunset" />

        {/* ---------- for sale and results ---------- */}
        <div className="on-dark section bg-charcoal">
          <div className="wrap grid gap-y-28">
            <Spread id="for-sale" title="Horses for sale">
              <HorseList horses={forSale} />
              <Link href="/horses-for-sale" className="text-link mt-8">
                All horses for sale
                <Arrow />
              </Link>
            </Spread>

            <Spread id="results" title="Sale results">
              <SaleResults rows={sales} limit={5} />
              <Link href="/results" className="text-link mt-8">
                All results
                <Arrow />
              </Link>
            </Spread>
          </div>
        </div>

        {/* ---------- enquire ---------- */}
        <EnquirySection />
      </main>
      <SiteFooter />
    </>
  )
}
