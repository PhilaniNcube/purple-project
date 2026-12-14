import type { Metadata } from "next";

import { PartnerEnquiry } from "@/components/partner-with-us/enquiry";
import { PartnerHero } from "@/components/partner-with-us/hero";
import { Relate } from "@/components/partner-with-us/relate";
import { WaysToPartner } from "@/components/partner-with-us/ways-to-partner";
import { PageSchema } from "@/components/seo/page-schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Partner with us",
  description:
    "Partner with Purple Project through financial support, in-kind gifts, campaign support or community outreach in South Africa.",
  path: "/partner-with-us",
  keywords: [
    "corporate partnership cancer charity South Africa",
    "CSI gynaecological cancer",
    "sponsor cancer awareness",
  ],
});

export default function PartnerWithUsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/partner-with-us"
        name="Partner with Purple Project"
        description="Financial support, in-kind gifts, campaign support or community outreach."
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Get involved", path: "/get-involved" },
          { name: "Partner with us", path: "/partner-with-us" },
        ]}
      />

      <PartnerHero />

      <WaysToPartner />

      <Relate />

      <PartnerEnquiry />
    </main>
  );
}
