import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {Arrow} from '@/components/enquiry-line'
import {PageHero} from '@/components/page-hero'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {SEASON, STILLS} from '@/content/farm'
import {getNewsPosts} from '@/lib/content'
import {longDate} from '@/lib/format'
import {photoPosition, photoUrl} from '@/lib/image'
import {getFarmMonth} from '@/lib/season'

export const metadata: Metadata = {
  title: 'News',
  description: 'News from Kariba Downs: the farm, its horses and the season, from the people who look after them.',
}

export default async function NewsPage() {
  const [posts, month] = await Promise.all([getNewsPosts(), getFarmMonth()])

  return (
    <>
      <SiteHeader current="/news" />
      <main>
        <PageHero still={STILLS.dawnFeed} title="News from the farm" lede="The horses, the season and the place, written by the people who look after them." />

        <section aria-labelledby="posts-title" className="section bg-white">
          <div className="wrap">
            <h2 id="posts-title" className="sr-only">News Posts</h2>
            {posts.length ? (
              <ol className="rows">
                {posts.map((p, i) => {
                  const src = photoUrl(p.mainImage, 1200, 800)
                  return (
                    <li key={p.slug} className="group grid gap-y-6 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-x-14 md:py-14">
                      {src ? (
                        <Link href={`/news/${p.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-[3/2] overflow-hidden bg-line">
                          <Image
                            src={src}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 40vw, 100vw"
                            loading={i < 2 ? 'eager' : 'lazy'}
                            className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                            style={{objectPosition: photoPosition(p.mainImage)}}
                          />
                        </Link>
                      ) : (
                        <p className="label num text-ink-soft md:pt-3">{longDate(p.publishedAt)}</p>
                      )}
                      <div>
                        {src ? <p className="label num text-ink-soft">{longDate(p.publishedAt)}</p> : null}
                        <h3 className={`h-row ${src ? 'mt-3' : ''}`}>
                          <Link href={`/news/${p.slug}`} className="no-underline hover:underline">{p.title}</Link>
                        </h3>
                        {p.excerpt ? <p className="soft mt-4 max-w-[52ch]">{p.excerpt}</p> : null}
                        <Link href={`/news/${p.slug}`} className="text-link mt-6">
                          Read<span className="sr-only"> {p.title}</span>
                          <Arrow />
                        </Link>
                      </div>
                    </li>
                  )
                })}
              </ol>
            ) : (
              <div className="grid gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-x-24">
                <p className="h-section max-w-[14ch]">The first news is on its way.</p>
                <div className="border-t border-line pt-6">
                  <p className="label text-ink-soft">{month.name} on the farm</p>
                  <p className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] leading-snug">{SEASON[month.month]}</p>
                  <Link href="/the-farm" className="text-link mt-8">
                    About the farm
                    <Arrow />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
