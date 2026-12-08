import type {Metadata} from 'next'
import {Arrow} from '@/components/enquiry-line'
import {EnquirySection} from '@/components/enquiry-section'
import {PageHero} from '@/components/page-hero'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {FARM, STILLS} from '@/content/farm'
import {getFarmDetails} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Enquire about foaling, weaning, yearling prep, pre-training, spelling, broodmare care, agistment or a horse for sale at Kariba Downs, Arcadia, Northern Victoria.',
}

const MAP = 'https://www.google.com/maps/search/?api=1&query=145+Carters+Road%2C+Arcadia+VIC+3631'
const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`

export default async function ContactPage() {
  const farm = await getFarmDetails()

  return (
    <>
      <SiteHeader current="/contact" />
      <main>
        <PageHero still={STILLS.stablesFront} title="Talk to us about your horses" lede="Send an enquiry and we’ll call you back. Whatever stage your horse is at, it starts with a conversation.">
          {farm.phone ? (
            <a href={tel(farm.phone)} className="btn btn-green num">
              Call {farm.phone}
            </a>
          ) : (
            <a href="#enquire" className="btn btn-green">
              Send an enquiry
              <Arrow />
            </a>
          )}
        </PageHero>

        <section aria-labelledby="find-title" className="on-dark section bg-charcoal">
          <div className="wrap grid gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-x-24">
            <h2 id="find-title" className="h-section">Find us</h2>
            <dl className="rows">
              <div className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-x-4 py-5">
                <dt className="label soft">Where</dt>
                <dd>
                  <p className="font-display text-[1.375rem] leading-snug whitespace-pre-line">{farm.address}</p>
                  <p className="soft mt-1">On the {FARM.river}</p>
                  <a href={MAP} rel="noopener" className="text-link mt-4">
                    Open in Google Maps
                    <Arrow />
                  </a>
                </dd>
              </div>
              {farm.phone ? (
                <div className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-x-4 py-5">
                  <dt className="label soft">Phone</dt>
                  <dd><a href={tel(farm.phone)} className="num font-display text-[1.375rem] no-underline hover:underline">{farm.phone}</a></dd>
                </div>
              ) : null}
              {farm.email ? (
                <div className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-x-4 py-5">
                  <dt className="label soft">Email</dt>
                  <dd><a href={`mailto:${farm.email}`} className="font-display text-[1.375rem] break-words no-underline hover:underline">{farm.email}</a></dd>
                </div>
              ) : null}
            </dl>
          </div>
        </section>

        <EnquirySection title="Send an enquiry" still={STILLS.blossom} />
      </main>
      <SiteFooter />
    </>
  )
}
