'use client'

import {useEffect, useState} from 'react'

/*
 * TEMPORARY: a small panel for comparing heading/body pairs on the real pages.
 * Shown in development, or on a preview when NEXT_PUBLIC_FONT_TRIAL=1.
 * The choice is kept in the browser and can be shared as ?fonts=<key>.
 */

export const PAIRS = [
  {key: 'gilda', heading: 'Gilda Display', body: 'Hanken Grotesk', note: 'Current: quiet, high-contrast'},
  {key: 'cormorant', heading: 'Cormorant Garamond', body: 'Manrope', note: 'Classical, light and tall'},
  {key: 'bodoni', heading: 'Bodoni Moda', body: 'Instrument Sans', note: 'Sharp didone, sale-catalogue glamour'},
  {key: 'caslon', heading: 'Libre Caslon Display', body: 'Libre Franklin', note: 'English racing heritage'},
  {key: 'newsreader', heading: 'Newsreader', body: 'Geist', note: 'Modern editorial, warm'},
] as const

type Key = (typeof PAIRS)[number]['key']
const STORE = 'kd-font-trial'
const isKey = (v: string | null): v is Key => PAIRS.some((p) => p.key === v)

function apply(key: Key) {
  if (key === 'gilda') delete document.documentElement.dataset.fonts
  else document.documentElement.dataset.fonts = key
}

export function FontTrial() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState<Key>('gilda')

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('fonts')
    const saved = isKey(fromUrl) ? fromUrl : window.localStorage.getItem(STORE)
    if (isKey(saved)) {
      apply(saved)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the URL and storage once on load
      setCurrent(saved)
    }
  }, [])

  const choose = (key: Key) => {
    apply(key)
    setCurrent(key)
    window.localStorage.setItem(STORE, key)
  }

  const pair = PAIRS.find((p) => p.key === current)!

  return (
    <div className="fixed bottom-4 left-16 z-50 font-[system-ui,sans-serif] text-[13px] leading-snug text-[#1e2a32]">
      {open ? (
        <div role="dialog" aria-label="Try a font pair" className="w-[17rem] border border-[rgb(30_42_50/0.2)] bg-white p-3 shadow-[0_12px_40px_rgb(18_26_32/0.28)]">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold">Try a font pair</p>
            <button type="button" onClick={() => setOpen(false)} className="px-1 text-[#55616b] hover:text-[#1e2a32]" aria-label="Close">
              ✕
            </button>
          </div>
          <ul className="space-y-1">
            {PAIRS.map((p, i) => (
              <li key={p.key}>
                <button
                  type="button"
                  aria-pressed={p.key === current}
                  onClick={() => choose(p.key)}
                  className={`w-full px-2.5 py-2 text-left ${p.key === current ? 'bg-[#1e2a32] text-white' : 'hover:bg-[rgb(30_42_50/0.06)]'}`}
                >
                  <span className="block font-semibold">
                    {i + 1}. {p.heading}
                  </span>
                  <span className={`block ${p.key === current ? 'text-white/75' : 'text-[#55616b]'}`}>
                    + {p.body} · {p.note}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[12px] text-[#55616b]">A temporary panel for choosing fonts. It goes once a pair is picked.</p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="border border-[rgb(30_42_50/0.2)] bg-white px-3 py-2 font-semibold shadow-[0_8px_24px_rgb(18_26_32/0.25)]"
        >
          Fonts: {pair.heading}
        </button>
      )}
    </div>
  )
}
