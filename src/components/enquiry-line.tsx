'use client'

import {useState} from 'react'
import {ENQUIRY_CHOICES} from '@/content/farm'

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

/** The first viewport's working action: pick what it's about, go straight to the form. */
export function EnquiryLine() {
  const [type, setType] = useState('foaling')

  return (
    <form
      className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
      onSubmit={(e) => {
        e.preventDefault()
        startEnquiry(type)
      }}
    >
      <div className="starter flex-1">
        <label htmlFor="line-type" className="label text-[var(--color-fog)]">Enquire about</label>
        <select id="line-type" value={type} onChange={(e) => setType(e.target.value)}>
          {ENQUIRY_CHOICES.map((c) => (
            <option key={c.value} value={c.value}>{c.label.charAt(0).toUpperCase() + c.label.slice(1)}</option>
          ))}
        </select>
      </div>
      <button id="line-continue" type="submit" className="btn btn-green">
        Continue
        <Arrow />
      </button>
    </form>
  )
}
