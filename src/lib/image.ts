import {createImageUrlBuilder} from '@sanity/image-url'
import {dataset, projectId} from '@/sanity/env'

/** A Sanity `photo`: an image that always carries alt text. */
export type SanityPhoto = {
  _type?: string
  asset?: {_ref: string}
  alt?: string
  caption?: string
  hotspot?: {x: number; y: number}
  crop?: unknown
}

const builder = projectId ? createImageUrlBuilder({projectId, dataset}) : null

/** A sized, cropped URL for a Sanity photo, or null when there is nothing to show. */
export function photoUrl(photo: SanityPhoto | null | undefined, width: number, height?: number): string | null {
  if (!builder || !photo?.asset?._ref) return null
  let b = builder.image(photo).width(width).auto('format').quality(80)
  if (height) b = b.height(height).fit('crop')
  return b.url()
}

/** Where to centre a cropped photo, from the editor's hotspot. */
export function photoPosition(photo: SanityPhoto | null | undefined): string {
  const h = photo?.hotspot
  return h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : '50% 50%'
}
