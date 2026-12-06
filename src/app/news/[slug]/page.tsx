import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {Arrow} from '@/components/enquiry-line'
import {PageHero, PlainHero} from '@/components/page-hero'
import {PortableBody} from '@/components/portable-body'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {getNewsPost, getNewsPosts} from '@/lib/content'
import {longDate} from '@/lib/format'
import {photoUrl} from '@/lib/image'

/** Stands in when there are no News Posts yet, so the build can validate the route. */
const NONE = '__none__'

/** The whole page (photograph, title, record) belongs to one URL, so there is no shared shell to show first. */
export const instant = false

export async function generateStaticParams() {
  const posts = await getNewsPosts()
  return (posts.length ? posts.map((p) => p.slug) : [NONE]).map((slug) => ({slug}))
}

export async function generateMetadata({params}: PageProps<'/news/[slug]'>): Promise<Metadata> {
  const p = await getNewsPost((await params).slug)
  return p ? {title: p.title, description: p.excerpt} : {}
}

export default async function NewsPostPage({params}: PageProps<'/news/[slug]'>) {
  const {slug} = await params
  const post = slug === NONE ? null : await getNewsPost(slug)
  if (!post) notFound()

  const wide = photoUrl(post.mainImage, 2400, 1350)
  const lede = (
    <>
      <span className="num">{longDate(post.publishedAt)}</span>
      {post.excerpt ? <span className="mt-3 block">{post.excerpt}</span> : null}
    </>
  )

  return (
    <>
      <SiteHeader current="/news" />
      <main>
        {wide ? (
          <PageHero
            still={{src: wide, portrait: photoUrl(post.mainImage, 1080, 1922) ?? wide, alt: post.mainImage?.alt ?? ''}}
            title={post.title}
            lede={lede}
          />
        ) : (
          <PlainHero title={post.title} lede={lede} />
        )}

        <article aria-labelledby="page-title" className="section bg-white">
          <div className="wrap">
            <div className="mx-auto max-w-[40rem]">
              {post.body?.length ? <PortableBody value={post.body} /> : null}

              {post.horses?.length ? (
                <div className="mt-16 border-t border-line pt-6">
                  <p className="label text-ink-soft">Horses in this story</p>
                  <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                    {post.horses.map((h) => (
                      <li key={h.slug}>
                        <Link href={`/horses/${h.slug}`} className="h-row text-[1.5rem] no-underline hover:underline">{h.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <Link href="/news" className="text-link mt-16">
                All news
                <Arrow />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
