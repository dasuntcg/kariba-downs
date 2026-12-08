import type {Metadata, Viewport} from 'next'
import {FontTrial} from '@/components/font-trial'
import {fontVariables} from './fonts'
import './globals.css'

const showFontTrial = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_FONT_TRIAL === '1'

export const metadata: Metadata = {
  title: {default: 'Kariba Downs · Thoroughbred farm, Northern Victoria', template: '%s · Kariba Downs'},
  description:
    'A 460-acre thoroughbred farm on the Goulburn River at Arcadia, in Victoria’s prime thoroughbred breeding country. Foaling, weaning, yearling prep, pre-training, spelling, broodmare care and agistment, all on one farm.',
}

export const viewport: Viewport = {themeColor: '#1e2a32'}

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="en-AU" className={fontVariables}>
      <body>
        {children}
        {showFontTrial ? <FontTrial /> : null}
      </body>
    </html>
  )
}
