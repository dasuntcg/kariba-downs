import type {Metadata} from 'next'
import Link from 'next/link'
import type {ReactNode} from 'react'
import {PlainHero} from '@/components/page-hero'
import {SiteFooter} from '@/components/site-footer'
import {SiteHeader} from '@/components/site-header'
import {getFarmDetails} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How Kariba Downs collects, uses and looks after personal information sent through this website.',
}

/*
 * From docs/content/privacy-policy.md. Still to confirm before launch (PRODUCT.md, "Undecided or pending"):
 * the legal entity and ABN, a privacy contact, and the email provider. The Proprietor or their adviser
 * should review the wording; it is a plain-language starting point, not legal advice.
 */

function Part({title, children}: {title: string; children: ReactNode}) {
  return (
    <section className="grid gap-y-4 border-t border-line py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-x-16 md:py-12">
      <h2 className="h-row">{title}</h2>
      <div className="space-y-4 text-[1.0625rem] [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-ink-faint">{children}</div>
    </section>
  )
}

const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`

export default async function PrivacyPage() {
  const farm = await getFarmDetails()

  return (
    <>
      <SiteHeader current="/privacy" />
      <main>
        <PlainHero
          title="Privacy"
          lede="Kariba Downs runs the thoroughbred farm at Arcadia, Northern Victoria, and this website. We respect your privacy and handle personal information in line with the Australian Privacy Principles."
        />

        <div className="section bg-white">
          <div className="wrap">
            <div className="max-w-[64rem] border-b border-line">
              <Part title="What we collect">
                <p>When you send us an enquiry through this website, we collect:</p>
                <ul>
                  <li>your name, email address and phone number</li>
                  <li>the type of enquiry (a service, a horse for sale, or general)</li>
                  <li>the number of horses involved, if you tell us</li>
                  <li>your message, and the horse it relates to, if any</li>
                </ul>
                <p>
                  When you browse the site, Google Analytics collects information about your visit, such as the pages you view, how long you stay,
                  your approximate location (city or region), your device and browser, and how you found the site. It does not tell us who you are.
                </p>
                <p>We don’t collect any other personal information through the website.</p>
              </Part>

              <Part title="Why we collect it">
                <p>
                  We use your enquiry details to reply to you, give you the information or quote you asked for, and keep a record of our
                  conversation. We use analytics to understand which pages are useful and to improve the site.
                </p>
                <p>We don’t sell your personal information, and we don’t use it to send marketing unless you ask us to.</p>
              </Part>

              <Part title="Cookies and analytics">
                <p>
                  This site uses Google Analytics 4, which places cookies on your device to tell visits apart. You can block or delete cookies in
                  your browser settings, or install the{' '}
                  <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener" className="text-green-ink underline">
                    Google Analytics Opt-out Browser Add-on
                  </a>
                  . The site still works without them.
                </p>
              </Part>

              <Part title="Where your information is kept">
                <p>
                  Enquiries are sent to our email inbox and stored in our website’s content system. We use these service providers, who may store
                  information on servers outside Australia, including in the United States:
                </p>
                <ul>
                  <li><strong className="font-semibold">Sanity</strong>: our website content system, which stores enquiries</li>
                  <li><strong className="font-semibold">Vercel</strong>: website hosting</li>
                  <li><strong className="font-semibold">Google</strong>: website analytics</li>
                  <li>our email provider</li>
                </ul>
                <p>We take reasonable steps to protect your information from misuse, loss and unauthorised access, and we delete enquiries we no longer need.</p>
              </Part>

              <Part title="Who we share it with">
                <p>We share your information only with the service providers listed above, so they can run the website for us, or when the law requires it.</p>
              </Part>

              <Part title="Seeing or correcting your information">
                <p>
                  You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it. Contact us using the
                  details below, and we will respond within a reasonable time.
                </p>
              </Part>

              <Part title="Complaints">
                <p>
                  If you are concerned about how we have handled your personal information, please contact us first. If you are not satisfied with
                  our response, you can complain to the Office of the Australian Information Commissioner (OAIC) at{' '}
                  <a href="https://www.oaic.gov.au" rel="noopener" className="text-green-ink underline">oaic.gov.au</a>.
                </p>
              </Part>

              <Part title="Contact us">
                <p>
                  Kariba Downs, {farm.address}.{' '}
                  {farm.phone ? (
                    <>Phone <a href={tel(farm.phone)} className="num text-green-ink underline">{farm.phone}</a>. </>
                  ) : null}
                  {farm.email ? (
                    <>Email <a href={`mailto:${farm.email}`} className="text-green-ink underline">{farm.email}</a>. </>
                  ) : null}
                </p>
                <p>
                  Or send a message through our{' '}
                  <Link href="/contact" className="text-green-ink underline">enquiry form</Link>, and mention that it is about privacy.
                </p>
              </Part>
            </div>
            <p className="label num mt-8 text-ink-soft">Last updated 5 December 2026</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
