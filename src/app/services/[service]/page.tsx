import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {Arrow} from '@/components/enquiry-line'
import {EnquirySection} from '@/components/enquiry-section'
import {PageHero} from '@/components/page-hero'
import {PortableBody} from '@/components/portable-body'
import {PrefillButton} from '@/components/prefill-button'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {SERVICES, type Still} from '@/content/farm'
import {getService} from '@/lib/content'
import {photoUrl} from '@/lib/image'

/** The whole page (photograph, title, record) belongs to one URL, so there is no shared shell to show first. */
export const instant = false

export function generateStaticParams() {
  return SERVICES.map((s) => ({service: s.key}))
}

export async function generateMetadata({params}: PageProps<'/services/[service]'>): Promise<Metadata> {
  const s = await getService((await params).service)
  return s ? {title: s.title, description: s.summary} : {}
}

export default async function ServicePage({params}: PageProps<'/services/[service]'>) {
  const {service: key} = await params
  const s = await getService(key)
  if (!s) notFound()

  const i = SERVICES.findIndex((x) => x.key === key)
  const before = SERVICES[i - 1]
  const after = SERVICES[i + 1]

  // A photo staff chose in Sanity leads; otherwise the farm still picked for this service.
  const chosen = photoUrl(s.heroImage, 2400, 1350)
  const still: Still = chosen
    ? {src: chosen, portrait: photoUrl(s.heroImage, 1080, 1922) ?? chosen, alt: s.heroImage?.alt ?? s.still.alt}
    : s.still

  return (
    <>
      <SiteHeader current="/services" />
      <main>
        <PageHero still={still} title={s.title} lede={s.summary}>
          <PrefillButton type={s.key} className="btn btn-green">
            Enquire about {s.title}
            <Arrow />
          </PrefillButton>
        </PageHero>

        <section aria-labelledby="detail-title" className="section bg-white">
          <div className="wrap grid gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-x-24">
            <div>
              <h2 id="detail-title" className="sr-only">About {s.title}</h2>
              <dl className="rows lg:sticky lg:top-[18vh]">
                {[
                  ['Stage of life', s.stage],
                  ['Season', s.when],
                  ['Price', 'Quoted per horse'],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-baseline gap-x-4 py-4">
                    <dt className="label text-ink-soft">{k}</dt>
                    <dd className="num font-display text-[1.25rem] leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="min-w-0 max-w-[40rem]">
              {s.body?.length ? <PortableBody value={s.body} /> : null}

              <h3 className={`h-row ${s.body?.length ? 'mt-16' : ''}`}>When you enquire, it helps to tell us</h3>
              <ul className="rows mt-6">
                {s.ask.map((q) => (
                  <li key={q} className="py-4 text-[1.125rem]">{q}</li>
                ))}
              </ul>
              <p className="soft mt-6">
                Not sure yet? Tell us what you know, and we’ll work out the rest on the phone.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- where this sits in the life ---------- */}
        <nav aria-label="Other services" className="on-dark bg-charcoal">
          <div className="wrap grid sm:grid-cols-2">
            {before ? (
              <Link href={`/services/${before.key}`} className="group block border-fog-line py-12 no-underline sm:border-r sm:pr-10 md:py-16">
                <span className="label soft">Before this</span>
                <span className="h-row mt-3 block group-hover:underline">{before.title}</span>
              </Link>
            ) : (
              <Link href="/services" className="group block border-fog-line py-12 no-underline sm:border-r sm:pr-10 md:py-16">
                <span className="label soft">The whole life</span>
                <span className="h-row mt-3 block group-hover:underline">All services</span>
              </Link>
            )}
            {after ? (
              <Link href={`/services/${after.key}`} className="group block border-t border-fog-line py-12 no-underline sm:border-t-0 sm:pl-10 sm:text-right md:py-16">
                <span className="label soft">After this</span>
                <span className="h-row mt-3 block group-hover:underline">{after.title}</span>
              </Link>
            ) : (
              <Link href="/services" className="group block border-t border-fog-line py-12 no-underline sm:border-t-0 sm:pl-10 sm:text-right md:py-16">
                <span className="label soft">The whole life</span>
                <span className="h-row mt-3 block group-hover:underline">All services</span>
              </Link>
            )}
          </div>
        </nav>

        <EnquirySection type={s.key} title={`Enquire about ${s.title}`} />
      </main>
      <SiteFooter />
    </>
  )
}
