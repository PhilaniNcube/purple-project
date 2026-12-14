import type { Metadata } from "next";

import { QuizHero } from "@/components/quiz/hero";
import { QuizSection } from "@/components/quiz/quiz-section";
import { PageSchema } from "@/components/seo/page-schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gynaecological cancer quiz",
  description:
    "Test what you know about gynaecological cancer, HPV, screening and the signs worth checking in this quick seven-question quiz.",
  path: "/quiz",
  keywords: [
    "gynaecological cancer quiz",
    "HPV quiz",
    "cervical cancer awareness quiz",
    "women's health quiz South Africa",
  ],
});

export default function QuizPage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/quiz"
        name="Gynaecological cancer quiz"
        description="Seven quick questions about gynaecological cancer, HPV, screening and the signs worth checking."
        type="LearningResource"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Quiz", path: "/quiz" },
        ]}
        additional={{
          learningResourceType: "Quiz",
          educationalLevel: "General public",
          isAccessibleForFree: true,
          about: {
            "@type": "MedicalCondition",
            name: "Gynaecological cancer",
          },
        }}
      />

      <QuizHero />

      <QuizSection />
    </main>
  );
}
