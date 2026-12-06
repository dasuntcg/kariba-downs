import Image from 'next/image'
import type {ReactNode} from 'react'
import {STILLS, type Still} from '@/content/farm'
import {EnquiryForm} from './enquiry-form'

/**
 * The page's close: a photograph held still beside the form on wide screens,
 * above it on phones. Every inner page that offers something ends here.
 */
export function EnquirySection({
  type,
  title = 'Start an enquiry',
  lede = 'Tell us about your horses and what they need, and we’ll call you back.',
  still = STILLS.garden,
  headingLevel = 'h2',
  children,
}: {
  type?: string
  title?: ReactNode
  lede?: ReactNode
  still?: Still
  headingLevel?: 'h1' | 'h2'
  children?: ReactNode
}) {
  const Heading = headingLevel
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="grid scroll-mt-0 bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="h-[70svh] min-h-[26rem] lg:h-auto lg:min-h-0">
        <div className="h-full lg:sticky lg:top-0 lg:h-svh">
          <div className="relative h-full">
            <Image src={still.portrait} alt={still.alt} fill sizes="100vw" className="object-cover lg:hidden" />
            <Image src={still.src} alt="" fill sizes="178vh" className={`hidden object-cover lg:block ${still === STILLS.garden ? "object-[50%_80%]" : ""}`} />
          </div>
        </div>
      </div>
      <div className="px-[var(--gutter)] py-[var(--section-y)] lg:pl-16 xl:pl-24">
        <div className="max-w-[38rem]">
          <Heading id="enquire-title" className="h-section">{title}</Heading>
          <p className="lede soft mt-6 mb-12">{lede}</p>
          {children}
          <EnquiryForm defaultType={type} />
        </div>
      </div>
    </section>
  )
}
