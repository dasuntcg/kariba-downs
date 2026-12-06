import Image from 'next/image'
import {PortableText, type PortableTextBlock, type PortableTextComponents} from 'next-sanity'
import {photoUrl, type SanityPhoto} from '@/lib/image'

/** Vimeo's player wants the numeric id; staff paste the ordinary vimeo.com link. */
function vimeoId(url: string): string | null {
  return url.match(/vimeo\.com\/(?:video\/)?(\d+)/)?.[1] ?? null
}

const components: PortableTextComponents = {
  block: {
    normal: ({children}) => <p>{children}</p>,
    h2: ({children}) => <h2 className="h-row mt-14 mb-5">{children}</h2>,
    h3: ({children}) => <h3 className="mt-10 mb-3 font-display text-[1.375rem] leading-snug">{children}</h3>,
    blockquote: ({children}) => (
      <blockquote className="my-10 border-t border-b border-line py-8 font-display text-[clamp(1.375rem,1.2rem+0.8vw,1.875rem)] leading-snug">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({children}) => <ul className="list-disc space-y-2 pl-5 marker:text-ink-faint">{children}</ul>,
    number: ({children}) => <ol className="num list-decimal space-y-2 pl-5 marker:text-ink-faint">{children}</ol>,
  },
  marks: {
    link: ({children, value}) => (
      <a href={value?.href} className="text-green-ink underline" rel={value?.href?.startsWith('http') ? 'noopener' : undefined}>
        {children}
      </a>
    ),
  },
  types: {
    photo: ({value}: {value: SanityPhoto}) => {
      const src = photoUrl(value, 1800)
      if (!src) return null
      return (
        <figure className="my-12 md:-mx-[8%]">
          <div className="relative aspect-[3/2] bg-line">
            <Image src={src} alt={value.alt ?? ''} fill sizes="(min-width: 768px) 60rem, 100vw" className="object-cover" />
          </div>
          {value.caption ? <figcaption className="label soft mt-3">{value.caption}</figcaption> : null}
        </figure>
      )
    },
    vimeoVideo: ({value}: {value: {url: string; title: string}}) => {
      const id = vimeoId(value.url)
      if (!id) return null
      return (
        <figure className="my-12 md:-mx-[8%]">
          <div className="relative aspect-video bg-night">
            <iframe
              src={`https://player.vimeo.com/video/${id}?dnt=1&title=0&byline=0&portrait=0`}
              title={value.title}
              allow="fullscreen; picture-in-picture"
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </figure>
      )
    },
  },
}

/** Rich text written by staff in Sanity, set for reading. */
export function PortableBody({value}: {value: PortableTextBlock[]}) {
  return (
    <div className="space-y-5 text-[1.125rem] leading-[1.7]">
      <PortableText value={value} components={components} />
    </div>
  )
}
