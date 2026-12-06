'use client'

import {useActionState, useEffect, useState} from 'react'
import {sendEnquiry, type EnquiryState} from '@/app/actions'
import {ENQUIRY_CHOICES} from '@/content/farm'
import {Arrow, PREFILL_EVENT, type Prefill} from './enquiry-line'

const initial: EnquiryState = {status: 'idle'}

function Field({label, htmlFor, error, hint, className = '', children}: {label: string; htmlFor: string; error?: string; hint?: string; className?: string; children: React.ReactNode}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="label mb-2 block text-ink-soft">
        {label}
        {hint ? <span className="ml-1.5 font-normal tracking-normal normal-case">{hint}</span> : null}
      </label>
      {children}
      {error ? <p id={`${htmlFor}-error`} className="mt-1.5 text-[0.875rem] text-error">{error}</p> : null}
    </div>
  )
}

export function EnquiryForm({defaultType = ''}: {defaultType?: string}) {
  const [state, action, pending] = useActionState(sendEnquiry, initial)
  const [type, setType] = useState(defaultType)
  const [horses, setHorses] = useState('')

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const {type, horses} = (e as CustomEvent<Prefill>).detail
      setType(type)
      if (horses) setHorses(horses)
    }
    window.addEventListener(PREFILL_EVENT, onPrefill)
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill)
  }, [])

  if (state.status === 'sent') {
    return (
      <div role="status" className="border-t border-line pt-10">
        <p className="h-row">Thank you{state.name ? `, ${state.name.split(' ')[0]}` : ''}.</p>
        <p className="soft mt-3">Your enquiry has reached us. We’ll call you back soon.</p>
      </div>
    )
  }

  const err = state.status === 'error' ? state : null

  return (
    <form action={action} noValidate className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <div className="hidden" aria-hidden>
        <label>Leave this empty <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <Field label="What it’s about" htmlFor="enquiry-type" className="sm:col-span-2">
        <select id="enquiry-type" name="enquiryType" className="field" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="" disabled>Choose one</option>
          {ENQUIRY_CHOICES.map((c) => (
            <option key={c.value} value={c.value}>{c.label.replace(/^a /, '').replace(/^something else$/, 'Something else')}</option>
          ))}
        </select>
      </Field>
      <Field label="Your name" htmlFor="enquiry-name" error={err?.fields?.name} className="sm:col-span-2">
        <input id="enquiry-name" name="name" autoComplete="name" required className="field" aria-invalid={!!err?.fields?.name} aria-describedby={err?.fields?.name ? 'enquiry-name-error' : undefined} />
      </Field>
      <Field label="Phone" htmlFor="enquiry-phone" error={err?.fields?.phone}>
        <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" required className="field" aria-invalid={!!err?.fields?.phone} aria-describedby={err?.fields?.phone ? 'enquiry-phone-error' : undefined} />
      </Field>
      <Field label="Email" htmlFor="enquiry-email" hint="(optional)" error={err?.fields?.email}>
        <input id="enquiry-email" name="email" type="email" autoComplete="email" className="field" aria-invalid={!!err?.fields?.email} aria-describedby={err?.fields?.email ? 'enquiry-email-error' : undefined} />
      </Field>
      <Field label="Number of horses" htmlFor="enquiry-horses" hint="(optional)">
        <input id="enquiry-horses" name="numberOfHorses" inputMode="numeric" pattern="[0-9]*" maxLength={3} className="field num" value={horses} onChange={(e) => setHorses(e.target.value.replace(/\D/g, ''))} />
      </Field>
      <Field label="Message" htmlFor="enquiry-message" className="sm:col-span-2">
        <textarea id="enquiry-message" name="message" rows={4} className="field" placeholder="Tell us a little about your horses and what you need." />
      </Field>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" className="btn btn-green" disabled={pending}>
          {pending ? 'Sending…' : 'Send enquiry'}
          {pending ? null : <Arrow />}
        </button>
        {err ? (
          <p role="alert" className="max-w-[46ch] text-[0.9375rem] leading-snug text-error">{err.message}</p>
        ) : (
          <p className="soft text-[0.9375rem]">We ask for a phone number so we can call you back.</p>
        )}
      </div>
    </form>
  )
}
