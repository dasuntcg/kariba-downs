'use client'

import {useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject} from 'react'
import type {Still} from '@/content/farm'
import {ArtStill} from './art-still'

const REDUCE = '(prefers-reduced-motion: reduce)'
const SMALL = '(max-width: 56rem)'

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(REDUCE), window.matchMedia(SMALL)]
  queries.forEach((q) => q.addEventListener('change', onChange))
  return () => queries.forEach((q) => q.removeEventListener('change', onChange))
}

/** Which cut to play: none (the still holds), the 720p cut for small screens, or 1080p. */
function cut(): 'none' | '720' | '1080' {
  const saveData = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData
  if (window.matchMedia(REDUCE).matches || saveData) return 'none'
  return window.matchMedia(SMALL).matches ? '720' : '1080'
}

/**
 * A loop that only loads once it is near the screen, plays while it is on
 * screen, and stays paused if the visitor paused it.
 */
function useFilm(still: Still, eager: boolean) {
  const size = useSyncExternalStore(subscribe, cut, () => 'none' as const)
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const held = useRef(false)
  const [near, setNear] = useState(eager)
  const [shown, setShown] = useState(false)
  const [paused, setPaused] = useState(false)
  const on = Boolean(still.film) && size !== 'none'

  useEffect(() => {
    const el = box.current
    if (!on || !el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true)
        const v = video.current
        if (!v) return
        if (entry.isIntersecting && !held.current) void v.play().catch(() => {})
        else v.pause()
      },
      {rootMargin: '25% 0px'},
    )
    io.observe(el)
    return () => io.disconnect()
  }, [on])

  const toggle = useCallback(() => {
    const v = video.current
    if (!v) return
    if (v.paused) {
      held.current = false
      void v.play().catch(() => {})
    } else {
      held.current = true
      v.pause()
    }
    setPaused(held.current)
  }, [])

  const src = on && near ? `${still.film}-${size}.mp4` : null
  return [box, video, {src, shown, paused, toggle, onPlaying: () => setShown(true)}] as const
}

type Film = {src: string | null; shown: boolean; paused: boolean; toggle: () => void; onPlaying: () => void}

function Layer({still, eager, film, boxRef, videoRef}: {still: Still; eager: boolean; film: Film; boxRef: RefObject<HTMLDivElement | null>; videoRef: RefObject<HTMLVideoElement | null>}) {
  return (
    <div ref={boxRef} className="absolute inset-0">
      <ArtStill still={still} eager={eager} />
      {film.src ? (
        <video
          key={film.src}
          ref={videoRef}
          src={film.src}
          autoPlay
          muted
          loop
          playsInline
          preload={eager ? 'auto' : 'metadata'}
          aria-hidden
          tabIndex={-1}
          onPlaying={film.onPlaying}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${film.shown ? 'opacity-100' : 'opacity-0'}`}
          style={still.focus ? {objectPosition: still.focus} : undefined}
        />
      ) : null}
    </div>
  )
}

function PauseButton({film, label, className}: {film: Film; label: string; className: string}) {
  if (!film.src) return null
  return (
    <button
      type="button"
      onClick={film.toggle}
      aria-label={film.paused ? `Play the film: ${label}` : `Pause the film: ${label}`}
      className={`grid size-11 place-items-center rounded-full border border-[rgb(255_255_255/0.5)] text-white transition-colors hover:bg-white hover:text-[var(--color-ink)] ${className}`}
    >
      {film.paused ? (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M4 2v10l8-5z" fill="currentColor" /></svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3.5 2h2.5v10H3.5zM8 2h2.5v10H8z" fill="currentColor" /></svg>
      )}
    </button>
  )
}

/** The media layer of a page hero: the still, its loop if it has one, the shade, and the pause control. */
export function HeroMedia({still}: {still: Still}) {
  const [box, video, film] = useFilm(still, true)
  return (
    <>
      <div className="hero-media recede">
        <div className="settle-in absolute inset-0">
          <Layer still={still} eager film={film} boxRef={box} videoRef={video} />
        </div>
        <div className="hero-shade" aria-hidden />
      </div>
      <PauseButton
        film={film}
        label={still.alt}
        className="absolute top-[6.25rem] right-[var(--gutter)] z-20 md:top-auto md:bottom-[clamp(1.5rem,4vh,2.5rem)]"
      />
    </>
  )
}

/** A still or loop filling its (positioned) frame, with a pause control in the lower right. */
export function FilmFrame({still}: {still: Still}) {
  const [box, video, film] = useFilm(still, false)
  return (
    <>
      <Layer still={still} eager={false} film={film} boxRef={box} videoRef={video} />
      <PauseButton film={film} label={still.alt} className="absolute right-4 bottom-4 z-10 md:right-6 md:bottom-6" />
    </>
  )
}
