import type {Metadata} from 'next'
import {EnquirySection} from '@/components/enquiry-section'
import {PageHero} from '@/components/page-hero'
import {ServicesLife} from '@/components/services-life'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {STILLS} from '@/content/farm'
import {getServices} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Foaling, weaning, yearling prep, pre-training, spelling, broodmare care and agistment, on one farm in Northern Victoria. Every service is quoted per horse.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <SiteHeader current="/services" />
      <main>
        <PageHero
          still={STILLS.maresFoals}
          title="From foaling to first start, and back again"
          lede="Seven services, in the order a horse meets them. Each is quoted per horse, so every one ends in a conversation, not a price list."
        />

        <section id="life" aria-labelledby="life-title" className="section bg-white">
          <div className="wrap">
            <div className="grid gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-x-16">
              <h2 id="life-title" className="h-section max-w-[14ch]">A horse’s whole life, on one farm</h2>
              <p className="lede soft">
                A horse can be foaled here, weaned, prepared for the sales and pre-trained, come home to spell between preparations, and return
                one day as a broodmare.
              </p>
            </div>
            <div className="mt-16 lg:mt-24">
              <ServicesLife services={services} scope="life" />
            </div>
          </div>
        </section>

        <section aria-labelledby="quote-title" className="on-dark on-paddock section">
          <div className="wrap grid gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-x-24">
            <h2 id="quote-title" className="h-section max-w-[12ch]">How a quote works</h2>
            <ol className="rows">
              {[
                ['Tell us about the horse', 'Its stage of life, how many horses, and when they would come to the farm.'],
                ['We call you back', 'We ask for a phone number on every enquiry, because the details are easier to sort out in a conversation.'],
                ['A price for your horse', 'Every service is quoted per horse, so you hear a figure for your horse, not a rate card.'],
              ].map(([t, d]) => (
                <li key={t} className="grid gap-y-2 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-x-12">
                  <h3 className="h-row">{t}</h3>
                  <p className="soft">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <EnquirySection still={STILLS.paddocks} />
      </main>
      <SiteFooter />
    </>
  )
}
