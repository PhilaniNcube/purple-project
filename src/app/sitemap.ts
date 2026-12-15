import type { MetadataRoute } from "next";

import { getAllPublishedResources } from "@/lib/resources";
import { SITE_URL } from "@/lib/seo";
import type { Resource } from "@/payload-types";

/**
 * The public sitemap.
 *
 * Static marketing routes live here; resource detail pages are appended from
 * Payload so a newly published article is discoverable without a code change.
 * `/preview` is deliberately absent — it is an internal review screen and is
 * also disallowed in `robots.ts`.
 */
const STATIC_ROUTES: MetadataRoute.Sitemap = [
  {
    url: `${SITE_URL}/`,
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    url: `${SITE_URL}/get-the-facts`,
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/our-story`,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/resources`,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/downloads`,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/donate`,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/get-involved`,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/faqs`,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/contact`,
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/volunteer`,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/partner-with-us`,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/share-your-story`,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    url: `${SITE_URL}/quiz`,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    url: `${SITE_URL}/survivor-stories`,
    changeFrequency: "monthly",
    priority: 0.5,
  },
  {
    url: `${SITE_URL}/partners`,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    url: `${SITE_URL}/privacy-policy`,
    changeFrequency: "yearly",
    priority: 0.2,
  },
  {
    url: `${SITE_URL}/terms-of-use`,
    changeFrequency: "yearly",
    priority: 0.2,
  },
  {
    url: `${SITE_URL}/cookie-policy`,
    changeFrequency: "yearly",
    priority: 0.2,
  },
];

function coverImageUrl(resource: Resource): string | undefined {
  const cover = resource.coverImage;

  if (typeof cover !== "object" || cover === null) return undefined;

  return cover.sizes?.feature?.url ?? cover.url ?? undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let resources: Resource[] = [];

  try {
    resources = await getAllPublishedResources();
  } catch (error) {
    // A database outage should not take the sitemap down with it: the static
    // routes are still valid, and the resources reappear on the next build or
    // cache refresh.
    console.error("[sitemap] Could not load resources", error);
  }

  const resourceRoutes: MetadataRoute.Sitemap = resources
    .filter((resource) => Boolean(resource.slug))
    .map((resource) => {
      const image = coverImageUrl(resource);

      return {
        url: `${SITE_URL}/resources/${resource.slug}`,
        lastModified: resource.updatedAt || resource.publishDate || undefined,
        changeFrequency: "monthly",
        priority: 0.6,
        ...(image ? { images: [image] } : {}),
      };
    });

  return [...STATIC_ROUTES, ...resourceRoutes];
}
