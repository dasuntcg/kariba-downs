import {CaseIcon} from '@sanity/icons/Case'
import {CogIcon} from '@sanity/icons/Cog'
import {ComposeIcon} from '@sanity/icons/Compose'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** The seven services, in the order they appear on the site. */
export const SERVICES = [
  {title: 'Foaling', value: 'foaling'},
  {title: 'Broodmare Care', value: 'broodmare-care'},
  {title: 'Agistment', value: 'agistment'},
  {title: 'Weaning', value: 'weaning'},
  {title: 'Yearling Prep', value: 'yearling-prep'},
  {title: 'Spelling', value: 'spelling'},
  {title: 'Pre-training', value: 'pre-training'},
] as const

export const ENQUIRY_TYPES = [
  ...SERVICES,
  {title: 'Horse for Sale', value: 'horse-for-sale'},
  {title: 'General', value: 'general'},
] as const

/** A News Post: a written article, such as farm news or a season wrap-up. */
export const newsPost = defineType({
  name: 'newsPost',
  title: 'News Post',
  type: 'document',
  icon: ComposeIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'Web address', type: 'slug', options: {source: 'title', maxLength: 80}, validation: (rule) => rule.required()}),
    defineField({name: 'publishedAt', title: 'Date', type: 'date', initialValue: () => new Date().toISOString().slice(0, 10), validation: (rule) => rule.required()}),
    defineField({name: 'excerpt', title: 'Short summary', type: 'text', rows: 2, validation: (rule) => rule.max(200)}),
    defineField({name: 'mainImage', title: 'Main photo', type: 'photo'}),
    defineField({name: 'body', type: 'richText'}),
    defineField({
      name: 'horses',
      title: 'Horses mentioned',
      type: 'array',
      description: 'Links the post to these horses’ pages. A tagged horse is not made public by this alone.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'horse'}]})],
    }),
  ],
  orderings: [{title: 'Newest first', name: 'date', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'mainImage'}},
})

/** One of the seven services Kariba Downs offers. */
export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'key',
      title: 'Service',
      type: 'string',
      options: {list: [...SERVICES]},
      readOnly: ({document}) => Boolean(document?._createdAt && document?.key),
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'summary', type: 'text', rows: 3, description: 'One or two sentences for the Services overview.'}),
    defineField({name: 'heroImage', title: 'Main photo', type: 'photo'}),
    defineField({name: 'body', type: 'richText'}),
  ],
  preview: {select: {title: 'title', subtitle: 'summary', media: 'heroImage'}},
})

/** An Enquiry sent from the website. Private; also emailed to the farm inbox. */
export const enquiry = defineType({
  name: 'enquiry',
  title: 'Enquiry',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({name: 'status', type: 'string', initialValue: 'new', options: {list: ['new', 'replied', 'closed'], layout: 'radio', direction: 'horizontal'}}),
    defineField({name: 'submittedAt', type: 'datetime', readOnly: true}),
    defineField({name: 'name', type: 'string', readOnly: true}),
    defineField({name: 'email', type: 'string', readOnly: true}),
    defineField({name: 'phone', type: 'string', readOnly: true}),
    defineField({name: 'enquiryType', type: 'string', readOnly: true, options: {list: [...ENQUIRY_TYPES]}}),
    defineField({name: 'horse', type: 'reference', to: [{type: 'horse'}], readOnly: true}),
    defineField({name: 'numberOfHorses', type: 'number', readOnly: true}),
    defineField({name: 'message', type: 'text', readOnly: true}),
    defineField({name: 'staffNotes', title: 'Staff notes', type: 'text', rows: 3}),
  ],
  orderings: [{title: 'Newest first', name: 'submitted', by: [{field: 'submittedAt', direction: 'desc'}]}],
  preview: {
    select: {name: 'name', type: 'enquiryType', status: 'status', at: 'submittedAt'},
    prepare: ({name, type, status, at}) => ({
      title: `${status === 'new' ? '● ' : ''}${name ?? 'Enquiry'}`,
      subtitle: [ENQUIRY_TYPES.find((t) => t.value === type)?.title, at?.slice(0, 10)].filter(Boolean).join(' · '),
    }),
  },
})

/** Farm-wide details used in the header, footer and Contact page. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Farm details',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({name: 'phone', title: 'Main phone', type: 'string'}),
    defineField({name: 'email', title: 'Public email', type: 'email'}),
    defineField({name: 'enquiryInbox', title: 'Enquiries are emailed to', type: 'email'}),
    defineField({name: 'address', title: 'Address or area', type: 'text', rows: 3}),
    defineField({
      name: 'social',
      title: 'Social links',
      type: 'object',
      fields: [
        defineField({name: 'instagram', type: 'url'}),
        defineField({name: 'facebook', type: 'url'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Farm details'})},
})
