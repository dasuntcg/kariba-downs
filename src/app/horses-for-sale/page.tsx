import type {Metadata} from 'next'
import {EnquirySection} from '@/components/enquiry-section'
import {HorseList} from '@/components/horse-list'
import {PageHero} from '@/components/page-hero'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {STILLS} from '@/content/farm'
import {getHorsesForSale} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Horses for sale',
  description: 'Thoroughbreds for sale from Kariba Downs, Northern Victoria. Price on application unless shown.',
}

export default async function HorsesForSalePage() {
  const horses = await getHorsesForSale()

  return (
    <>
      <SiteHeader current="/horses-for-sale" />
      <main>
        <PageHero
          still={STILLS.foalDusk}
          title="Horses for sale"
          lede="Horses the farm is selling, for itself or on behalf of their owners. Listed as they become available; price on application unless shown."
        />

        <section aria-labelledby="list-title" className="section bg-white">
          <div className="wrap grid gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16">
            <div>
              <h2 id="list-title" className="h-section">Available now</h2>
              <p className="soft mt-6 max-w-[34ch]">
                {horses.length
                  ? `${horses.length} ${horses.length === 1 ? 'horse' : 'horses'} listed.`
                  : 'Tell us what you’re looking for, and we’ll let you know when something suitable comes up.'}
              </p>
            </div>
            <div className="min-w-0">
              <HorseList horses={horses} />
            </div>
          </div>
        </section>

        <EnquirySection
          type="horse-for-sale"
          title="Ask about a horse"
          lede="Tell us which horse, or what you’re looking for, and we’ll call you back."
          still={STILLS.loneGums}
        />
      </main>
      <SiteFooter />
    </>
  )
}
