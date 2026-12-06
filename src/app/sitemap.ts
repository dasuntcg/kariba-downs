import type {MetadataRoute} from 'next'
import {SERVICES} from '@/content/farm'
import {getHorseSlugs, getNewsPosts} from '@/lib/content'
import {SITE_URL} from '@/lib/site-url'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [horses, posts] = await Promise.all([getHorseSlugs(), getNewsPosts()])
  const pages = ['', '/about', '/the-farm', '/services', '/horses-for-sale', '/results', '/news', '/contact', '/privacy']
  return [
    ...pages.map((p) => ({url: `${SITE_URL}${p}`})),
    ...SERVICES.map((s) => ({url: `${SITE_URL}/services/${s.key}`})),
    ...horses.map((slug) => ({url: `${SITE_URL}/horses/${slug}`})),
    ...posts.map((p) => ({url: `${SITE_URL}/news/${p.slug}`, lastModified: p.publishedAt})),
  ]
}
