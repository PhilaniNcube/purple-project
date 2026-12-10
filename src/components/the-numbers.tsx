import Link from "next/link";

import { Container, Section } from "@/components/ds";
import { StatCard, type Stat } from "@/components/the-numbers-card";
import { Button } from "@/components/ui/button";

/**
 * "The numbers"
 *
 * A quiet statistics band. The headline is set as an oversized, low-contrast
 * watermark (heavy sans + italic serif, in a pale lavender) sitting behind a
 * row of five figures.
 *
 * Each figure is a two-sided card (see `the-numbers-card.tsx`). The front sets
 * the figure as the brand's two-voice lockup — a heavy display number with an
 * italic serif accent — and revealing the reverse shows the description.
 *
 * A pointer device turns the card 180° about the vertical hinge on hover, with
 * a `perspective` on the card so it reads as an object rotating in space. Touch
 * screens have no hover, so there the front is a sticker: its bottom-right
 * corner is already peeled back, and a tap peels the whole front away to expose
 * the description underneath. Motion is progressive: under
 * `prefers-reduced-motion` the card never turns or peels and the description
 * simply cross-fades in, so the copy stays reachable without any movement.
 */

const STATS: Stat[] = [
  {
    value: "3.6",
    accent: "million+",
    label: "Girls vaccinated against HPV since 2014.",
    icon: { src: "/images/vaccination.svg", width: 56, height: 56 },
  },
  {
    value: "800k",
    accent: "women",
    label: "Women screened for cervical cancer every year.",
    icon: { src: "/images/screening.svg", width: 56, height: 56 },
  },
  {
    value: "33%",
    accent: "of countries",
    label:
      "Only 33 percent of countries have implemented vaccination programmes.",
    icon: { src: "/images/targets.svg", width: 56, height: 56 },
  },
  {
    value: "2030",
    accent: "target",
    label:
      "WHO’s elimination goal: 90% vaccinated, 70% screened and 90% treated.",
    icon: { src: "/images/calendar-2030.svg", width: 56, height: 56 },
  },
  {
    value: "1",
    accent: "dose",
    label:
      "One dose has been proven to be enough for most girls.",
    icon: { src: "/images/ribbon.svg", width: 56, height: 56 },
  },
];

export function TheNumbers() {
  return (
    <Section
      id="numbers"
      tone="light"
      padding="none"
      className="pb-20 sm:pb-28"
    >
      <Container>
        {/* Watermark headline — pale, oversized, bleeding slightly left */}
        <h2 className="font-heading text-display-lg leading-[0.85] select-none pt-10 lg:pt-14">
          <span className="uppercase">The numbers </span>
          <span className="font-display text-brand-800 font-medium italic">
            behind the silence
          </span>
        </h2>

        <p className="max-w-md text-sm leading-relaxed sm:text-base xl:pt-3">
          Behind every number is a woman who deserves to hear about this sooner.
        </p>

        {/* Five figures: two-up on small screens, then three over two, centred. */}
        <div className="mt-16 flex flex-wrap justify-center gap-10 lg:mt-24 lg:gap-12">
          {STATS.map((stat, index) => (
            <div
              key={index}
              className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-2rem)]"
            >
              <StatCard {...stat} />
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center lg:mt-20">
          <Button
            variant="brand"
            size="cta"
            nativeButton={false}
            render={<Link href="/get-the-facts" />}
          >
            Get the facts
          </Button>
        </div>
      </Container>
    </Section>
  );
}
