'use server'

import {createClient} from 'next-sanity'
import {apiVersion, dataset, isSanityConfigured, projectId} from '@/sanity/env'
import {ENQUIRY_CHOICES} from '@/content/farm'

export type EnquiryState =
  | {status: 'idle'}
  | {status: 'sent'; name: string}
  | {status: 'error'; message: string; fields?: Partial<Record<'name' | 'phone' | 'email', string>>}

const writeToken = process.env.SANITY_API_WRITE_TOKEN ?? ''

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Bots fill every field; people never see this one.
  if (String(form.get('website') ?? '').trim()) return {status: 'sent', name: ''}

  const name = String(form.get('name') ?? '').trim()
  const phone = String(form.get('phone') ?? '').trim()
  const email = String(form.get('email') ?? '').trim()
  const enquiryType = String(form.get('enquiryType') ?? 'general')
  const horsesRaw = String(form.get('numberOfHorses') ?? '').trim()
  const message = String(form.get('message') ?? '').trim().slice(0, 4000)

  const fields: Partial<Record<'name' | 'phone' | 'email', string>> = {}
  if (!name) fields.name = 'Please add your name.'
  if (!/^[+()\d\s-]{8,}$/.test(phone)) fields.phone = 'Please add a phone number we can call, e.g. 0412 345 678.'
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = 'That email address doesn’t look right.'
  if (Object.keys(fields).length) return {status: 'error', message: 'A couple of details need fixing before we can send this.', fields}

  if (!isSanityConfigured || !writeToken) {
    return {
      status: 'error',
      message: 'Online enquiries aren’t switched on yet while the new site is being set up. Please try again soon.',
    }
  }

  const numberOfHorses = horsesRaw ? Math.max(1, Math.min(999, Number.parseInt(horsesRaw, 10) || 1)) : undefined
  const type = ENQUIRY_CHOICES.some((c) => c.value === enquiryType) ? enquiryType : 'general'

  try {
    const writer = createClient({projectId, dataset, apiVersion, token: writeToken, useCdn: false})
    await writer.create({
      _type: 'enquiry',
      status: 'new',
      submittedAt: new Date().toISOString(),
      name,
      phone,
      email: email || undefined,
      enquiryType: type,
      numberOfHorses,
      message,
    })
    // TODO: email the farm inbox once an email provider is chosen.
    return {status: 'sent', name}
  } catch {
    return {status: 'error', message: 'Something went wrong sending your enquiry. Please try again in a minute.'}
  }
}
