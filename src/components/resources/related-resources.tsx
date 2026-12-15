import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ds";
import { formatPublishDate, labelForResourceType } from "@/lib/resource-format";
import type { Category, Resource } from "@/payload-types";

const asCategory = (value: Category | number): Category | null =>
  typeof value === "object" && value !== null ? value : null;

/**
 * The article sidebar: up to three related resources ranked by the cached data
 * layer, shown as compact cards that reuse the listing's cover treatment.
 */
export function RelatedResources({ resources }: { resources: Resource[] }) {
  if (resources.length === 0) return null;

  return (
    <aside
      aria-labelledby="related-resources-heading"
      className="lg:sticky lg:top-28"
    >
      <div className="bg-lavender p-5 sm:p-6">
        <Eyebrow rule className="text-brand-700">
          Keep reading
        </Eyebrow>

        <h2
          id="related-resources-heading"
          className="mt-4 flex flex-col items-start"
        >
          <span className="font-heading text-display-xs text-brand-950 uppercase">
            Related
          </span>
          <span className="font-display text-script-sm text-brand-700 italic">
            resources
          </span>
        </h2>

        <ul className="mt-7 flex flex-col gap-4">
          {resources.slice(0, 3).map((resource) => {
            const cover =
              typeof resource.coverImage === "object" &&
              resource.coverImage !== null
                ? resource.coverImage
                : null;
            const coverUrl = cover?.sizes?.card?.url ?? cover?.url ?? null;
            const date = formatPublishDate(resource.publishDate);
            const categories = (resource.categories ?? [])
              .map(asCategory)
              .filter((category): category is Category => category !== null);
            const href = `/resources/${resource.slug}`;

            return (
              <li key={resource.id}>
                <article className="group relative flex gap-4 border border-brand-200 bg-white p-3 transition-colors duration-300 hover:border-brand-400">
                  <div className="relative aspect-square w-24 shrink-0 overflow-hidden bg-brand-100 sm:w-28">
                    {coverUrl ? (
                      <Image
                        src={coverUrl}
                        alt={cover?.alt ?? ""}
                        fill
                        sizes="7rem"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center bg-brand-gradient px-1 text-center font-heading text-[0.55rem] leading-tight tracking-[0.14em] text-white/60 uppercase">
                        Purple Project
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 py-0.5">
                    <p className="font-heading text-[0.6rem] font-semibold tracking-[0.16em] text-brand-700 uppercase">
                      {labelForResourceType(resource.resourceType)}
                    </p>

                    <h3 className="mt-1.5 line-clamp-3 font-heading text-sm leading-snug font-bold text-brand-950">
                      <Link
                        href={href}
                        className="outline-none after:absolute after:inset-0 focus-visible:underline"
                      >
                        {resource.title}
                      </Link>
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.65rem] text-muted-foreground">
                      {categories.length > 0 ? (
                        <span className="truncate">
                          {categories[0].title}
                        </span>
                      ) : null}
                      {categories.length > 0 && date ? (
                        <span aria-hidden>·</span>
                      ) : null}
                      {date ? (
                        <time dateTime={resource.publishDate ?? undefined}>
                          {date}
                        </time>
                      ) : null}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <Link
          href="/resources"
          className="mt-7 inline-flex items-center gap-2 font-heading text-[0.7rem] font-semibold tracking-[0.16em] text-brand-800 uppercase underline-offset-4 transition-colors outline-none hover:text-brand-600 hover:underline focus-visible:underline"
        >
          Browse all resources
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </div>
    </aside>
  );
}
