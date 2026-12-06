import {defineArrayMember, defineField, defineType} from 'sanity'

/** An image that must carry alt text, because every photo on the site is content. */
export const photo = defineType({
  name: 'photo',
  title: 'Photo',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Description for screen readers',
      type: 'string',
      description: 'What the photo shows, e.g. "Mare and foal grazing by the Goulburn River".',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'caption', type: 'string'}),
  ],
})

/** Rich text used by News Posts, Services and Horses. */
export const richText = defineType({
  name: 'richText',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Heading', value: 'h2'},
        {title: 'Subheading', value: 'h3'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullets', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
    }),
    defineArrayMember({type: 'photo'}),
    defineArrayMember({type: 'vimeoVideo'}),
  ],
})

export const vimeoVideo = defineType({
  name: 'vimeoVideo',
  title: 'Vimeo video',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'Vimeo link',
      type: 'url',
      validation: (rule) =>
        rule.required().uri({scheme: ['https']}).custom((url) =>
          typeof url === 'string' && !/vimeo\.com\//.test(url) ? 'Paste a vimeo.com link' : true,
        ),
    }),
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'title', subtitle: 'url'}},
})

/** A Sale Result: the recorded outcome of a Horse sold at auction or privately. */
export const saleResult = defineType({
  name: 'saleResult',
  title: 'Sale Result',
  type: 'object',
  fields: [
    defineField({name: 'date', type: 'date', validation: (rule) => rule.required()}),
    defineField({
      name: 'saleName',
      title: 'Sale',
      type: 'string',
      description: 'e.g. "Inglis Easter Yearling Sale", or "Private sale".',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'lot', title: 'Lot number', type: 'string'}),
    defineField({
      name: 'price',
      title: 'Price (AUD)',
      type: 'number',
      description: 'Leave empty if the price is undisclosed.',
      validation: (rule) => rule.positive(),
    }),
    defineField({name: 'buyer', type: 'string', description: 'Only if it is public, e.g. "Coolmore".'}),
    defineField({name: 'published', title: 'Show on website', type: 'boolean', initialValue: true}),
  ],
  preview: {
    select: {saleName: 'saleName', date: 'date', price: 'price'},
    prepare: ({saleName, date, price}) => ({
      title: saleName,
      subtitle: [date, price ? `$${Number(price).toLocaleString('en-AU')}` : 'Price undisclosed'].join(' · '),
    }),
  },
})

/** An Ownership: an Owner's stake in one Horse. Never shown publicly in v1. */
export const ownership = defineType({
  name: 'ownership',
  title: 'Ownership',
  type: 'object',
  fields: [
    defineField({name: 'owner', type: 'reference', to: [{type: 'owner'}], validation: (rule) => rule.required()}),
    defineField({
      name: 'share',
      title: 'Share (%)',
      type: 'number',
      validation: (rule) => rule.min(0).max(100),
    }),
  ],
  preview: {
    select: {title: 'owner.name', share: 'share'},
    prepare: ({title, share}) => ({title, subtitle: share != null ? `${share}%` : undefined}),
  },
})
