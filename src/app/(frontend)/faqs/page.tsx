import type { Metadata } from "next";

import { FaqsHero } from "@/components/faqs/hero";
import { FAQS, FaqQuestions } from "@/components/faqs/questions";
import { JoinUs } from "@/components/join-us";
import { PageSchema } from "@/components/seo/page-schema";
import { faqMainEntity, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently asked questions",
  description:
    "What Purple Project is, which cancers we focus on, donating items, our work in schools and how businesses can help.",
  path: "/faqs",
  keywords: [
    "Purple Project FAQ",
    "gynaecological cancer questions",
    "HPV vaccine questions South Africa",
    "donate sanitary products cancer",
  ],
});

export default function FaqsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/faqs"
        name="Frequently asked questions"
        description="Common questions about Purple Project, the five gynaecological cancers and how to help."
        type="FAQPage"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ]}
        additional={{
          mainEntity: faqMainEntity(
            FAQS.map(({ question, schemaAnswer }) => ({
              question,
              answer: schemaAnswer,
            })),
          ),
        }}
      />

      <FaqsHero />

      <FaqQuestions />

      <JoinUs />
    </main>
  );
}
