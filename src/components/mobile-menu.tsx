'use client'

import Link from 'next/link'
import {useRef} from 'react'
import {NAV, type Section} from './site-nav'

const LINKS = [{href: '/', label: 'Home'}, ...NAV, {href: '/contact', label: 'Contact'}]

/** Phone and tablet menu. Closes when a link is chosen, so it never sits over the page. */
export function MobileMenu({current}: {current: Section}) {
  const ref = useRef<HTMLDetailsElement>(null)
  return (
    <details ref={ref} className="group xl:hidden">
      <summary className="btn btn-ghost list-none !min-h-11 !px-4 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>
      <nav aria-label="Main" className="absolute inset-x-0 top-full max-h-[calc(100svh-5.5rem)] overflow-y-auto bg-night shadow-[0_24px_40px_-12px_rgb(0_0_0/0.5)]">
        <ul className="wrap rows py-4">
          {LINKS.map((n) => {
            const here = current === n.href
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={here ? 'page' : undefined}
                  onClick={() => ref.current?.removeAttribute('open')}
                  className={`flex items-center justify-between py-4 font-display text-[1.625rem] no-underline ${here ? 'text-white' : 'text-fog'}`}
                >
                  {n.label}
                  {here ? <span aria-hidden className="size-2 rounded-full bg-red-bright" /> : null}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </details>
  )
}
