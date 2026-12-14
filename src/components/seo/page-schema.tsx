import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbSchema,
  webPageSchema,
  type BreadcrumbItem,
} from "@/lib/seo";

type PageSchemaProps = {
  path: string;
  name: string;
  description: string;
  /** Schema.org page type, e.g. `AboutPage`, `MedicalWebPage`, `FAQPage`. */
  type?: string;
  breadcrumb?: BreadcrumbItem[];
  datePublished?: string;
  dateModified?: string;
  /** Extra properties merged into the page node. */
  additional?: Record<string, unknown>;
  /** Additional nodes for this page, such as an `Article` or `ItemList`. */
  include?: Record<string, unknown>[];
};

/**
 * Per-page structured data. The `Organization` and `WebSite` nodes are emitted
 * once in the root layout, so pages only need to describe themselves and their
 * place in the hierarchy.
 */
export function PageSchema({
  path,
  name,
  description,
  type,
  breadcrumb,
  datePublished,
  dateModified,
  additional,
  include,
}: PageSchemaProps) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          webPageSchema({
            path,
            name,
            description,
            type,
            datePublished,
            dateModified,
            additional,
          }),
          ...(breadcrumb ? [breadcrumbSchema(breadcrumb)] : []),
          ...(include ?? []),
        ],
      }}
    />
  );
}
