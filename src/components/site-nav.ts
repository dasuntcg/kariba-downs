/** The main menu, in the order a first-time visitor asks their questions. */
export const NAV = [
  {href: '/about', label: 'About'},
  {href: '/the-farm', label: 'The farm'},
  {href: '/services', label: 'Services'},
  {href: '/horses-for-sale', label: 'For sale'},
  {href: '/results', label: 'Results'},
  {href: '/news', label: 'News'},
] as const

export type Section = (typeof NAV)[number]['href'] | '/' | '/contact' | '/privacy' | null
