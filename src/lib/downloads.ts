import { cacheLife, cacheTag } from 'next/cache'
import type { Where } from 'payload'

import type { DownloadType } from '@/lib/download-types'
import { getPayloadClient } from '@/lib/payload'
import { getResourceCategories } from '@/lib/resources'
import type { Download } from '@/payload-types'

/**
 * Data-access layer for the public `/downloads` surface.
 *
 * Every function here is a Cache Function (`'use cache'`) tagged with
 * `'downloads'`. Collection hooks on `Downloads`, `Categories` and `Media` drop
 * that tag whenever content changes so updates appear immediately without a
 * redeploy.
 */

/**
 * Published downloads, featured and newest first, optionally filtered by
 * category slug and document type.
 */
export async function getPublishedDownloads({
  categorySlug,
  documentType,
}: {
  categorySlug?: string
  documentType?: DownloadType
} = {}): Promise<Download[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('downloads')

  const where: Where = { _status: { equals: 'published' } }

  if (categorySlug) {
    const categories = await getResourceCategories()
    const activeCategory = categories.find(
      (category) => category.slug === categorySlug,
    )

    // Unknown category slug — return empty rather than silently ignoring the filter.
    if (!activeCategory) {
      return []
    }

    where.categories = { in: [activeCategory.id] }
  }

  if (documentType) {
    where.documentType = { equals: documentType }
  }

  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'downloads',
    depth: 2,
    limit: 100,
    overrideAccess: false,
    sort: '-featured,-publishDate',
    where,
  })

  return docs
}

/**
 * Every published download, used by `llms.txt` and site-wide discovery.
 */
export async function getAllPublishedDownloads(): Promise<Download[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('downloads')

  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'downloads',
    depth: 1,
    limit: 1000,
    overrideAccess: false,
    sort: '-featured,-publishDate',
    where: { _status: { equals: 'published' } },
  })

  return docs
}
