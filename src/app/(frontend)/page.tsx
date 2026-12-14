
import { Hero } from "@/components/hero";
import { JoinUs } from "@/components/join-us";
import { KnowTheFacts } from "@/components/know-the-facts";
import { NoShame } from "@/components/no-shame";
import { PageSchema } from "@/components/seo/page-schema";
import { ShareTheKnowledge } from "@/components/share-the-knowledge";
import { ShiningALight } from "@/components/shining-a-light";
import { StraightFrom } from "@/components/straight-from";
import { TheNumbers } from "@/components/the-numbers";
import {
  pageMetadata,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gynaecological cancer awareness",
  absoluteTitle:
    "Purple Project | Gynaecological Cancer Awareness in South Africa",
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: SITE_KEYWORDS,
});

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function DesignSystemPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/"
        name="Purple Project — breaking the silence around gynaecological cancer"
        description={SITE_DESCRIPTION}
      />

      <Hero />

      <NoShame />

      <ShiningALight />

      <StraightFrom />

      <TheNumbers />

      <ShareTheKnowledge />

      <KnowTheFacts />

    

      <JoinUs />
    </main>
  );
}
