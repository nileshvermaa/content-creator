"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import SocialIcon from "./SocialIcons";
import ViewsChart from "./ViewsChart";
import { Icon, SectionHead } from "./ds";
import { socials, youtubeShorts, instagramReels } from "@/lib/data";

const instagram = socials.find((s) => s.label === "Instagram")!;
const youtube = socials.find((s) => s.label === "YouTube")!;

function formatViews(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K` : String(n);
}

/** Rail header: tracked label with a hairline rule, then an "all" link. */
function RailHeader({
  icon,
  title,
  href,
  linkLabel,
}: {
  icon: string;
  title: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="mt-16 flex items-center gap-4">
      <h3 className="db-eyebrow db-eyebrow--rule flex-1 !text-ink">
        <span className="flex size-8 flex-none items-center justify-center rounded-full bg-accent text-ink-inverse">
          <SocialIcon name={icon} className="size-4" />
        </span>
        {title}
      </h3>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="db-btn db-btn--link text-[14px]"
      >
        {linkLabel}
      </a>
    </div>
  );
}

/** 9:16 Short — thumbnail until clicked, then swaps in the player. */
function ShortCard({ short, delay }: { short: (typeof youtubeShorts)[number]; delay: number }) {
  const [playing, setPlaying] = useState(false);

  return (
    <Reveal delay={delay}>
      <figure className="group relative aspect-[9/16] overflow-hidden bg-oat-950">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${short.id}?autoplay=1&playsinline=1&rel=0`}
            title={short.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${short.title}`}
            className="absolute inset-0 size-full text-left"
          >
            <Image
              src={`https://i.ytimg.com/vi/${short.id}/oardefault.jpg`}
              alt={short.title}
              fill
              sizes="(min-width: 768px) 260px, 45vw"
              className="object-cover"
            />
            {/* scrim behind overlaid type (opacity-scrim) */}
            <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-oat-950/[0.55] to-transparent" />

            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink transition-colors duration-150 group-hover:bg-brand group-hover:text-on-brand">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 translate-x-0.5" aria-hidden>
                <path d="M8 5.14v13.72L19 12 8 5.14Z" />
              </svg>
            </span>

            <span className="db-tag db-tag--wine absolute right-3 top-3 !h-6 !text-[11px]">Short</span>

            <figcaption className="absolute inset-x-0 bottom-0 p-4 text-ink-inverse">
              <p className="text-[15px] font-bold leading-snug">{short.title}</p>
              <p className="mt-1 text-[12px] font-medium tracking-[0.02em] opacity-90">
                {formatViews(short.views)} views · {short.date}
              </p>
            </figcaption>
          </button>
        )}
      </figure>
    </Reveal>
  );
}

/** Instagram reel — 9:16 cover frame (public/reels/<code>.jpg) that opens the reel on Instagram. */
function ReelCard({ reel, delay }: { reel: (typeof instagramReels)[number]; delay: number }) {
  const code = reel.url.match(/\/reel\/([^/?]+)/)?.[1];
  const brand = reel.tag?.replace(/^Brand collab\s*[-·]\s*/i, "");

  return (
    <Reveal delay={delay} className="w-[62vw] max-w-[16rem] shrink-0 snap-start sm:w-[38vw] lg:w-auto lg:max-w-none">
      <a
        href={reel.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch on Instagram: ${reel.caption}${brand ? ` (collab with ${brand})` : ""}`}
        className="group relative block aspect-[9/16] overflow-hidden bg-oat-950"
      >
        <Image
          src={`/reels/${code}.jpg`}
          alt=""
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 38vw, 62vw"
          className="object-cover"
        />
        {/* scrims behind overlaid type (opacity-scrim) */}
        <span className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-oat-950/[0.55] to-transparent" />
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-oat-950/[0.55] to-transparent" />

        <span className="absolute left-3 top-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink-inverse">
          <SocialIcon name="Instagram" className="size-3.5" />
          Reel
        </span>
        {brand && (
          <span className="db-tag db-tag--wine absolute right-3 top-3 !h-6 max-w-[60%] !text-[10px]">
            <span className="truncate">{brand}</span>
          </span>
        )}

        <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink transition-colors duration-150 group-hover:bg-brand group-hover:text-on-brand">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 translate-x-0.5" aria-hidden>
            <path d="M8 5.14v13.72L19 12 8 5.14Z" />
          </svg>
        </span>

        <span className="absolute inset-x-0 bottom-0 p-4 text-ink-inverse">
          <span className="line-clamp-2 block text-[15px] font-bold leading-snug">{reel.caption}</span>
          <span className="mt-1 block text-[12px] font-medium tracking-[0.02em] opacity-90">
            {reel.date}
          </span>
        </span>
      </a>
    </Reveal>
  );
}

/** Midnight tile closing a rail. */
function FollowCard({
  href,
  icon,
  handle,
  line,
  delay,
  tall = false,
}: {
  href: string;
  icon: string;
  handle: string;
  line: string;
  delay: number;
  tall?: boolean;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex h-full flex-col items-center justify-center gap-5 bg-surface-inverse p-8 text-center text-ink-inverse transition-colors duration-150 hover:bg-accent ${
          tall ? "aspect-[9/16]" : "min-h-80"
        }`}
      >
        <SocialIcon name={icon} className="size-9" />
        <span>
          <span className="block font-serif text-[22px] font-semibold">{handle}</span>
          <span className="mt-2 block text-[14px] leading-[20px] text-denim-200">{line}</span>
        </span>
        <span className="db-btn db-btn--outline-inverse db-btn--sm">
          Follow
          <Icon name="arrow-up-right" size={16} />
        </span>
      </a>
    </Reveal>
  );
}

export default function Watch() {
  return (
    <section id="watch" className="bg-surface-tint">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <SectionHead
          eyebrow="Social media showcase"
          title="The work, in"
          script="motion"
          lede="Brand collaborations, UGC and everyday stories from Instagram and YouTube."
        />

        <RailHeader
          icon="Instagram"
          title="Brand collabs & latest reels"
          href={instagram.href}
          linkLabel="All reels"
        />
        <div
          className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-4 sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0"
          aria-label="Instagram reels and brand collaborations"
        >
          {instagramReels.map((reel, i) => (
            <ReelCard key={reel.url} reel={reel} delay={0.05 * (i % 4)} />
          ))}
        </div>
        <p className="mt-3 text-[12px] font-medium text-ink-muted lg:hidden">
          Swipe to see every collaboration
        </p>

        <RailHeader
          icon="YouTube"
          title="Latest Shorts"
          href={youtube.href}
          linkLabel="All videos"
        />
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {youtubeShorts.map((short, i) => (
            <ShortCard key={short.id} short={short} delay={0.08 * i} />
          ))}
          <FollowCard
            href={youtube.href}
            icon="YouTube"
            handle={youtube.handle}
            line="Unfiltered stories, every week"
            delay={0.08 * youtubeShorts.length}
            tall
          />
        </div>

        <ViewsChart />
      </div>
    </section>
  );
}
