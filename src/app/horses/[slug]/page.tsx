import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {Arrow} from '@/components/enquiry-line'
import {EnquirySection} from '@/components/enquiry-section'
import {PageHero} from '@/components/page-hero'
import {PortableBody} from '@/components/portable-body'
import {PrefillButton} from '@/components/prefill-button'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {STILLS, type Still} from '@/content/farm'
import {getHorse, getHorseSlugs, type HorsePage} from '@/lib/content'
import {aud, monthYear} from '@/lib/format'
import {photoPosition, photoUrl} from '@/lib/image'

/** Stands in when no Horse is public yet, so the build can validate the route. */
const NONE = '__none__'

/** The whole page (photograph, title, record) belongs to one URL, so there is no shared shell to show first. */
export const instant = false

export async function generateStaticParams() {
  const slugs = await getHorseSlugs()
  return (slugs.length ? slugs : [NONE]).map((slug) => ({slug}))
}

export async function generateMetadata({params}: PageProps<'/horses/[slug]'>): Promise<Metadata> {
  const h = await getHorse((await params).slug)
  return h ? {title: h.name, description: h.summary ?? `${h.name}, at Kariba Downs.`} : {}
}

/** "2024 bay colt by Sire out of Dam" */
function line(h: HorsePage) {
  const year = h.foalingDate?.slice(0, 4)
  const what = [year, h.colour?.toLowerCase(), h.sex].filter(Boolean).join(' ')
  const by = [h.sire && `by ${h.sire}`, h.dam && `out of ${h.dam}`].filter(Boolean).join(' ')
  return [what, by].filter(Boolean).join(' ')
}

export default async function HorsePageView({params}: PageProps<'/horses/[slug]'>) {
  const {slug} = await params
  const h = slug === NONE ? null : await getHorse(slug)
  if (!h) notFound()

  const [first, ...more] = h.photos ?? []
  const lead = photoUrl(first, 2400, 1350)
  const still: Still = lead ? {src: lead, portrait: photoUrl(first, 1080, 1922) ?? lead, alt: first?.alt ?? h.name} : STILLS.loneGums
  const forSale = h.forSale?.isForSale
  const pedigree = line(h)

  return (
    <>
      <SiteHeader current="/horses-for-sale" />
      <main>
        <PageHero still={still} title={h.name} lede={pedigree || h.summary}>
          {forSale ? (
            <PrefillButton type="horse-for-sale" className="btn btn-green">
              Ask about {h.name}
              <Arrow />
            </PrefillButton>
          ) : null}
        </PageHero>

        <section aria-labelledby="horse-title" className="section bg-white">
          <div className="wrap grid gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-x-24">
            <div>
              <h2 id="horse-title" className="sr-only">About {h.name}</h2>
              <dl className="rows lg:sticky lg:top-[18vh]">
                {(
                  [
                    ['Sire', h.sire],
                    ['Dam', h.dam],
                    ['Foaled', h.foalingDate ? monthYear(h.foalingDate) : undefined],
                    ['Colour', h.colour],
                    ['Sex', h.sex && h.sex[0].toUpperCase() + h.sex.slice(1)],
                    ['Price', forSale ? (h.forSale?.price ? aud(h.forSale.price) : 'On application') : undefined],
                  ] as const
                )
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[7rem_minmax(0,1fr)] items-baseline gap-x-4 py-4">
                      <dt className="label text-ink-soft">{k}</dt>
                      <dd className="num font-display text-[1.25rem] leading-snug">{v}</dd>
                    </div>
                  ))}
              </dl>
            </div>
            <div className="min-w-0 max-w-[40rem]">
              {pedigree && h.summary ? <p className="font-display text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] leading-snug">{h.summary}</p> : null}
              {forSale && h.forSale?.details ? <p className="soft mt-8 text-[1.125rem] whitespace-pre-line">{h.forSale.details}</p> : null}
              {h.story?.length ? (
                <div className="mt-10">
                  <PortableBody value={h.story} />
                </div>
              ) : null}
              {h.results?.length ? (
                <>
                  <h3 className="h-row mt-16">Sale results</h3>
                  <ol className="rows mt-6">
                    {h.results.map((r) => (
                      <li key={`${r.date}-${r.saleName}`} className="grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-4">
                        <span className="label num text-ink-soft">{monthYear(r.date)}</span>
                        <span>{r.buyer ? `Sold to ${r.buyer}` : r.saleName}</span>
                        <span className="num font-display text-[1.25rem]">{r.price ? aud(r.price) : 'Undisclosed'}</span>
                      </li>
                    ))}
                  </ol>
                </>
              ) : null}
              <Link href={forSale ? '/horses-for-sale' : '/results'} className="text-link mt-12">
                {forSale ? 'All horses for sale' : 'All results'}
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {more.length ? (
          <section aria-label={`Photos of ${h.name}`} className="bg-white pb-[var(--section-y)]">
            <ul className="wrap grid gap-[var(--gutter)] sm:grid-cols-2">
              {more.map((p, n) => {
                const src = photoUrl(p, 1600, 1200)
                return src ? (
                  <li key={n} className="relative aspect-[4/3] bg-line">
                    <Image src={src} alt={p.alt ?? ''} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" style={{objectPosition: photoPosition(p)}} />
                  </li>
                ) : null
              })}
            </ul>
          </section>
        ) : null}

        {forSale ? (
          <EnquirySection type="horse-for-sale" title={`Ask about ${h.name}`} lede="Tell us a little about yourself and what you’re looking for, and we’ll call you back." />
        ) : null}
      </main>
      <SiteFooter />
    </>
  )
}
