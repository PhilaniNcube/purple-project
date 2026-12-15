import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isAdminOrEditor } from '../access'
import { slugField } from '../fields/slug'
import { revalidatePublicCache } from '../lib/revalidate-cache'

/** Categories used to filter the public resources page. */
export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    description: 'Topics used to categorise and filter resources and downloads.',
  },
  access: {
    create: isAdminOrEditor,
    delete: isAdmin,
    read: anyone,
    update: isAdminOrEditor,
  },
  /**
   * A category rename or removal changes the filter tabs (`'categories'`),
   * the cached resources grid (`'resources'`), and the cached downloads grid
   * (`'downloads'`), which store populated category objects, so all three tags
   * are dropped.
   */
  hooks: {
    afterChange: [() => revalidatePublicCache('categories', 'resources', 'downloads')],
    afterDelete: [() => revalidatePublicCache('categories', 'resources', 'downloads')],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      index: true,
    },
    slugField('title'),
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description:
          'Optional. Shown beside the heading when this category is the active filter.',
      },
    },
  ],
}
