import Link from 'next/link'
import type {SaleResultRow} from '@/content/farm'
import {aud, monthYear} from '@/lib/format'

/** The latest sale at display scale, then the rest as rows. For charcoal sections. */
export function SaleResults({rows, limit}: {rows: SaleResultRow[]; limit?: number}) {
  const [lead, ...rest] = rows
  const more = limit ? rest.slice(0, limit) : rest
  const name = (r: SaleResultRow, cls: string) =>
    r.slug ? <Link href={`/horses/${r.slug}`} className={`${cls} block no-underline hover:underline`}>{r.horse}</Link> : <p className={cls}>{r.horse}</p>
  return (
    <>
      {lead ? (
        <div className="border-t border-fog-line pt-8">
          <p className="label soft num">{monthYear(lead.date)}</p>
          <p className="num mt-4 font-display text-[clamp(3rem,1.6rem+5.6vw,6rem)] leading-none tracking-[-0.01em]">{lead.price ? aud(lead.price) : 'Undisclosed'}</p>
          {name(lead, 'h-row mt-6')}
          <p className="soft mt-2">
            {lead.result}
            {lead.note ? <span>, {lead.note}</span> : null}
          </p>
        </div>
      ) : null}
      {more.length ? (
        <ol className="rows mt-14">
          {more.map((r) => (
            <li key={`${r.horse}-${r.date}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-2 py-7 sm:grid-cols-[6.5rem_minmax(0,1fr)_auto]">
              <p className="label soft num col-span-2 sm:col-span-1">{monthYear(r.date)}</p>
              <div>
                {name(r, 'h-row')}
                <p className="soft mt-1">
                  {r.result}
                  {r.note ? <span>, {r.note}</span> : null}
                </p>
              </div>
              <p className="num font-display text-[1.5rem]">{r.price ? aud(r.price) : 'Undisclosed'}</p>
            </li>
          ))}
        </ol>
      ) : null}
    </>
  )
}
