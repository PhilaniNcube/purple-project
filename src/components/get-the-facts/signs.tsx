import Image from "next/image";
import Link from "next/link";

import { Container, Section } from "@/components/ds";
import { Button } from "@/components/ui/button";

/** The symptoms the band asks people to take seriously. */
const SIGNS = [
  "Unusual vaginal bleeding or discharge",
  "Bleeding during intercourse",
  "Bleeding after menopause",
  "Lower abdominal pain that won't go away",
  "Urinary or bowel changes",
  "Bloating that lingers",
  "Abnormal growths on the vulva",
];


export function Signs() {
  return (
    <Section
      id="signs"
      tone="light"
      padding="none"
      className="isolate overflow-hidden bg-mist"
    >
      <div className="grid lg:grid-cols-[43%_1fr]">
        {/* Botanical anatomical illustration of the uterus. The artwork is
            keyed to a transparent PNG, so it sits directly in the mist band. */}
        <div className="relative aspect-square w-full overflow-hidden lg:aspect-auto lg:h-full">
          <Image
            src="/images/uterus-illustration.png"
            alt=""
            aria-hidden
            fill
            sizes="(min-width: 1024px) 43vw, 100vw"
            className="object-contain"
          />
        </div>

        <Container
          size="wide"
          className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-0 lg:py-8"
        >
          <div className="lg:pl-6">
            <h2 className="font-heading text-display-sm uppercase">
              <span className="block text-outline-2">Know</span>
              <span className="block text-foreground">The signs.</span>
            </h2>

            <div className="lg:pl-34">
              <p className="mt-8 max-w-xl font-display text-lg leading-snug font-bold italic text-pretty text-foreground">
                Early on, these cancers can be quiet, or look like everyday
                things. These are worth getting checked:
              </p>

              <ul className="mt-6 max-w-xl list-disc space-y-0.5 pl-5 text-sm leading-snug text-ink-800 marker:text-ink-400">
                {SIGNS.map((sign) => (
                  <li key={sign}>{sign}</li>
                ))}
              </ul>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-pretty text-ink-700">
                Early signs of all gynaecological cancers can be vague and easy to dismiss. With the average age of affected women falling between 15 and 44 years. This includes cervical cancer, ovarian and endometrial cancer.
              </p>

              <Button
                variant="ghost"
                size="lg"
                nativeButton={false}
                className="mt-6 border border-brand-500 px-6 text-brand-600 hover:bg-brand-500/10 hover:text-brand-700"
                render={<Link href="/resources" />}
              >
                Learn more
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
