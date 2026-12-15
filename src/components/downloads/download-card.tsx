import Image from 'next/image'
import { Download as DownloadIcon, FileText } from 'lucide-react'
import { cn } from 'cn'

import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import {
  fileExtensionLabel,
  formatFileSize,
  labelForDownloadType,
} from '@/lib/download-format'
import { formatPublishDate } from '@/lib/resource-format'
import type { Category, Download, Media } from '@/payload-types'

const asMedia = (value: Media | number | null | undefined): Media | null =>
  typeof value === 'object' && value !== null ? value : null

const asCategory = (value: Category | number): Category | null =>
  typeof value === 'object' && value !== null ? value : null

/** A single downloadable document card on `/downloads`. */
export function DownloadCard({ item }: { item: Download }) {
  const file = asMedia(item.file)
  const cover = asMedia(item.coverImage)
  const coverUrl = cover?.sizes?.card?.url ?? cover?.url ?? null
  const categories = (item.categories ?? [])
    .map(asCategory)
    .filter((category): category is Category => category !== null)

  const ext = fileExtensionLabel(file)
  const size = formatFileSize(file?.filesize)
  const publishDate = formatPublishDate(item.publishDate)
  const typeLabel = labelForDownloadType(item.documentType)

  const metaParts = [
    coverUrl ? ext : null,
    size,
    item.pageCount
      ? `${item.pageCount} ${item.pageCount === 1 ? 'page' : 'pages'}`
      : null,
    item.language?.trim() || null,
    publishDate,
  ].filter((part): part is string => Boolean(part))

  return (
    <article className="flex flex-col overflow-clip rounded-none border border-border bg-card transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md">
      {coverUrl ? (
        <div className="relative aspect-[16/10] overflow-clip border-b border-border bg-lavender">
          <Image
            src={coverUrl}
            alt={cover?.alt ?? ''}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <Badge
            variant="default"
            className="absolute inset-bs-3 inset-is-3 font-heading tracking-[0.12em] uppercase"
          >
            {ext}
          </Badge>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 border-b border-brand-200 bg-lavender px-5 py-4">
          <span className="inline-flex items-center gap-2 font-heading text-[0.7rem] font-semibold tracking-[0.18em] text-brand-800 uppercase">
            <FileText aria-hidden className="size-4 shrink-0 text-primary" />
            {typeLabel}
          </span>
          <Badge
            variant="default"
            className="font-heading tracking-[0.12em] uppercase"
          >
            {ext}
          </Badge>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        {coverUrl ? (
          <p className="font-heading text-[0.7rem] font-semibold tracking-[0.18em] text-primary uppercase">
            {typeLabel}
          </p>
        ) : null}

        {categories.length > 0 ? (
          <ul
            className={cn(
              'flex flex-wrap gap-1.5',
              coverUrl ? 'mbs-2.5' : undefined,
            )}
          >
            {categories.map((category) => (
              <li key={category.id}>
                <Badge variant="secondary">{category.title}</Badge>
              </li>
            ))}
          </ul>
        ) : null}

        <h3
          className={cn(
            'font-heading text-lg leading-snug font-bold tracking-tight text-brand-950 break-words',
            coverUrl || categories.length > 0 ? 'mbs-3' : undefined,
          )}
        >
          {item.title}
        </h3>

        <p className="mbs-2 text-sm leading-relaxed text-muted-foreground break-words">
          {item.description}
        </p>

        {metaParts.length > 0 ? (
          <dl className="mbs-auto flex flex-wrap items-center gap-x-2.5 gap-y-1 pbs-5 text-xs text-muted-foreground tabular-nums">
            <dt className="sr-only">Document details</dt>
            {metaParts.map((part, index) => (
              <dd key={`${part}-${index}`} className="inline-flex items-center gap-2.5">
                {index > 0 ? (
                  <span aria-hidden className="text-border">
                    ·
                  </span>
                ) : null}
                <span>{part}</span>
              </dd>
            ))}
          </dl>
        ) : null}
      </div>

      <div className="border-t border-border bg-muted/40 px-5 py-4 sm:px-6">
        {file?.url ? (
          <a
            href={file.url}
            download={file.filename ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: 'brand', size: 'default' }),
              'w-full justify-center active:scale-[0.98]',
            )}
          >
            <DownloadIcon aria-hidden />
            <span>Download {ext}</span>
          </a>
        ) : (
          <p className="text-center text-xs text-muted-foreground">
            File temporarily unavailable
          </p>
        )}
      </div>
    </article>
  )
}
