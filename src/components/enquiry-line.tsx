'use client'


export const PREFILL_EVENT = 'kd:enquiry-prefill'
export type Prefill = {type: string; horses: string}

export function Arrow() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden className="shrink-0">
      <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

/** Carry a chosen enquiry type into the full form, then take the visitor there. */
export function startEnquiry(type: string, horses = '') {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, {detail: {type, horses}}))
  document.getElementById('enquire')?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})
  window.setTimeout(() => document.getElementById('enquiry-name')?.focus({preventScroll: true}), 600)
}
