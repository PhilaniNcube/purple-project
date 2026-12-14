import { JoinUs } from "@/components/join-us";
import { OurStoryFounder } from "@/components/our-story/founder";
import { OurStoryHero } from "@/components/our-story/hero";
import Initiatives from "@/components/our-story/initiatives";
import { OurStoryReason } from "@/components/our-story/reason";
import { OurStoryStronger } from "@/components/our-story/stronger";
import { PageSchema } from "@/components/seo/page-schema";
import { FOUNDER_ID, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our story",
  description:
    "Meet the people and the reason behind Purple Project, a South African movement founded in 2022 to break the silence around gynaecological cancer.",
  path: "/our-story",
  keywords: [
    "Purple Project founder",
    "Dr Melissa Pietersen",
    "gynaecological cancer non-profit South Africa",
  ],
});

export default function OurStoryPage({
  searchParams,
}: Pick<PageProps<"/our-story">, "searchParams">) {
  return (
    <main className="flex flex-1 flex-col">
      <PageSchema
        path="/our-story"
        name="Our story"
        description="The reason Purple Project exists, the people behind it and the founder, Dr Melissa Pietersen."
        type="AboutPage"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Our story", path: "/our-story" },
        ]}
        additional={{ mainEntity: { "@id": FOUNDER_ID } }}
      />

      <OurStoryHero />
      <OurStoryFounder />
      <OurStoryReason />
      <OurStoryStronger />
      <Initiatives searchParams={searchParams} />
      <JoinUs />
    </main>
  );
}
