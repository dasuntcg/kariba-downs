import 'server-only'
import {createClient} from 'next-sanity'
import {apiVersion, dataset, isSanityConfigured, projectId, readToken} from '../env'

/**
 * Server-side client. The dataset is private, so reads use a token and the
 * CDN is off (the CDN can't serve authenticated private content).
 */
export const client = isSanityConfigured
  ? createClient({projectId, dataset, apiVersion, useCdn: false, token: readToken, perspective: 'published'})
  : null
