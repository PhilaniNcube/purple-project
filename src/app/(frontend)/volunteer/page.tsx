import type { Metadata } from "next";

import { PageSchema } from "@/components/seo/page-schema";
import { VolunteerHero } from "@/components/volunteer/hero";
import { VolunteerSignUp } from "@/components/volunteer/sign-up";
import { WaysToHelp } from "@/components/volunteer/ways-to-help";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Volunteer",
  description:
    "Volunteer with Purple Project: share what you know, join events, pack dignity packs or start a conversation. No medical background needed.",
  path: "/volunteer",
  keywords: [
    "volunteer cancer awareness South Africa",
    "volunteer gynaecological cancer",
    "Purple Project volunteer",
  ],
});

export default function VolunteerPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/volunteer"
        name="Volunteer with Purple Project"
        description="Share what you know, join events, pack dignity packs or start a conversation. No medical background needed."
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Get involved", path: "/get-involved" },
          { name: "Volunteer", path: "/volunteer" },
        ]}
      />

      <VolunteerHero />

      <WaysToHelp />

      <VolunteerSignUp />
    </main>
  );
}
