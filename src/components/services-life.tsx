import Image from 'next/image'
import Link from 'next/link'
import {STILLS, type ServiceEntry} from '@/content/farm'
import {Arrow} from './enquiry-line'
import {PrefillButton} from './prefill-button'
import {StageTrack} from './stage-track'

/**
 * The seven services as one horse's life: rows on the right, the stage of life
 * held beside them on wide screens (a slim filling bar on phones). Each row
 * opens its own page and can start an enquiry on the spot.
 */
export function ServicesLife({services, scope}: {services: ServiceEntry[]; scope: string}) {
  return (
    <div className="grid md:grid-cols-[minmax(11rem,0.55fr)_minmax(0,2fr)] md:gap-x-14">
      <div className="contents md:block">
        <StageTrack scope={scope} />
      </div>
      <ol className="rows">
        {services.map((s, i) => [
          i === 3 ? (
            <li key="still" aria-hidden className="!border-t-0 py-8 md:py-10">
              <div className="open-frame relative -mx-[var(--gutter)] h-[78svh] min-h-[30rem] bg-night md:mx-0 md:aspect-[16/9] md:h-auto md:min-h-0">
                <Image src={STILLS.goldenMares.portrait} alt="" fill sizes="100vw" className="object-cover md:hidden" />
                <Image src={STILLS.goldenMares.src} alt="" fill sizes="64vw" className="hidden object-cover md:block" />
              </div>
            </li>
          ) : null,
          <li
            key={s.key}
            id={`service-${s.key}`}
            data-stage={s.stage}
            className="group grid gap-y-3 py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-x-10 md:py-10"
          >
            <div>
              <h3 className="h-row">
                <Link href={`/services/${s.key}`} className="no-underline decoration-1 underline-offset-[0.2em] hover:underline">
                  {s.title}
                </Link>
              </h3>
              <p className="label mt-3 text-ink-faint">
                <span className="sr-only md:hidden">{s.stage}, </span>
                <span className="num">{s.when}</span>
              </p>
            </div>
            <div>
              <p className="soft max-w-[52ch]">{s.summary}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Link href={`/services/${s.key}`} className="text-link">
                  More about {s.title}
                  <Arrow />
                </Link>
                <PrefillButton type={s.key} className="text-link !text-ink-soft hover:!text-ink">
                  Enquire<span className="sr-only"> about {s.title}</span>
                </PrefillButton>
              </div>
            </div>
          </li>,
        ])}
      </ol>
    </div>
  )
}
