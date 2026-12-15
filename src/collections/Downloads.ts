import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor, publishedOrStaff } from '../access'
import { slugField } from '../fields/slug'
import { downloadTypeOptions } from '../lib/download-types'
import { revalidatePublicCache } from '../lib/revalidate-cache'

/**
 * Downloadable documents managed in Payload CMS: PDFs, factsheets, guides,
 * posters, toolkits and forms published on the public `/downloads` page.
 *
 * Drafts are enabled so editors can prepare a document and publish it when
 * ready — anonymous visitors only ever see published documents.
 */
export const Downloads: CollectionConfig = {
  slug: 'downloads',
  labels: {
    singular: 'Download',
    plural: 'Downloads',
  },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'documentType', 'publishDate', '_status', 'updatedAt'],
    description: 'Downloadable PDFs, factsheets, posters, guides and toolkits shown on /downloads.',
  },
  access: {
    create: isAdminOrEditor,
    delete: isAdmin,
    read: publishedOrStaff,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [() => revalidatePublicCache('downloads')],
    afterDelete: [() => revalidatePublicCache('downloads')],
  },
  versions: {
    drafts: {
      autosave: false,
    },
    maxPerDoc: 20,
  },
  defaultSort: '-publishDate',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      maxLength: 320,
      admin: {
        description: 'One or two sentences explaining what is inside the document.',
      },
    },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'The downloadable file — e.g. a PDF factsheet, brochure, poster or toolkit.',
      },
    },
    {
      name: 'documentType',
      type: 'select',
      required: true,
      defaultValue: 'factsheet',
      options: [...downloadTypeOptions],
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        description: 'Used to filter the downloads page.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'image/' },
      },
      admin: {
        description: 'Optional preview image or cover thumbnail shown on the card.',
      },
    },
    {
      name: 'language',
      type: 'text',
      admin: {
        description: 'Optional, e.g. English, isiXhosa, Afrikaans.',
      },
    },
    {
      name: 'pageCount',
      type: 'number',
      min: 1,
      admin: {
        position: 'sidebar',
        description: 'Optional page count shown alongside the file size.',
      },
    },
    slugField('title'),
    {
      name: 'publishDate',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Featured downloads appear first on /downloads.',
      },
    },
  ],
}
