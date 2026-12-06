/**
 * Sanity connection settings. The site and Studio run without them:
 * until a project ID is set, `isSanityConfigured` is false and pages use
 * placeholder content.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ''
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2026-12-01'

/** Server-only. Needed because the dataset is private (it holds Owners and Enquiries). */
export const readToken = process.env.SANITY_API_READ_TOKEN ?? ''

export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId)
