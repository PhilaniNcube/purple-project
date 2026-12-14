import type { Metadata } from "next";

import { ContactFormSection } from "@/components/contact/contact-form";
import { GettingInTouch } from "@/components/contact/getting-in-touch";
import { ContactHero } from "@/components/contact/hero";
import { NoOneFightsAlone } from "@/components/contact/no-one-fights-alone";
import { PageSchema } from "@/components/seo/page-schema";
import { ORGANIZATION_ID, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Purple Project about gynaecological cancer support, HPV, schools, partnerships or media. No question is too awkward.",
  path: "/contact",
  keywords: [
    "contact Purple Project",
    "gynaecological cancer support South Africa",
    "cancer awareness partnership contact",
  ],
});

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/contact"
        name="Contact Purple Project"
        description="Reach the Purple Project team about support, schools, partnerships, media or anything you have been afraid to ask."
        type="ContactPage"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        additional={{ mainEntity: { "@id": ORGANIZATION_ID } }}
      />

      <ContactHero />

      <GettingInTouch />

      <ContactFormSection />

      <NoOneFightsAlone />
    </main>
  );
}
