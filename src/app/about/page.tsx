import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {Band} from '@/components/band'
import {Arrow} from '@/components/enquiry-line'
import {NextStep} from '@/components/next-step'
import {PageHero} from '@/components/page-hero'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {FARM, PARTNERS, STILLS, STORY, VETS, VISION} from '@/content/farm'
import {getStaff} from '@/lib/content'
import {photoPosition, photoUrl} from '@/lib/image'

export const metadata: Metadata = {
  title: 'About',
  description: `Kariba Downs is the farm that was ${FARM.formerly}, now owned by four partners: ${FARM.acres.toLocaleString('en-AU')} acres on the ${FARM.river}, in ${FARM.region}.`,
}

const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`

export default async function AboutPage() {
  const staff = await getStaff()
  const acres = FARM.acres.toLocaleString('en-AU')

  return (
    <>
      <SiteHeader current="/about" />
      <main>
        <PageHero
          still={STILLS.homestead}
          title="A new name on the same land."
          lede={`Kariba Downs is the farm that was ${FARM.formerly}, now under new ownership. The paddocks, the river and the avenue are as they were. The name, and the people looking after the horses, are new.`}
        />

        {/* ---------- our story ---------- */}
        <section aria-labelledby="story-title" className="section bg-white">
          <div className="wrap grid gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-x-24">
            <h2 id="story-title" className="h-section max-w-[14ch]">Our story</h2>
            <div>
              <p className="lede">{STORY[0]}</p>
              {STORY.slice(1).map((p) => (
                <p key={p} className="soft mt-6 max-w-[60ch] text-[1.125rem]">{p}</p>
              ))}

              <figure className="mt-14 border-t border-line pt-6">
                <figcaption className="label text-green-ink">Our vision</figcaption>
                <blockquote className="mt-4 font-display text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)] leading-snug">{VISION}</blockquote>
              </figure>

              <div className="mt-14 grid gap-y-12 sm:grid-cols-2 sm:gap-x-12">
                <div className="border-t border-line pt-6">
                  <h3 className="h-row">The land</h3>
                  <p className="soft mt-4">
                    {acres} acres at Arcadia on the {FARM.river}, in {FARM.region}, within an hour of most of its major studs. Sand-based loam,
                    irrigable throughout, with substantial river frontage.
                  </p>
                </div>
                <div className="border-t border-line pt-6">
                  <h3 className="h-row">The name</h3>
                  <p className="soft mt-4">
                    For years the farm was {FARM.formerly}. Under new ownership, and a partnership of {PARTNERS.length} friends, it is Kariba
                    Downs: a new name on the same land.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- what the farm stands on ---------- */}
        <section aria-labelledby="ground-title" className="on-dark on-paddock section">
          <div className="wrap">
            <h2 id="ground-title" className="h-section max-w-[18ch]">Three things the farm is built on</h2>
            <ol className="rows mt-16">
              {[
                ['Known by name', 'An experienced, hands-on team that knows each horse individually, by name and by nature.'],
                ['Every stage, one farm', 'A horse can be foaled, weaned, prepared for the sales, spelled and pre-trained without ever leaving the property.'],
                [
                  'Close to the major studs',
                  `Within an hour of most of Victoria’s major studs, including ${FARM.neighbourStuds.slice(0, -1).join(', ')} and ${FARM.neighbourStuds.at(-1)}, with a walk-out service to every Victorian stallion.`,
                ],
              ].map(([title, text]) => (
                <li key={title} className="grid gap-y-3 py-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-x-16 md:py-12">
                  <h3 className="h-row">{title}</h3>
                  <p className="soft max-w-[52ch] text-[1.125rem]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Band still={STILLS.handFoal} caption="A foal reaching for a hand" />

        {/* ---------- our people ---------- */}
        <section id="people" aria-labelledby="people-title" className="section bg-white">
          <div className="wrap">
            <div className="grid gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-x-16">
              <h2 id="people-title" className="h-section">Our people</h2>
              <p className="lede soft">The people who will look after your horses, day to day.</p>
            </div>
            {staff.length ? (
              <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
                {staff.map((p) => {
                  const src = photoUrl(p.photo, 900, 1125)
                  return (
                    <li key={p.name} className={src ? undefined : 'border-t border-line pt-6'}>
                      {src ? (
                        <div className="relative mb-6 aspect-[4/5] bg-charcoal">
                          <Image src={src} alt={p.photo?.alt ?? p.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" style={{objectPosition: photoPosition(p.photo)}} />
                        </div>
                      ) : null}
                      <h3 className="h-row">{p.name}</h3>
                      {p.role ? <p className="label mt-2 text-ink-soft">{p.role}</p> : null}
                      {p.bio ? <p className="soft mt-4">{p.bio}</p> : null}
                      {p.phone ? <a href={tel(p.phone)} className="num mt-4 block text-green-ink">{p.phone}</a> : null}
                      {p.email ? <a href={`mailto:${p.email}`} className="mt-1 block break-words text-green-ink">{p.email}</a> : null}
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="rows mt-16 lg:mt-24">
                <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 py-8">
                  <p className="h-row max-w-[30ch]">The team under the new ownership will be introduced here soon.</p>
                  <Link href="/contact" className="text-link">
                    Talk to them now
                    <Arrow />
                  </Link>
                </div>
              </div>
            )}

            <div className="mt-24 grid gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-16">
              <h3 className="h-row">Our vets</h3>
              <dl className="rows">
                {VETS.map((v) => (
                  <div key={v.name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-baseline gap-x-6 py-4">
                    <dt className="font-display text-[1.25rem] leading-snug">{v.name}</dt>
                    <dd className="label soft">{v.role}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <NextStep title="Talk to us about your horses" href="/contact" action="Start an enquiry">
          Whatever stage your horse is at, tell us what it needs and we’ll call you back.
        </NextStep>
      </main>
      <SiteFooter />
    </>
  )
}
