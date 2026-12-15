import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { cn } from "cn";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

import { Container, Display, Eyebrow, Section } from "@/components/ds";
import { CommentsSection } from "@/components/resources/comments-section";
import { EngagementBar } from "@/components/resources/engagement-bar";
import { RelatedResources } from "@/components/resources/related-resources";
import { PageSchema } from "@/components/seo/page-schema";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getEngagementCounts, hasVisitorLiked, readVisitorId } from "@/lib/engagement";
import { getPayloadClient } from "@/lib/payload";
import { getRelatedResources, RELATED_RESOURCE_LIMIT } from "@/lib/resources";
import { formatPublishDate, labelForResourceType } from "@/lib/resource-format";
import { absoluteUrl, articleSchema, pageMetadata } from "@/lib/seo";
import type { Category, Resource } from "@/payload-types";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

type Args = {
  params: Promise<{
    slug: string;
  }>;
};

async function findResource(slug: string, depth: number): Promise<Resource | undefined> {
  const payload = await getPayloadClient();

  const { docs } = await payload.find({
    collection: "resources",
    depth,
    limit: 1,
    overrideAccess: false,
    where: {
      slug: { equals: slug },
      _status: { equals: "published" },
    },
  });

  return docs[0];
}

function coverOf(resource: Resource) {
  return typeof resource.coverImage === "object" && resource.coverImage !== null
    ? resource.coverImage
    : null;
}

function coverUrlOf(resource: Resource): string | undefined {
  const cover = coverOf(resource);

  return cover?.sizes?.feature?.url ?? cover?.url ?? undefined;
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;
  const resource = await findResource(slug, 1);

  if (!resource) {
    return {
      title: "Resource not found",
      robots: { index: false, follow: false },
    };
  }

  const cover = coverOf(resource);
  const image = coverUrlOf(resource);

  return pageMetadata({
    title: resource.title,
    description: resource.seoDescription ?? resource.summary,
    path: `/resources/${resource.slug}`,
    type: "article",
    publishedTime: resource.publishDate ?? undefined,
    modifiedTime: resource.updatedAt,
    authors: ["Purple Project"],
    keywords: (resource.tags ?? [])
      .map((tag) => tag.label)
      .filter((label): label is string => Boolean(label)),
    ...(image
      ? {
          images: [
            {
              url: absoluteUrl(image),
              alt: cover?.alt ?? resource.title,
              width: cover?.sizes?.feature?.width ?? undefined,
              height: cover?.sizes?.feature?.height ?? undefined,
            },
          ],
        }
      : {}),
  });
}

const asCategory = (value: Category | number): Category | null =>
  typeof value === "object" && value !== null ? value : null;

export default async function ResourcePage({ params }: Args) {
  const { slug } = await params;
  const resource = await findResource(slug, 2);

  if (!resource) notFound();

  const cover = coverOf(resource);
  const coverUrl = cover?.sizes?.feature?.url ?? cover?.url ?? null;
  const file =
    typeof resource.file === "object" && resource.file !== null
      ? resource.file
      : null;
  const categories = (resource.categories ?? [])
    .map(asCategory)
    .filter((category): category is Category => category !== null);
  const tags = (resource.tags ?? []).filter((tag) => tag.label);
  const date = formatPublishDate(resource.publishDate);
  const hasAction = Boolean(file?.url || resource.externalUrl);

  // Per-visitor, so this read stays outside the cache. Engagement counts are
  // cached per resource and refreshed by the collection hooks.
  const visitorId = await readVisitorId();
  const [engagement, liked, relatedResources] = await Promise.all([
    getEngagementCounts(resource.id),
    hasVisitorLiked(resource.id, visitorId),
    getRelatedResources({
      categoryIds: categories.map((category) => category.id),
      limit: RELATED_RESOURCE_LIMIT,
      resourceId: resource.id,
      resourceType: resource.resourceType,
    }),
  ]);

  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path={`/resources/${resource.slug}`}
        name={resource.title}
        description={resource.seoDescription ?? resource.summary}
        datePublished={resource.publishDate ?? undefined}
        dateModified={resource.updatedAt}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          {
            name: resource.title,
            path: `/resources/${resource.slug}`,
          },
        ]}
        include={[
          articleSchema({
            path: `/resources/${resource.slug}`,
            headline: resource.title,
            description: resource.seoDescription ?? resource.summary,
            image: coverUrl ? absoluteUrl(coverUrl) : undefined,
            datePublished: resource.publishDate ?? undefined,
            dateModified: resource.updatedAt,
            section: categories[0]?.title,
            keywords: tags
              .map((tag) => tag.label)
              .filter((label): label is string => Boolean(label)),
          }),
        ]}
      />

      {/* Hero */}
      <Section
        tone="lavender"
        padding="none"
        className="pt-32 pb-16 sm:pt-40 sm:pb-20"
      >
        <Container size="wide">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 font-heading text-[0.7rem] font-semibold tracking-[0.16em] text-brand-700 uppercase transition-colors outline-none hover:text-brand-900 focus-visible:underline"
          >
            <ArrowLeft aria-hidden className="size-3.5" />
            All resources
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Eyebrow rule className="text-brand-700">
              {labelForResourceType(resource.resourceType)}
            </Eyebrow>

            {date ? (
              <time
                dateTime={resource.publishDate ?? undefined}
                className="font-heading text-[0.7rem] font-semibold tracking-[0.18em] text-brand-900/70 uppercase"
              >
                {date}
              </time>
            ) : null}

            {categories.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/resources?category=${category.slug}`}
                      className="outline-none focus-visible:underline"
                    >
                      <Badge
                        variant="outline"
                        className="border-brand-300 bg-transparent text-brand-900 hover:bg-white/60"
                      >
                        {category.title}
                      </Badge>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <Display as="h1" size="md" className="mt-5 max-w-5xl text-brand-950">
            {resource.title}
          </Display>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-brand-900/75 sm:text-lg">
            {resource.summary}
          </p>

          {hasAction ? (
            <div className="mt-9 flex flex-wrap gap-3">
              {file?.url ? (
                <a
                  href={file.url}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants({ variant: "brand", size: "cta" }))}
                >
                  <Download aria-hidden />
                  Download
                  {file.filename
                    ? ` ${file.filename.split(".").pop()?.toUpperCase()}`
                    : ""}
                </a>
              ) : null}
              {resource.externalUrl ? (
                <a
                  href={resource.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "brand-outline", size: "cta" }),
                  )}
                >
                  <ExternalLink aria-hidden />
                  Read the source
                </a>
              ) : null}
            </div>
          ) : null}
        </Container>
      </Section>

      {/* Article and related sidebar */}
      <Section
        tone="light"
        className={cn(coverUrl ? "pt-10 sm:pt-14" : undefined)}
      >
        <Container size="wide">
          {coverUrl ? (
            <figure className="mb-12 sm:mb-16">
              <div className="relative aspect-[16/9] overflow-hidden bg-lavender">
                <Image
                  src={coverUrl}
                  alt={cover?.alt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1184px, 100vw"
                  className="object-cover"
                />
              </div>
              {cover?.caption ? (
                <figcaption className="mt-3 text-xs text-muted-foreground">
                  {cover.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-16 xl:grid-cols-[minmax(0,1fr)_21rem]">
            <div className="min-w-0 max-w-3xl">
              {resource.body ? (
                <div className="rich-text">
                  <RichText data={resource.body} />
                </div>
              ) : null}

              {tags.length > 0 ? (
                <ul
                  aria-label="Tags"
                  className="mt-12 flex flex-wrap gap-2 border-t border-border pt-6"
                >
                  {tags.map((tag) => (
                    <li key={tag.id ?? tag.label}>
                      <Badge variant="secondary">{tag.label}</Badge>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-12 border-t border-border pt-8">
                <EngagementBar
                  resourceId={resource.id}
                  resourceTitle={resource.title}
                  resourcePath={`/resources/${resource.slug}`}
                  likeCount={engagement.likes}
                  commentCount={engagement.comments}
                  liked={liked}
                />
              </div>
            </div>

            <RelatedResources resources={relatedResources} />
          </div>

          <div className="mt-16 max-w-3xl">
            <CommentsSection resourceId={resource.id} />
          </div>
        </Container>
      </Section>
    </main>
  );
}
