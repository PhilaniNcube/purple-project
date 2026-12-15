import Link from 'next/link'
import { cn } from 'cn'

import { DownloadCard } from '@/components/downloads/download-card'
import { Container, Section } from '@/components/ds'
import {
  downloadTypeOptions,
  type DownloadType,
} from '@/lib/download-types'
import { getPublishedDownloads } from '@/lib/downloads'
import { getResourceCategories } from '@/lib/resources'

type DownloadsSearchParams = {
  category?: string | string[]
  type?: string | string[]
}

function firstParam(value?: string | string[]): string | undefined {
  if (typeof value === 'string') return value.length > 0 ? value : undefined
  if (Array.isArray(value) && value.length > 0) {
    return value[0].length > 0 ? value[0] : undefined
  }
  return undefined
}

/** Builds a `/downloads` URL, omitting blank filters. */
function downloadsHref({
  category,
  type,
}: {
  category?: null | string
  type?: null | string
}): string {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (type) params.set('type', type)
  const query = params.toString()
  return query ? `/downloads?${query}` : '/downloads'
}

function FilterChip({
  active,
  children,
  href,
}: {
  active: boolean
  children: React.ReactNode
  href: string
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'inline-flex items-center rounded-none border px-3 py-1.5 font-heading text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground',
      )}
    >
      {children}
    </Link>
  )
}

export async function DownloadsCatalog({
  searchParams,
}: {
  searchParams: Promise<DownloadsSearchParams>
}) {
  const resolved = await searchParams
  const activeCategorySlug = firstParam(resolved.category)
  const typeParam = firstParam(resolved.type)
  const activeType: DownloadType | undefined = downloadTypeOptions.find(
    (option) => option.value === typeParam,
  )?.value

  const [categories, downloads] = await Promise.all([
    getResourceCategories(),
    getPublishedDownloads({
      categorySlug: activeCategorySlug,
      documentType: activeType,
    }),
  ])

  const hasFilters = Boolean(activeCategorySlug || activeType)

  return (
    <>
      {/* Filters */}
      <Section
        id="downloads"
        padding="none"
        tone="muted"
        className="border-y border-border py-5"
      >
        <Container size="wide" className="flex flex-col gap-4">
          {categories.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-heading text-[0.7rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
                Category
              </span>
              <div className="flex flex-wrap gap-2">
                <FilterChip
                  active={!activeCategorySlug}
                  href={downloadsHref({ type: activeType })}
                >
                  All
                </FilterChip>
                {categories.map((category) => (
                  <FilterChip
                    key={category.id}
                    active={category.slug === activeCategorySlug}
                    href={downloadsHref({
                      category: category.slug,
                      type: activeType,
                    })}
                  >
                    {category.title}
                  </FilterChip>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-heading text-[0.7rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
              Format
            </span>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                active={!activeType}
                href={downloadsHref({ category: activeCategorySlug })}
              >
                All
              </FilterChip>
              {downloadTypeOptions.map((option) => (
                <FilterChip
                  key={option.value}
                  active={option.value === activeType}
                  href={downloadsHref({
                    category: activeCategorySlug,
                    type: option.value,
                  })}
                >
                  {option.label}
                </FilterChip>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Results */}
      <Section tone="light">
        <Container size="wide">
          <p className="mbe-8 text-sm text-muted-foreground tabular-nums">
            {downloads.length}{' '}
            {downloads.length === 1 ? 'download' : 'downloads'}
            {hasFilters ? ' match your filters' : ''}.
          </p>

          {downloads.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-6">
              {downloads.map((item) => (
                <DownloadCard key={item.id} item={item} />
              ))}
            </div>
          ) : hasFilters ? (
            <div className="border border-dashed border-border bg-muted/40 px-6 py-20 text-center">
              <p className="font-heading text-lg font-bold text-foreground">
                No matching downloads
              </p>
              <p className="mx-auto mbs-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                No published downloads match these filters. Try a different
                category or format.
              </p>
              <Link
                href="/downloads"
                scroll={false}
                className="mbs-6 inline-flex items-center rounded-none border border-primary/35 px-4 py-2 font-heading text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Clear filters
              </Link>
            </div>
          ) : (
            <div className="border border-dashed border-border bg-muted/40 px-6 py-20 text-center">
              <p className="font-heading text-lg font-bold text-foreground">
                Downloads coming soon
              </p>
              <p className="mx-auto mbs-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Our downloadable factsheets, posters and guides are being
                prepared. In the meantime, browse our articles and guides.
              </p>
              <Link
                href="/resources"
                className="mbs-6 inline-flex items-center rounded-none border border-primary/35 px-4 py-2 font-heading text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Browse resources
              </Link>
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}

/** Static placeholder shown while the filter bar and downloads grid resolve. */
export function DownloadsCatalogSkeleton() {
  return (
    <div aria-hidden>
      <Section
        padding="none"
        tone="muted"
        className="border-y border-border py-5"
      >
        <Container size="wide" className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index} className="h-7 w-20 bg-background" />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <span key={index} className="h-7 w-20 bg-background" />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container size="wide">
          <div className="mbe-8 h-4 w-32 bg-muted" />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col border border-border bg-card"
              >
                <div className="h-14 border-b border-border bg-lavender/60" />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="h-5 w-3/4 bg-muted" />
                  <div className="h-3.5 w-full bg-muted" />
                  <div className="h-3.5 w-5/6 bg-muted" />
                  <div className="mbs-4 h-3 w-1/2 bg-muted" />
                </div>
                <div className="border-t border-border bg-muted/40 p-5">
                  <div className="h-8 w-full bg-muted" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  )
}
