import {getImageProps} from 'next/image'
import type {Still} from '@/content/farm'

const PORTRAIT = '(max-aspect-ratio: 4/5)'

/** A still with its phone cut, chosen by the browser: one download, never two. */
export function ArtStill({still, eager = false, alt = still.alt}: {still: Still; eager?: boolean; alt?: string}) {
  const common = {alt, sizes: '100vw', loading: eager ? ('eager' as const) : ('lazy' as const), fetchPriority: eager ? ('high' as const) : undefined}
  const {props: wide} = getImageProps({...common, src: still.src, width: 2400, height: 1350})
  const {props: tall} = getImageProps({...common, src: still.portrait, width: 1080, height: 1922})
  return (
    <picture>
      <source media={PORTRAIT} srcSet={tall.srcSet} sizes="100vw" />
      <img {...wide} alt={alt} className="absolute inset-0 h-full w-full object-cover" style={still.focus ? {objectPosition: still.focus} : undefined} />
    </picture>
  )
}
