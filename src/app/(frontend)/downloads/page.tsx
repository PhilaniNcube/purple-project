import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

import {
  DownloadsCatalog,
  DownloadsCatalogSkeleton,
} from '@/components/downloads/downloads-catalog'
import { Container, Section } from '@/components/ds'
import { PageHero } from '@/components/page-hero'
import { PageSchema } from '@/components/seo/page-schema'
import { Button } from '@/components/ui/button'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Downloads',
  description:
    'Downloadable PDFs, factsheets, posters, guides and toolkits on gynaecological cancer from Purple Project in South Africa.',
  path: '/downloads',
  keywords: [
    'gynaecological cancer downloads',
    'cervical cancer factsheet PDF',
    'HPV awareness poster South Africa',
    'Purple Project downloads',
  ],
})

type Args = {
  searchParams: Promise<{
    category?: string | string[]
    type?: string | string[]
  }>
}

export default function DownloadsPage({ searchParams }: Args) {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/downloads"
        name="Downloads"
        description="Downloadable PDFs, factsheets, posters, guides and toolkits on gynaecological cancer from Purple Project."
        type="CollectionPage"
        breadcrumb={[
          { name: 'Home', path: '/' },
          { name: 'Downloads', path: '/downloads' },
        ]}
      />

      <PageHero
        eyebrow="Downloads"
        title="Take the facts"
        accent="with you."
        description="Downloadable factsheets, posters, guides and toolkits on gynaecological cancer — ready to print, save or share in your school, clinic, workplace or community."
        tone="lavender"
      />

      <Suspense fallback={<DownloadsCatalogSkeleton />}>
        <DownloadsCatalog searchParams={searchParams} />
      </Suspense>

      <Section tone="lavender" padding="none">
        <Container size="wide" className="py-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-brand-900/75">
              Looking for articles, interviews and research summaries, or need
              printed packs for a school, clinic or community drive?
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="brand"
                size="cta"
                nativeButton={false}
                render={<Link href="/resources" />}
              >
                Browse resources
              </Button>
              <Button
                variant="brand-outline"
                size="cta"
                nativeButton={false}
                render={<Link href="/contact" />}
              >
                Request printed copies
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
