import { cacheLife, cacheTag } from 'next/cache'
import type { Where } from 'payload'

import { getPayloadClient } from '@/lib/payload'
import type { Category, Resource } from '@/payload-types'

/**
 * Data-access layer for the public resources surfaces.
 *
 * Every function here is a Cache Function: it declares `'use cache'`, a
 * `cacheLife` profile and a `cacheTag`, so the Payload query runs once and its
 * serialisable result is reused across requests. Request-time values (like the
 * active category slug) are always passed in as arguments — Cache Functions
 * cannot read `searchParams` themselves, and doing so would pull the caller out
 * of the static shell.
 *
 * Tags are the hook for future on-demand invalidation: a Payload `afterChange`
 * hook (or server action) can call `revalidateTag('resources')` /
 * `updateTag('resources')` to drop the entry the moment content changes.
 */

/** How many resources the initiatives grid shows at once. */
export const INITIATIVES_RESOURCE_LIMIT = 6

/** How many related resources the article sidebar shows. */
export const RELATED_RESOURCE_LIMIT = 3

/** Upper bound on the candidate pool used to rank related resources. */
const RELATED_RESOURCE_POOL_LIMIT = 60

/**
 * All categories, alphabetically. Cached for hours because the taxonomy
 * changes rarely; served in the static shell so the filter tabs are part of
 * the first paint.
 */
export async function getResourceCategories(): Promise<Category[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('categories')

  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'categories',
    depth: 0,
    limit: 100,
    overrideAccess: false,
    sort: 'title',
  })

  return docs
}

/**
 * The latest published resources, newest first, optionally narrowed to a
 * single category slug. Cached for minutes so a freshly published resource
 * appears without a redeploy.
 */
export async function getLatestResources({
  categorySlug,
  limit = INITIATIVES_RESOURCE_LIMIT,
}: {
  categorySlug?: string
  limit?: number
} = {}): Promise<Resource[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('resources')

  const payload = await getPayloadClient()

  const where: Where = { _status: { equals: 'published' } }
  if (categorySlug) {
    where['categories.slug'] = { equals: categorySlug }
  }

  const { docs } = await payload.find({
    collection: 'resources',
    depth: 2,
    limit,
    overrideAccess: false,
    sort: '-publishDate',
    where,
  })

  return docs
}

/**
 * Published resources related to the one being read, ranked by shared
 * categories first, then matching resource type, then the collection's default
 * featured / newest order. The current resource is always excluded.
 */
export async function getRelatedResources({
  categoryIds = [],
  limit = RELATED_RESOURCE_LIMIT,
  resourceId,
  resourceType,
}: {
  categoryIds?: number[]
  limit?: number
  resourceId: number
  resourceType?: Resource['resourceType']
}): Promise<Resource[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('resources')

  const payload = await getPayloadClient()
  const categorySet = new Set(categoryIds)

  const { docs } = await payload.find({
    collection: 'resources',
    depth: 2,
    limit: RELATED_RESOURCE_POOL_LIMIT,
    overrideAccess: false,
    sort: '-featured,-publishDate',
    where: {
      _status: { equals: 'published' },
      id: { not_equals: resourceId },
    },
  })

  return docs
    .map((resource, index) => {
      const sharedCategories = (resource.categories ?? [])
        .map((category) =>
          typeof category === 'number' ? category : category?.id,
        )
        .filter((id): id is number => typeof id === 'number' && categorySet.has(id))
        .length
      const typeMatch =
        resourceType && resource.resourceType === resourceType ? 3 : 0

      return {
        index,
        resource,
        score: sharedCategories * 10 + typeMatch,
      }
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ resource }) => resource)
}

/**
 * Every published resource, used by the sitemap and `llms.txt`.
 *
 * The cap is high enough for the collection's expected size but still bounded,
 * so a runaway import cannot generate an unbounded sitemap. Cached for hours and
 * tagged alongside the public listing, so a CMS publish refreshes all three.
 */
export async function getAllPublishedResources(): Promise<Resource[]> {
  'use cache'
  cacheLife('hours')
  cacheTag('resources')

  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'resources',
    depth: 1,
    limit: 1000,
    overrideAccess: false,
    sort: '-publishDate',
    where: { _status: { equals: 'published' } },
  })

  return docs
}
