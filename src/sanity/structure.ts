import {CogIcon} from '@sanity/icons/Cog'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HeartIcon} from '@sanity/icons/Heart'
import {TagIcon} from '@sanity/icons/Tag'
import type {StructureResolver} from 'sanity/structure'

/** Studio menu, ordered by how often Staff use each item. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Kariba Downs')
    .items([
      S.listItem()
        .title('Enquiries')
        .icon(EnvelopeIcon)
        .child(S.documentTypeList('enquiry').title('Enquiries').defaultOrdering([{field: 'submittedAt', direction: 'desc'}])),
      S.documentTypeListItem('newsPost').title('News Posts'),
      S.divider(),
      S.listItem()
        .title('Horses for Sale')
        .icon(TagIcon)
        .child(S.documentList().title('Horses for Sale').filter('_type == "horse" && forSale.isForSale == true')),
      S.listItem()
        .title('All Horses')
        .icon(HeartIcon)
        .child(S.documentTypeList('horse').title('All Horses')),
      S.divider(),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('staff').title('Staff (Our People)'),
      S.divider(),
      S.documentTypeListItem('owner').title('Owners (private)'),
      S.documentTypeListItem('member').title('Members (private)'),
      S.divider(),
      S.listItem()
        .title('Farm details')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ])
