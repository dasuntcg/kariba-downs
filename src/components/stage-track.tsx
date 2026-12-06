'use client'

import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import type {Stage} from '@/content/farm'

const STAGES: Stage[] = ['Foal', 'Yearling', 'Racehorse', 'Broodmare', 'Any stage']

/** The row being read is the last one whose top has passed this line. */
const READING_LINE = 0.45

/**
 * A horse's life, set large beside the services. The current stage darkens
 * and a green bar runs down to it as the service rows pass.
 */
export function StageTrack({scope}: {scope: string}) {
  const [active, setActive] = useState<Stage>('Foal')
  const [bar, setBar] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const rows = Array.from(document.querySelectorAll<HTMLElement>(`#${scope} [data-stage]`))
    if (!rows.length) return
    let frame = 0
    const read = () => {
      frame = 0
      const line = window.innerHeight * READING_LINE
      let current = rows[0]
      for (const row of rows) {
        if (row.getBoundingClientRect().top <= line) current = row
        else break
      }
      setActive(current.getAttribute('data-stage') as Stage)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [scope])

  // The bar ends at the bottom of the current stage, measured, not assumed.
  useLayoutEffect(() => {
    const li = items.current[STAGES.indexOf(active)]
    if (li) setBar(li.offsetTop + li.offsetHeight)
  }, [active])

  const index = STAGES.indexOf(active)

  return (
    <div className="sticky top-0 z-10 -mx-[var(--gutter)] bg-white px-[var(--gutter)] md:top-[18vh] md:mx-0 md:bg-transparent md:px-0">
      {/* phones: a slim bar over the rows, filling stage by stage */}
      <div className="flex items-center gap-4 border-b border-line py-3 md:hidden" aria-hidden>
        <span className="grid flex-1 grid-cols-5 gap-1">
          {STAGES.map((s, i) => (
            <span key={s} className={`h-[3px] motion-safe:transition-colors motion-safe:duration-500 ${i <= index ? 'bg-red' : 'bg-line'}`} />
          ))}
        </span>
        <span className="label w-[6.5rem] text-right text-ink">{active}</span>
      </div>
      {/* wider screens: the whole life, set large, with a bar running down to the current stage */}
      <div className="relative hidden pl-6 md:block">
        <span aria-hidden className="absolute top-0 left-0 h-full w-px bg-line" />
        <span aria-hidden className="stage-bar absolute top-0 -left-px w-0.75 bg-red" style={{height: bar}} />
        <ol aria-label="Stage of life" className="stage-col">
          {STAGES.map((s, i) => (
            <li
              key={s}
              ref={(el) => {
                items.current[i] = el
              }}
              aria-current={s === active ? 'step' : undefined}
              className={`py-1.5 font-display text-[clamp(1.5rem,1.1rem+1vw,2.25rem)] leading-tight ${
                i === index ? 'text-[var(--color-ink)]' : i < index ? 'text-[var(--color-ink-soft)]' : 'text-[var(--color-ink-faint)]'
              }`}
            >
              {s}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
