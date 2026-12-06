import Link from 'next/link'
import type {ReactNode} from 'react'
import {Arrow} from './enquiry-line'

/** The close of a page that has no form of its own: one sentence and where to go next. */
export function NextStep({title, href, action, children}: {title: ReactNode; href: string; action: string; children?: ReactNode}) {
  return (
    <section aria-labelledby="next-title" className="on-dark on-paddock section">
      <div className="wrap grid gap-y-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-x-16">
        <div>
          <h2 id="next-title" className="h-section max-w-[18ch]">{title}</h2>
          {children ? <p className="lede soft mt-6">{children}</p> : null}
        </div>
        <div className="lg:justify-self-end">
          <Link href={href} className="btn btn-white">
            {action}
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}
