import type {Metadata} from 'next'
import {Band} from '@/components/band'
import {NextStep} from '@/components/next-step'
import {PageHero} from '@/components/page-hero'
import {SaleResults} from '@/components/sale-results'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {FARM, STILLS} from '@/content/farm'
import {getSaleResults} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Results',
  description: `Sale results from Kariba Downs, including those sold as ${FARM.formerly}.`,
}

export default async function ResultsPage() {
  const sales = await getSaleResults()

  return (
    <>
      <SiteHeader current="/results" />
      <main>
        <PageHero
          still={STILLS.maresFoals}
          title="Results"
          lede={`Horses sold from the farm, newest first. Earlier results were achieved under the farm’s former name, ${FARM.formerly}.`}
        />

        <section id="sales" aria-labelledby="sales-title" className="on-dark section bg-charcoal">
          <div className="wrap grid gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16">
            <h2 id="sales-title" className="h-section">Sale results</h2>
            <div className="min-w-0">
              <SaleResults rows={sales} />
            </div>
          </div>
        </section>

        <Band still={STILLS.avenueGums} caption="Out along the avenue" />

        <NextStep title="Looking for a horse?" href="/horses-for-sale" action="Horses for sale">
          See what the farm has listed now, or tell us what you’re after.
        </NextStep>
      </main>
      <SiteFooter />
    </>
  )
}
