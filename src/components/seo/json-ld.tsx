import { serializeJsonLd } from "@/lib/seo";

/**
 * Renders a JSON-LD graph as a native `<script>` tag.
 *
 * This is deliberately not `next/script`: structured data is not executable
 * code, so the framework's loading strategy would only add overhead. The
 * payload is serialised through `serializeJsonLd`, which escapes `<`.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
