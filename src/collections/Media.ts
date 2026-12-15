import path from 'path'
import { fileURLToPath } from 'url'
import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isAdminOrEditor } from '../access'
import { revalidatePublicCache } from '../lib/revalidate-cache'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Shared media library: cover images for resources and downloadable documents
 * (PDFs, factsheets, guides, posters, toolkits and spreadsheets).
 *
 * Files are written to disk for now. Once the Cloudflare R2 credentials are
 * present the S3 storage plugin (see `payload.config.ts`) takes over
 * automatically and these uploads are served from R2 instead.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
  },
  access: {
    create: isAdminOrEditor,
    delete: isAdmin,
    read: anyone,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [() => revalidatePublicCache('resources', 'downloads')],
    afterDelete: [() => revalidatePublicCache('resources', 'downloads')],
  },
  upload: {
    staticDir: path.resolve(dirname, '../../media'),
    mimeTypes: [
      'image/*',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/zip',
      'text/csv',
    ],
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 768, height: 512, position: 'centre' },
      { name: 'feature', width: 1600, position: 'centre' },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: {
        description: 'Describe the image for screen readers. Not needed for PDFs or other documents.',
      },
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}
