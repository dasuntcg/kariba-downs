import {
  Bodoni_Moda,
  Cormorant_Garamond,
  Geist,
  Gilda_Display,
  Hanken_Grotesk,
  Instrument_Sans,
  Libre_Caslon_Display,
  Libre_Franklin,
  Manrope,
  Newsreader,
} from 'next/font/google'

/*
 * TEMPORARY: five heading/body pairs loaded side by side so the farm can choose
 * one on the live pages (see components/font-trial.tsx). Only the chosen pair's
 * files download in a browser; once a pair is picked, delete the others here,
 * the [data-fonts] rules in globals.css, and the trial panel.
 */

const gilda = Gilda_Display({weight: '400', subsets: ['latin'], variable: '--ff-gilda'})
const hanken = Hanken_Grotesk({subsets: ['latin'], variable: '--ff-hanken'})
const cormorant = Cormorant_Garamond({weight: ['500'], subsets: ['latin'], variable: '--ff-cormorant', preload: false})
const manrope = Manrope({subsets: ['latin'], variable: '--ff-manrope', preload: false})
const bodoni = Bodoni_Moda({subsets: ['latin'], axes: ['opsz'], variable: '--ff-bodoni', preload: false})
const instrument = Instrument_Sans({subsets: ['latin'], variable: '--ff-instrument', preload: false})
const caslon = Libre_Caslon_Display({weight: '400', subsets: ['latin'], variable: '--ff-caslon', preload: false})
const franklin = Libre_Franklin({subsets: ['latin'], variable: '--ff-franklin', preload: false})
const newsreader = Newsreader({subsets: ['latin'], axes: ['opsz'], variable: '--ff-newsreader', preload: false})
const geist = Geist({subsets: ['latin'], variable: '--ff-geist', preload: false})

export const fontVariables = [gilda, hanken, cormorant, manrope, bodoni, instrument, caslon, franklin, newsreader, geist]
  .map((f) => f.variable)
  .join(' ')
