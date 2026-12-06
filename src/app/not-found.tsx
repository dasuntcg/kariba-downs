import Link from 'next/link'
import {Arrow} from '@/components/enquiry-line'
import {PageHero} from '@/components/page-hero'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {STILLS} from '@/content/farm'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero still={STILLS.loneGums} title="We can’t find that page." lede="It may have moved when the farm became Kariba Downs. These will get you back on track.">
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn btn-green">
              Home
              <Arrow />
            </Link>
            <Link href="/services" className="btn btn-ghost">Services</Link>
            <Link href="/contact" className="btn btn-ghost">Contact</Link>
          </div>
        </PageHero>
      </main>
      <SiteFooter />
    </>
  )
}
