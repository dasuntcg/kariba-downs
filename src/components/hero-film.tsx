'use client'

import {useRef, useState, useSyncExternalStore} from 'react'

const REDUCE = '(prefers-reduced-motion: reduce)'
const PORTRAIT = '(max-aspect-ratio: 4/5)'

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(REDUCE), window.matchMedia(PORTRAIT)]
  queries.forEach((q) => q.addEventListener('change', onChange))
  return () => queries.forEach((q) => q.removeEventListener('change', onChange))
}

/** Which cut to play: none (still frame), the 9:16 phone cut, or the wide cut. */
function cut(): 'none' | 'portrait' | 'wide' {
  const saveData = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData
  if (window.matchMedia(REDUCE).matches || saveData) return 'none'
  return window.matchMedia(PORTRAIT).matches ? 'portrait' : 'wide'
}

const SRC = {portrait: '/media/hero-farm-portrait.mp4', wide: '/media/hero-farm-1080.mp4'}

/**
 * A reel of the farm, full bleed, opening on horses and alternating them with
 * the stables and the country around: galloping youngsters, a newborn, the
 * stables from above, mares and foals, river gums, sunset, fog at sunrise. A seamless muted
 * loop with its own still frame underneath; holds the still for visitors who
 * prefer reduced motion or save data, and can be paused.
 */
export function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)
  const play = useSyncExternalStore(subscribe, cut, () => 'none' as const)

  return (
    <>
      <div className="hero-media recede">
        <div className="settle-in absolute inset-0">
          <picture>
            <source media={PORTRAIT} srcSet="/media/hero-farm-portrait-poster.jpg" />
            <img src="/media/hero-farm-poster.jpg" alt="" fetchPriority="high" />
          </picture>
          {play !== 'none' ? (
            <video
              key={play}
              ref={ref}
              src={SRC[play]}
              className="absolute inset-0"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden
              tabIndex={-1}
            />
          ) : null}
        </div>
        <div className="hero-shade" aria-hidden />
      </div>
      {play !== 'none' ? (
        <button
          type="button"
          onClick={() => {
            const v = ref.current
            if (!v) return
            if (v.paused) {
              void v.play()
              setPaused(false)
            } else {
              v.pause()
              setPaused(true)
            }
          }}
          className="absolute top-[6.25rem] right-[var(--gutter)] z-10 md:top-auto md:bottom-[clamp(1.5rem,4vh,2.5rem)] grid size-11 place-items-center rounded-full border border-[rgb(255_255_255/0.5)] text-white transition-colors hover:bg-white hover:text-[var(--color-ink)]"
          aria-label={paused ? 'Play the film of the farm' : 'Pause the film of the farm'}
        >
          {paused ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M4 2v10l8-5z" fill="currentColor" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3.5 2h2.5v10H3.5zM8 2h2.5v10H8z" fill="currentColor" /></svg>
          )}
        </button>
      ) : null}
    </>
  )
}
