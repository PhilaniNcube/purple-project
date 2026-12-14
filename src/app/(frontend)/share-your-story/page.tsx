import type { Metadata } from "next";

import { PageSchema } from "@/components/seo/page-schema";
import { ShareStoryFormSection } from "@/components/share-your-story/form-section";
import { ShareStoryHero } from "@/components/share-your-story/hero";
import { SupportNote } from "@/components/share-your-story/support-note";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Share your story",
  description:
    "Share your experience of gynaecological cancer, caregiving or loss. You choose whether your name is used.",
  path: "/share-your-story",
  keywords: [
    "share cancer story South Africa",
    "gynaecological cancer stories",
    "cancer caregiver story",
  ],
});

export default function ShareYourStoryPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/share-your-story"
        name="Share your story"
        description="Share your experience of gynaecological cancer, caregiving or loss. You choose whether your name is used."
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Get involved", path: "/get-involved" },
          { name: "Share your story", path: "/share-your-story" },
        ]}
      />

      <ShareStoryHero />

      <ShareStoryFormSection />

      <SupportNote />
    </main>
  );
}
