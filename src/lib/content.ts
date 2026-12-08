import 'server-only'
import {cacheLife, cacheTag} from 'next/cache'
import type {PortableTextBlock} from 'next-sanity'
import {client} from '@/sanity/lib/client'
import {FARM, SALE_RESULTS_FALLBACK, SERVICES, STAFF_FALLBACK, type HorseForSaleRow, type SaleResultRow, type ServiceEntry} from '@/content/farm'
import type {SanityPhoto} from './image'

/** Services: Sanity copy where it exists, placeholder copy otherwise. Order and stage stay fixed. */
export async function getServices(): Promise<ServiceEntry[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return SERVICES
  const rows = await client.fetch<{key: string; title?: string; summary?: string}[]>(
    `*[_type == "service" && defined(key)]{key, title, summary}`,
  )
  return SERVICES.map((s) => {
    const r = rows.find((x) => x.key === s.key)
    return {...s, title: r?.title || s.title, summary: r?.summary || s.summary}
  })
}

export type ServicePage = ServiceEntry & {body: PortableTextBlock[] | null; heroImage: SanityPhoto | null}

/** One service with its longer write-up, if staff have written one. */
export async function getService(key: string): Promise<ServicePage | null> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  const base = SERVICES.find((s) => s.key === key)
  if (!base) return null
  if (!client) return {...base, body: null, heroImage: null}
  const r = await client.fetch<{title?: string; summary?: string; body?: PortableTextBlock[]; heroImage?: SanityPhoto} | null>(
    `*[_type == "service" && key == $key][0]{title, summary, body, heroImage}`,
    {key},
  )
  return {...base, title: r?.title || base.title, summary: r?.summary || base.summary, body: r?.body ?? null, heroImage: r?.heroImage ?? null}
}

export async function getHorsesForSale(): Promise<HorseForSaleRow[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return []
  return client.fetch<HorseForSaleRow[]>(
    `*[_type == "horse" && forSale.isForSale == true]|order(name asc){
      "slug": slug.current,
      "name": coalesce(name, foalingDate + " " + sex),
      "description": coalesce(forSale.details, summary, ""),
      "price": forSale.price
    }`,
  )
}

export async function getSaleResults(): Promise<SaleResultRow[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return SALE_RESULTS_FALLBACK
  const horses = await client.fetch<{name: string; slug?: string; results: {date: string; saleName: string; price?: number; buyer?: string}[] | null}[]>(
    `*[_type == "horse" && count(saleResults[published != false]) > 0]{name, "slug": slug.current, "results": saleResults[published != false]{date, saleName, price, buyer}}`,
  )
  const rows: SaleResultRow[] = horses
    .flatMap((h) =>
      (h.results ?? []).map((r) => ({date: r.date, horse: h.name, slug: h.slug, result: r.buyer ? `Sold to ${r.buyer}` : r.saleName, price: r.price ?? null})),
    )
    .sort((a, b) => b.date.localeCompare(a.date))
  return rows.length ? rows : SALE_RESULTS_FALLBACK
}

/** A Horse is public only when staff publish it, or while it is for sale or has a published result. */
const PUBLIC_HORSE = `_type == "horse" && defined(slug.current) && (showOnWebsite == true || forSale.isForSale == true || count(saleResults[published != false]) > 0)`

export type HorsePage = {
  slug: string
  name: string
  sex?: string
  colour?: string
  foalingDate?: string
  sire?: string
  dam?: string
  summary?: string
  photos: SanityPhoto[] | null
  story: PortableTextBlock[] | null
  forSale: {isForSale?: boolean; price?: number; details?: string} | null
  results: {date: string; saleName: string; price?: number; buyer?: string}[] | null
}

export async function getHorseSlugs(): Promise<string[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return []
  return client.fetch<string[]>(`*[${PUBLIC_HORSE}].slug.current`)
}

export async function getHorse(slug: string): Promise<HorsePage | null> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return null
  return client.fetch<HorsePage | null>(
    `*[${PUBLIC_HORSE} && slug.current == $slug][0]{
      "slug": slug.current,
      "name": coalesce(name, string(foalingDate) + " " + sex),
      sex, colour, foalingDate, sire, dam, summary, photos, story,
      forSale,
      "results": saleResults[published != false]{date, saleName, price, buyer}
    }`,
    {slug},
  )
}

export type NewsRow = {slug: string; title: string; publishedAt: string; excerpt?: string; mainImage?: SanityPhoto}
export type NewsPage = NewsRow & {body: PortableTextBlock[] | null; horses: {name: string; slug: string}[] | null}

export async function getNewsPosts(): Promise<NewsRow[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return []
  return client.fetch<NewsRow[]>(
    `*[_type == "newsPost" && defined(slug.current)]|order(publishedAt desc){"slug": slug.current, title, publishedAt, excerpt, mainImage}`,
  )
}

export async function getNewsPost(slug: string): Promise<NewsPage | null> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return null
  return client.fetch<NewsPage | null>(
    `*[_type == "newsPost" && slug.current == $slug][0]{
      "slug": slug.current, title, publishedAt, excerpt, mainImage, body,
      "horses": horses[]->[${PUBLIC_HORSE}]{"name": coalesce(name, "Unnamed"), "slug": slug.current}
    }`,
    {slug},
  )
}

export type StaffRow = {name: string; role?: string; bio?: string; phone?: string; email?: string; photo?: SanityPhoto}

/** Our People: staff from Sanity, else the team the partners supplied in farm.ts. */
export async function getStaff(): Promise<StaffRow[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  if (!client) return STAFF_FALLBACK
  const rows = await client.fetch<StaffRow[]>(`*[_type == "staff"]|order(order asc, name asc){name, role, bio, phone, email, photo}`)
  return rows.length ? rows : STAFF_FALLBACK
}

export type FarmDetails = {phone: string | null; email: string | null; address: string; instagram: string | null; facebook: string | null}

/** Phone, email and socials: from Farm details in Sanity, else the placeholders in farm.ts. */
export async function getFarmDetails(): Promise<FarmDetails> {
  'use cache'
  cacheLife('hours')
  cacheTag('sanity')
  const fallback: FarmDetails = {phone: FARM.phone, email: FARM.email, address: FARM.address, instagram: FARM.social.instagram, facebook: FARM.social.facebook}
  if (!client) return fallback
  const s = await client.fetch<{phone?: string; email?: string; address?: string; social?: {instagram?: string; facebook?: string}} | null>(
    `*[_type == "siteSettings"][0]{phone, email, address, social}`,
  )
  return {
    phone: s?.phone || fallback.phone,
    email: s?.email || fallback.email,
    address: s?.address || fallback.address,
    instagram: s?.social?.instagram || fallback.instagram,
    facebook: s?.social?.facebook || fallback.facebook,
  }
}
