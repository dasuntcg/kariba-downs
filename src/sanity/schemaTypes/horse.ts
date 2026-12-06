import {HeartIcon} from '@sanity/icons/Heart'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * A Horse: one thoroughbred, recorded once for its whole life.
 * Its stage changes over time; listings, results and Ownerships belong to it.
 */
export const horse = defineType({
  name: 'horse',
  title: 'Horse',
  type: 'document',
  icon: HeartIcon,
  groups: [
    {name: 'details', title: 'Details', default: true},
    {name: 'sale', title: 'For sale'},
    {name: 'results', title: 'Results'},
    {name: 'ownership', title: 'Ownership (private)'},
  ],
  fields: [
    defineField({name: 'name', type: 'string', group: 'details', description: 'Leave empty for an unnamed foal; it will show as e.g. "2025 colt by X out of Y".'}),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      group: 'details',
      options: {source: (doc) => (doc.name as string) || `${doc.foalingDate}-${doc.sire}-${doc.dam}`, maxLength: 80},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'showOnWebsite',
      title: 'Show on website',
      type: 'boolean',
      group: 'details',
      initialValue: false,
      description:
        'Off by default, to protect Owners. A Horse is also shown whenever it is for sale or has a published result.',
    }),
    defineField({
      name: 'sex',
      type: 'string',
      group: 'details',
      options: {list: ['colt', 'filly', 'gelding', 'mare', 'stallion'].map((v) => ({title: v[0].toUpperCase() + v.slice(1), value: v}))},
    }),
    defineField({name: 'colour', type: 'string', group: 'details', options: {list: ['Bay', 'Brown', 'Chestnut', 'Grey', 'Black', 'Roan']}}),
    defineField({
      name: 'foalingDate',
      title: 'Foaling date',
      type: 'date',
      group: 'details',
      description: 'Foal and Yearling stages are worked out from this, using the 1 August rule.',
    }),
    defineField({
      name: 'role',
      title: 'Racehorse or Broodmare',
      type: 'string',
      group: 'details',
      description: 'Set this when the horse is racing or breeding. Leave empty for foals and yearlings.',
      options: {list: [{title: 'Racehorse', value: 'racehorse'}, {title: 'Broodmare', value: 'broodmare'}], layout: 'radio'},
    }),
    defineField({name: 'sire', type: 'string', group: 'details'}),
    defineField({name: 'dam', type: 'string', group: 'details'}),
    defineField({name: 'summary', type: 'text', rows: 3, group: 'details'}),
    defineField({name: 'photos', type: 'array', group: 'details', of: [defineArrayMember({type: 'photo'})]}),
    defineField({name: 'story', title: 'More about this horse', type: 'richText', group: 'details'}),

    defineField({
      name: 'forSale',
      title: 'Horse for Sale',
      type: 'object',
      group: 'sale',
      fields: [
        defineField({name: 'isForSale', title: 'Currently for sale', type: 'boolean', initialValue: false}),
        defineField({
          name: 'price',
          title: 'Price (AUD)',
          type: 'number',
          description: 'Leave empty to show "Price on application".',
          hidden: ({parent}) => !parent?.isForSale,
        }),
        defineField({
          name: 'details',
          title: 'Sale details',
          type: 'text',
          rows: 4,
          hidden: ({parent}) => !parent?.isForSale,
        }),
      ],
    }),

    defineField({
      name: 'saleResults',
      title: 'Sale Results',
      type: 'array',
      group: 'results',
      of: [defineArrayMember({type: 'saleResult'})],
    }),

    defineField({
      name: 'ownerships',
      title: 'Ownerships',
      type: 'array',
      group: 'ownership',
      description: 'Private. Never shown on the website.',
      of: [defineArrayMember({type: 'ownership'})],
      validation: (rule) =>
        rule.custom((items: {share?: number}[] | undefined) => {
          const total = (items ?? []).reduce((sum, i) => sum + (i.share ?? 0), 0)
          return total > 100 ? `Shares add up to ${total}%, which is more than 100%` : true
        }),
    }),
  ],
  orderings: [{title: 'Name', name: 'name', by: [{field: 'name', direction: 'asc'}]}],
  preview: {
    select: {name: 'name', sire: 'sire', dam: 'dam', date: 'foalingDate', media: 'photos.0', forSale: 'forSale.isForSale'},
    prepare: ({name, sire, dam, date, media, forSale}) => ({
      title: name || `${date?.slice(0, 4) ?? 'Unnamed'} ${sire ? `by ${sire}` : ''}${dam ? ` out of ${dam}` : ''}`.trim(),
      subtitle: forSale ? 'For sale' : [sire && `by ${sire}`, dam && `out of ${dam}`].filter(Boolean).join(' '),
      media,
    }),
  },
})
