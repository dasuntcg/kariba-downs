import Image from 'next/image'
import Link from 'next/link'
import {MobileMenu} from './mobile-menu'
import {NAV, type Section} from './site-nav'

/**
 * Sits over the photograph: white logo, quiet menu, one outlined action.
 * Each page names its own section, so the menu can mark it without reading the URL.
 */
export function SiteHeader({current = null}: {current?: Section}) {
  return (
    <header className="on-dark absolute inset-x-0 top-0 z-20">
      <div className="wrap flex h-[5.5rem] items-center justify-between gap-6 md:h-[7rem]">
        <Link href="/" className="block shrink-0" aria-label="Kariba Downs, home">
          <Image src="/brand/kariba-downs-logo-white.svg" alt="" width={806} height={302} unoptimized preload className="h-12 w-auto md:h-[3.75rem]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={current === n.href ? 'page' : undefined}
              className={`label decoration-2 underline-offset-[0.7em] no-underline transition-opacity hover:opacity-100 hover:underline ${current === n.href ? 'underline decoration-red-bright opacity-100' : 'opacity-85'}`}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/contact" aria-current={current === '/contact' ? 'page' : undefined} className="btn btn-ghost ml-2">
            Enquire
          </Link>
        </nav>

        <MobileMenu current={current} />
      </div>
    </header>
  )
}
