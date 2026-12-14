import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { Container } from "@/components/ds";
import { Button } from "@/components/ui/button";

type ResourcesHeroProps = {
  description?: null | string;
};

/**
 * Resources hero — "Share the knowledge / protect women."
 *
 * Picks up directly from the "Share the knowledge" band on the homepage: the
 * water-drop ripple footage (`drops.mp4`) fills the viewport in monochrome
 * multiply over deep brand violet, with dark vertical scrims keeping the
 * transparent nav, centred two-voice lockup and scroll cue crisp.
 */
export function ResourcesHero({ description }: ResourcesHeroProps) {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh w-full flex-col overflow-clip bg-brand-800 text-white"
    >
      {/* Background footage — picks up from "Share the knowledge" on the homepage */}
      <video
        className="pointer-events-none absolute inset-0 -z-20 size-full object-cover grayscale mix-blend-multiply opacity-85 motion-reduce:hidden"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src="/videos/drops.mp4" type="video/mp4" />
      </video>

      {/* Vertical brand scrims — darken top and bottom edges for the
          transparent nav and scroll cue while letting ripples read through
          the centre. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-b from-brand-950/80 via-brand-900/20 to-brand-950/85"
      />

      <Container className="relative flex flex-1 flex-col items-center justify-center py-28 text-center">
        <h1 className="flex w-full flex-col items-center">
          <span className="block font-heading text-display-md tracking-[0.02em] uppercase text-white text-outline-2">
            Share the knowledge
          </span>

          <span className="mbs-1 block font-display text-script-lg italic text-white sm:mbs-2">
            protect women.
          </span>
        </h1>

        <p
          className="mbs-10 max-w-3xl text-lg leading-snug font-semibold text-balance text-white sm:text-xl"
          data-speakable
        >
          {description ??
            "Browse articles, guides and reports on gynaecological cancer, chosen for patients, supporters and healthcare partners."}
        </p>

        <p className="mbs-5 max-w-2xl text-base leading-relaxed text-pretty text-white/85">
          We strive to share information that is fact-checked and
          evidence-based, backed by reputable medical sources.
        </p>

        <Button
          variant="inverse-outline"
          size="cta"
          nativeButton={false}
          className="mbs-10"
          render={<Link href="#resources" />}
        >
          Browse resources
        </Button>
      </Container>

      <Link
        href="#resources"
        aria-label="Scroll to resources"
        className="relative mx-auto mbe-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.97] motion-safe:transition-[background-color,transform] motion-safe:duration-150 motion-safe:ease-out"
      >
        <ArrowDown aria-hidden className="size-6 motion-safe:animate-float" />
      </Link>
    </section>
  );
}
