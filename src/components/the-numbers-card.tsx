"use client";

import Image from "next/image";
import { useId, useState } from "react";

export type Stat = {
  /** The headline figure, set in the heavy display face. */
  value: string;
  /** The italic serif accent. Omitted for a bare figure. */
  accent?: string;
  /**
   * Where the accent sits: `inline` for a superscript-style unit beside the
   * figure, `below` for a caption tucked under it (e.g. "1.5" + "million+").
   * Defaults to `below`.
   */
  accentPlacement?: "inline" | "below";
  label: string;
  /** The figure's artwork, with the intrinsic size `next/image` needs. */
  icon: { src: string; width: number; height: number };
};

/**
 * The card turn, shared by every figure.
 *
 * - `shell` — the transform a pointer device performs on hover, and on the
 *   card's expanded state, plus its timing.
 * - `back`  — the same turn pre-applied to the reverse face so it lands upright
 *   and facing the viewer once the shell has turned.
 *
 * Both are gated on motion and hover: the turn only happens where a pointer can
 * hover and motion is allowed. Touch screens and reduced-motion visitors get a
 * flat back, never a pre-rotated one, so the peel and cross-fade fallbacks
 * below can put it underneath the front.
 */
type Reveal = { shell: string; back: string };

const REVEAL: Reveal = {
  shell:
    "duration-500 ease-out-quart motion-safe:group-hover:[transform:rotateY(180deg)] turn-device:group-aria-expanded:[transform:rotateY(180deg)]",
  back: "turn-device:[transform:rotateY(180deg)]",
};

const FACE =
  "absolute inset-0 flex flex-col items-center rounded-2xl border p-4 text-center [backface-visibility:hidden] motion-reduce:transition-opacity";

/**
 * A single figure in "The numbers".
 *
 * Pointer devices turn the card on hover, or pin it open with a click. Touch
 * screens have no hover, so the card becomes a dog-eared page: the front's
 * bottom-right corner is already folded back — masked away to show the purple
 * reverse underneath, with the flap resting just inside the crease — and a tap
 * peels the whole front away along that diagonal. Tapping again folds it back
 * down. `--stat-peel` drives the mask edge; see the "touch peel" block in
 * globals.css.
 *
 * The two interactions share `aria-expanded`, and the reverse is described by
 * the button, so screen readers get the figure, its state and its description
 * regardless of how the card is revealed.
 */
export function StatCard({
  value,
  accent,
  accentPlacement = "below",
  label,
  icon,
}: Stat) {
  const [open, setOpen] = useState(false);
  const descriptionId = useId();

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={[value, accent].filter(Boolean).join(" ")}
      aria-describedby={descriptionId}
      onClick={() => setOpen((current) => !current)}
      className="stat-card group block w-full cursor-pointer rounded-2xl text-left perspective-[1000px] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 motion-safe:active:scale-[0.99]"
    >
      <div
        className={`relative min-h-50 transform-3d transition-transform will-change-transform motion-reduce:transition-none ${REVEAL.shell}`}
      >
        {/* Reverse — the description. It sits underneath on touch (and shows
            through the peeled corner); on pointer devices it is pre-rotated so
            the turn lands upright. */}
        <div
          id={descriptionId}
          className={`${FACE} stat-card__back justify-center gap-4 border-brand-800/30 bg-brand-700 text-white/95 shadow-brand motion-reduce:opacity-0 motion-reduce:group-hover:opacity-100 motion-reduce:group-aria-expanded:opacity-100 ${REVEAL.back}`}
        >
          <Image
            src={icon.src}
            alt={value}
            aria-hidden
            width={icon.width}
            height={icon.height}
            className="h-auto max-w-full"
          />
          <span className="max-w-[28ch] text-sm leading-relaxed text-balance">
            {label}
          </span>
        </div>

        {/* Front — the figure, set as the brand's two-voice lockup, and on
            touch the sticker that peels away. It is opaque there so the purple
            reverse never tints it, and the corner mask is the peeled edge. */}
        <div
          className={`${FACE} stat-card__front justify-start border-brand-200/70 bg-lavender/60 no-hover:border-brand-200 no-hover:bg-lavender motion-reduce:group-hover:opacity-0 motion-reduce:group-aria-expanded:opacity-0`}
        >
          {accentPlacement === "inline" ? (
            <span className="flex items-start font-heading text-display-lg text-primary">
              {value}
              {accent ? (
                <span className="mt-[0.06em] ml-0.5 font-display text-script-md italic text-brand-400">
                  {accent}
                </span>
              ) : null}
            </span>
          ) : (
            <span className="flex flex-col items-start">
              <span className="font-heading text-display-lg text-primary">
                {value}
              </span>
              {accent ? (
                <span className="-mt-[0.24em] font-display text-script-md italic text-brand-400">
                  {accent}
                </span>
              ) : null}
            </span>
          )}

          {/* The folded corner itself: the mask has already cut the page's
              corner away, and this element's two pseudo-layers are the flap
              (inset) and its paper edge. Hidden unless the peel is active. */}
          <span aria-hidden className="stat-card__dogear" />

          {/* Touch-only affordance, tucked opposite the peeled corner. Pointer
              visitors have hover, which needs no label. */}
          <span
            aria-hidden
            className="mt-auto hidden self-start text-xs font-semibold uppercase tracking-[0.14em] text-brand-500 no-hover:flex"
          >
            Peel to reveal
          </span>
        </div>
      </div>
    </button>
  );
}
