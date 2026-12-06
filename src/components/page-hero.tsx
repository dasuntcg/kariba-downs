import type {CSSProperties, ReactNode} from 'react'
import type {Still} from '@/content/farm'
import {HeroMedia} from './film'

export {ArtStill} from './art-still'

/**
 * The top of every inner page: a full-bleed farm still (or loop) that settles in,
 * a large serif title set into its lower edge, and the film's recede on scroll.
 * Shorter than the home film so the page's own content shows it is there.
 */
export function PageHero({title, lede, still, children}: {title: ReactNode; lede?: ReactNode; still: Still; children?: ReactNode}) {
  return (
    <section aria-labelledby="page-title" className="hero hero-page on-dark">
      <HeroMedia still={still} />
      <div className="lift relative z-10 flex min-h-[inherit] flex-col justify-end">
        <div className="wrap pt-36 pb-[clamp(2.5rem,7vh,5rem)]">
          <h1 id="page-title" className="h-hero rise max-w-[18ch]">{title}</h1>
          {lede ? (
            <p className="lede rise mt-6 text-fog" style={{'--d': '160ms'} as CSSProperties}>{lede}</p>
          ) : null}
          {children ? <div className="rise mt-8" style={{'--d': '300ms'} as CSSProperties}>{children}</div> : null}
        </div>
      </div>
    </section>
  )
}

/** For pages with no photograph of their own (Privacy, an unknown page): the same voice on charcoal. */
export function PlainHero({title, lede}: {title: ReactNode; lede?: ReactNode}) {
  return (
    <section aria-labelledby="page-title" className="on-dark bg-charcoal">
      <div className="wrap pt-44 pb-16 md:pt-52 md:pb-24">
        <h1 id="page-title" className="h-hero rise max-w-[18ch]">{title}</h1>
        {lede ? <p className="lede soft rise mt-6" style={{'--d': '160ms'} as CSSProperties}>{lede}</p> : null}
      </div>
    </section>
  )
}
