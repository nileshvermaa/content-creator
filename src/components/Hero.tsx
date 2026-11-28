import Image from "next/image";
import { Emblem, Eyebrow, Icon, Sparkle } from "./ds";
import { site, heroLabels, achievements } from "@/lib/data";
import { hasResume } from "@/lib/resume";

/** Fine 1.5px leader line pointing at the photo. Drawn pointing right; flipped per corner. */
function Leader({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`hidden w-20 shrink-0 text-ink-denim md:block lg:w-24 ${className}`}
    >
      <path d="M2 34C30 34 52 28 86 8" />
      <path d="M76 6l10 2-3 10" />
    </svg>
  );
}

function Label({ n, text }: { n: string; text: string }) {
  return (
    <span className="flex flex-col gap-1">
      <span className="db-eyebrow">{n}</span>
      <span className="font-serif text-[20px] italic leading-tight text-ink md:text-[26px]">
        {text}
      </span>
    </span>
  );
}

const medal = achievements[0];

export default function Hero() {
  return (
    <header id="home" className="relative overflow-hidden px-6 pb-16 pt-24 md:px-10 md:pb-24">
      <div className="mx-auto max-w-6xl">
        {/* style-guide header row */}
        <div className="grid grid-cols-2 gap-4 border-b border-line pb-3 pt-2 md:grid-cols-3">
          <Eyebrow className="!text-ink-brand">Portfolio · 2026</Eyebrow>
          <Eyebrow className="hidden text-center !text-ink-denim md:block">
            Content · UGC · Social · Marketing
          </Eyebrow>
          <Eyebrow className="text-right !text-ink-brand">{site.location}</Eyebrow>
        </div>

        {/* masthead: Bodoni caps + one script word overlapping the baseline */}
        <h1 className="mt-12 flex flex-col items-center text-center md:mt-16">
          <span className="font-display text-[clamp(56px,13vw,148px)] font-normal leading-[0.9] tracking-[0.02em] text-ink">
            PRAGATI
          </span>
          <span className="-mt-[0.32em] font-script text-[clamp(48px,9vw,104px)] leading-none text-ink-brand">
            Srivastava
          </span>
          <span className="sr-only"> — {site.role}</span>
        </h1>

        {/* arch photo, a label and leader line off each corner */}
        <div className="relative mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-[1fr_auto_1fr] md:grid-rows-2 md:gap-x-6 md:gap-y-28">
          <div className="relative col-span-2 justify-self-center md:col-span-1 md:col-start-2 md:row-span-2 md:row-start-1">
            <div className="db-arch h-[min(108vw,440px)] w-[min(80vw,340px)]">
              <div className="db-arch__inner">
                <Image
                  src="/pragati-night.jpg"
                  alt="Portrait of Pragati Srivastava in a red dress at night"
                  fill
                  priority
                  sizes="(min-width: 768px) 320px, 76vw"
                  className="object-cover object-[50%_45%]"
                />
              </div>
            </div>
            <Emblem
              id="hero-medal"
              text="STATE LEVEL ✦ GOLD MEDALLIST ✦ 2026 ✦ "
              monogram="Gold"
              label={`${medal.title}, ${medal.year}`}
              size={112}
              className="absolute -bottom-6 -right-8 md:-right-12 md:size-[132px]"
            />
            <Sparkle size={30} className="absolute -left-8 top-10 text-denim-300" />
            <Sparkle size={16} className="absolute -left-2 top-24 text-denim-300" />
          </div>

          <p className="flex items-center justify-center gap-3 md:col-start-1 md:row-start-1 md:justify-end md:self-end md:text-right">
            <Label n="01" text={heroLabels.topLeft} />
            <Leader />
          </p>
          <p className="flex items-center justify-center gap-3 md:col-start-3 md:row-start-1 md:justify-start md:self-end">
            <Leader className="-scale-x-100" />
            <Label n="02" text={heroLabels.topRight} />
          </p>
          <p className="flex items-center justify-center gap-3 md:col-start-1 md:row-start-2 md:justify-end md:self-start md:text-right">
            <Label n="03" text={heroLabels.bottomLeft} />
            <Leader className="-scale-y-100" />
          </p>
          <p className="flex items-center justify-center gap-3 md:col-start-3 md:row-start-2 md:justify-start md:self-start">
            <Leader className="-scale-100" />
            <Label n="04" text={heroLabels.bottomRight} />
          </p>
        </div>

        <p className="mx-auto mt-16 max-w-2xl text-center font-serif text-[22px] italic leading-[1.3] text-ink md:text-[26px]">
          {site.tagline}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-center text-[16px] leading-[24px] text-ink-muted">
          {site.availability}.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {hasResume && (
            <a
              href={site.resume}
              download="Pragati-Srivastava-Resume.pdf"
              className="db-btn db-btn--primary db-btn--lg"
            >
              <Icon name="download" size={20} />
              Download résumé
            </a>
          )}
          <a href="#brands" className="db-btn db-btn--outline db-btn--lg">
            See the work
            <Icon name="arrow-right" size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}
