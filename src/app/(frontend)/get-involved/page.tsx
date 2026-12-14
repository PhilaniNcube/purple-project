import type { Metadata } from "next";

import { Collaboration } from "@/components/get-involved/collaboration";
import { Give } from "@/components/get-involved/give";
import { InvolvedHero } from "@/components/get-involved/hero";
import { UseYourVoice } from "@/components/get-involved/use-your-voice";
import { WaysToStart } from "@/components/get-involved/ways-to-start";
import { YourStory } from "@/components/get-involved/your-story";
import { JoinUs } from "@/components/join-us";
import { PageSchema } from "@/components/seo/page-schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Get involved",
  description:
    "Give, volunteer, partner or share your story. There is a place for you in the Purple Project movement against gynaecological cancer.",
  path: "/get-involved",
  keywords: [
    "gynaecological cancer volunteer South Africa",
    "cancer awareness volunteering",
    "support Purple Project",
  ],
});

export default function GetInvolvedPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/get-involved"
        name="Get involved with Purple Project"
        description="Give, volunteer, partner or share your story — there is a place for you in the movement."
        type="CollectionPage"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Get involved", path: "/get-involved" },
        ]}
      />

      <InvolvedHero />

      <WaysToStart />

      <Give />

      <UseYourVoice />

      <Collaboration />

      <YourStory />

      <JoinUs />
    </main>
  );
}
