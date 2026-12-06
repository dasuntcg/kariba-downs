import type {Still} from '@/content/farm'
import {FilmFrame} from './film'

/** A full-bleed photograph or loop that opens out to the edges as it arrives. */
export function Band({still, caption, frame = 'md:h-[min(86vh,58rem)]'}: {still: Still; caption: string; frame?: string}) {
  return (
    <figure className="on-dark relative bg-night">
      <div className={`open-frame relative h-[78svh] min-h-[30rem] ${frame}`}>
        <FilmFrame still={still} />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(18_26_32/0.7),rgb(18_26_32/0)_38%)]" />
        <figcaption className="wrap absolute inset-x-0 bottom-0 pb-8 md:pb-12">
          <span className="label">{caption}</span>
        </figcaption>
      </div>
    </figure>
  )
}
