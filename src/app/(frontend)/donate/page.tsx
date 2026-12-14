import type { Metadata } from "next";

import { DonateHero } from "@/components/donate/hero";
import { PledgeForm } from "@/components/donate/pledge-form";
import { TwoWaysToGive } from "@/components/donate/two-ways-to-give";
import { WhereSupportGoes } from "@/components/donate/where-support-goes";
import { JoinUs } from "@/components/join-us";
import { PageSchema } from "@/components/seo/page-schema";
import { ORGANIZATION_ID, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Donate",
  description:
    "Donate money or sanitary and toiletry items to support women through cancer treatment and help more women recognise the signs sooner.",
  path: "/donate",
  keywords: [
    "donate cancer charity South Africa",
    "gynaecological cancer donation",
    "dignity packs South Africa",
    "sanitary products donation",
  ],
});

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function DonatePage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/donate"
        name="Donate to Purple Project"
        description="Give money or in-kind items to support women through cancer treatment and earlier detection."
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Donate", path: "/donate" },
        ]}
        additional={{
          potentialAction: {
            "@type": "DonateAction",
            "@id": `${SITE_URL}/donate#donate-action`,
            name: "Donate to Purple Project",
            recipient: { "@id": ORGANIZATION_ID },
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${SITE_URL}/donate`,
              actionPlatform: "https://schema.org/DesktopWebPlatform",
            },
          },
        }}
      />

      <DonateHero />

      <TwoWaysToGive />

      <WhereSupportGoes />

      <PledgeForm />

      <JoinUs />
    </main>
  );
}
