import type { Metadata } from "next";
import { ColourPurple } from "@/components/get-the-facts/colour-purple";
import { FiveCancers } from "@/components/get-the-facts/five-cancers";
import { FactsHero } from "@/components/get-the-facts/hero";
import { PalliativeCare } from "@/components/get-the-facts/palliative-care";
import { Prevention } from "@/components/get-the-facts/prevention";
import { Signs } from "@/components/get-the-facts/signs";
import { TheGoal } from "@/components/get-the-facts/the-goal";

import { JoinUs } from "@/components/our-story/speak-up";
import { PageSchema } from "@/components/seo/page-schema";
import {
  FOUNDER_ID,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gynaecological cancer facts",
  description:
    "Know the signs of the five gynaecological cancers, understand your risk and learn how HPV vaccination and screening can protect you.",
  path: "/get-the-facts",
  keywords: [
    "gynaecological cancer symptoms",
    "cervical cancer signs",
    "ovarian cancer symptoms",
    "HPV vaccine South Africa",
    "cervical cancer screening",
    "five gynaecological cancers",
  ],
});

const CONDITIONS = [
  {
    "@type": "MedicalCondition",
    name: "Cervical cancer",
    alternateName: "Cancer of the cervix",
  },
  {
    "@type": "MedicalCondition",
    name: "Ovarian cancer",
  },
  {
    "@type": "MedicalCondition",
    name: "Uterine cancer",
    alternateName: "Endometrial cancer",
  },
  {
    "@type": "MedicalCondition",
    name: "Vaginal cancer",
  },
  {
    "@type": "MedicalCondition",
    name: "Vulval cancer",
    alternateName: "Vulvar cancer",
  },
];

export default function GetTheFactsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/get-the-facts"
        name="Get the facts about gynaecological cancer"
        description="Plain-language information on the five gynaecological cancers, risk factors, HPV vaccination, screening, symptoms and palliative care in South Africa."
        type="MedicalWebPage"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Get the facts", path: "/get-the-facts" },
        ]}
        additional={{
          about: CONDITIONS,
          audience: {
            "@type": "MedicalAudience",
            audienceType: "Patient",
          },
          specialty: {
            "@type": "MedicalSpecialty",
            name: "Gynecologic oncology",
          },
          reviewedBy: { "@id": FOUNDER_ID },
          isAccessibleForFree: true,
        }}
      />

      <FactsHero />
      <FiveCancers />
      <ColourPurple />
      <Prevention />
      <Signs />
      <PalliativeCare />
      <TheGoal />
      <JoinUs />
    </main>
  );
}
