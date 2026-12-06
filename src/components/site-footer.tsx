import Image from 'next/image'
import Link from 'next/link'
import {FARM, SERVICES} from '@/content/farm'
import {getFarmDetails} from '@/lib/content'
import {NAV} from './site-nav'

const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`

export async function SiteFooter() {
  const farm = await getFarmDetails()
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap grid gap-y-12 pt-20 pb-14 sm:grid-cols-2 md:gap-x-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Image src="/brand/kariba-downs-logo.svg" alt="Kariba Downs" width={806} height={302} unoptimized className="h-auto w-60" />
          <p className="soft mt-6 max-w-[34ch] text-[0.9375rem]">
            A thoroughbred farm on {FARM.acres.toLocaleString('en-AU')} acres of {FARM.river} country. Formerly {FARM.formerly}.
          </p>
        </div>
        <div>
          <p className="label text-green-ink">Find us</p>
          <p className="mt-3 whitespace-pre-line">{farm.address}</p>
          {farm.phone ? <a className="mt-1 block num" href={tel(farm.phone)}>{farm.phone}</a> : null}
          {farm.email ? <a className="mt-1 block break-words" href={`mailto:${farm.email}`}>{farm.email}</a> : null}
          <Link href="/contact" className="mt-5 inline-block text-green-ink underline">Make an enquiry</Link>
          {farm.instagram || farm.facebook ? (
            <p className="mt-5 flex gap-5">
              {farm.instagram ? <a href={farm.instagram} rel="noopener" className="no-underline hover:underline">Instagram</a> : null}
              {farm.facebook ? <a href={farm.facebook} rel="noopener" className="no-underline hover:underline">Facebook</a> : null}
            </p>
          ) : null}
        </div>
        <nav aria-label="Site">
          <p className="label text-green-ink">The farm</p>
          <ul className="mt-3 space-y-1.5">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="no-underline hover:underline">{n.href === '/horses-for-sale' ? 'Horses for sale' : n.label}</Link></li>
            ))}
            <li><Link href="/contact" className="no-underline hover:underline">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Services">
          <p className="label text-green-ink">Services</p>
          <ul className="mt-3 space-y-1.5">
            {SERVICES.map((s) => (
              <li key={s.key}><Link href={`/services/${s.key}`} className="no-underline hover:underline">{s.title}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="wrap soft flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-[0.8125rem]">
          <p>© 2026 Kariba Downs</p>
          <Link href="/privacy" className="no-underline hover:underline">Privacy</Link>
        </div>
      </div>
    </footer>
  )
}
