import Link from 'next/link'
import type {HorseForSaleRow} from '@/content/farm'
import {aud} from '@/lib/format'
import {Arrow} from './enquiry-line'
import {PrefillButton} from './prefill-button'

/** Horses for Sale as rows, or an honest empty state that still starts a conversation. */
export function HorseList({horses}: {horses: HorseForSaleRow[]}) {
  if (!horses.length) {
    return (
      <div className="rows">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 py-7">
          <p className="h-row">Nothing listed this week.</p>
          <PrefillButton type="horse-for-sale" className="text-link">
            Ask what’s coming up <Arrow />
          </PrefillButton>
        </div>
      </div>
    )
  }
  return (
    <ol className="rows">
      {horses.map((h) => (
        <li key={h.slug} className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-7">
          <div>
            <Link href={`/horses/${h.slug}`} className="h-row block no-underline hover:underline">{h.name}</Link>
            {h.description ? <p className="soft mt-2 max-w-[52ch]">{h.description}</p> : null}
          </div>
          <p className="num font-display text-[1.25rem]">{h.price ? aud(h.price) : 'Price on application'}</p>
        </li>
      ))}
    </ol>
  )
}
