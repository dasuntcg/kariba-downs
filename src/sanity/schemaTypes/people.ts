import {UserIcon} from '@sanity/icons/User'
import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Staff: the people who work at Kariba Downs, shown as "Our People". */
export const staff = defineType({
  name: 'staff',
  title: 'Staff',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'role', type: 'string', description: 'e.g. "Farm Manager".'}),
    defineField({name: 'photo', type: 'photo'}),
    defineField({name: 'bio', type: 'text', rows: 4}),
    defineField({name: 'phone', title: 'Public phone', type: 'string'}),
    defineField({name: 'email', title: 'Public email', type: 'email'}),
    defineField({name: 'order', title: 'Order on page', type: 'number', initialValue: 10}),
  ],
  orderings: [{title: 'Page order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
})

/**
 * Owner: a person or group (syndicate, partnership, company) holding an
 * Ownership in a Horse. Private. Modelled now for the Owners Portal (ADR 0002).
 */
export const owner = defineType({
  name: 'owner',
  title: 'Owner',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'kind',
      type: 'string',
      initialValue: 'person',
      options: {
        list: [
          {title: 'Individual', value: 'person'},
          {title: 'Syndicate', value: 'syndicate'},
          {title: 'Partnership', value: 'partnership'},
          {title: 'Company', value: 'company'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'members',
      type: 'array',
      description: 'The people who belong to this Owner. A sole owner is their own only Member.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'member'}]})],
    }),
    defineField({name: 'notes', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'name', subtitle: 'kind'}},
})

/** Member: a person who belongs to an Owner, and may later log in to the Owners Portal. */
export const member = defineType({
  name: 'member',
  title: 'Member',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'email', type: 'email'}),
    defineField({name: 'phone', type: 'string'}),
  ],
  preview: {select: {title: 'name', subtitle: 'email'}},
})
