import type {SchemaTypeDefinition} from 'sanity'
import {enquiry, newsPost, service, siteSettings} from './content'
import {horse} from './horse'
import {ownership, photo, richText, saleResult, vimeoVideo} from './objects'
import {member, owner, staff} from './people'

export const schemaTypes: SchemaTypeDefinition[] = [
  // documents
  horse,
  newsPost,
  service,
  staff,
  enquiry,
  owner,
  member,
  siteSettings,
  // objects
  photo,
  richText,
  vimeoVideo,
  saleResult,
  ownership,
]

/** Document types with exactly one document. */
export const singletonTypes = new Set(['siteSettings'])
