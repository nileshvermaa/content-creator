import Reveal from "./Reveal";
import BrandGallery from "./BrandGallery";
import { Eyebrow, Icon, SectionHead } from "./ds";
import { brands, brandCount } from "@/lib/data";

export default function Brands() {
  return (
    <section id="brands" className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHead
          eyebrow="Brand experience"
          title="Brands I've"
          script="partnered"
          lede="Beauty, wellness and lifestyle collaborations — reels, UGC and product stories. Repeat partners are marked."
        />
        <div className="text-right">
          <p className="font-display text-[clamp(64px,9vw,112px)] leading-[0.92] tracking-[-0.02em] text-ink-brand">
            {brandCount}
          </p>
          <Eyebrow>Brands served</Eyebrow>
        </div>
      </div>

      <Reveal>
        <ul className="mt-12 grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((b) => {
            const body = (
              <>
                {b.times && (
                  <span className="db-tag db-tag--wine absolute right-3 top-3 !h-6 !px-2.5 !text-[11px]">
                    ×{b.times}
                    <span className="sr-only"> collaborations</span>
                  </span>
                )}
                <span className="font-serif text-[22px] font-semibold leading-[1.15] text-ink">
                  {b.name}
                </span>
                <span className="text-[12px] font-medium leading-[16px] text-ink-muted">{b.note}</span>
              </>
            );
            const cell =
              "relative flex h-full min-h-32 flex-col items-center justify-center gap-2 p-5 text-center";
            return (
              <li key={b.name} className="border-b border-r border-line bg-surface-raised">
                {b.href ? (
                  <a
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cell} transition-colors duration-150 hover:bg-accent-soft`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={cell}>{body}</div>
                )}
              </li>
            );
          })}
          <li className="flex min-h-32 flex-col items-center justify-center gap-2 border-b border-r border-line bg-surface-inverse p-5 text-center text-ink-inverse">
            <span className="font-display text-[28px] italic leading-none">and many more</span>
            <span className="db-eyebrow !text-denim-200">{brandCount} in total</span>
          </li>
        </ul>
        <p className="mt-4 flex items-center gap-2 text-[14px] leading-[20px] text-ink-muted">
          <span className="db-tag db-tag--wine !h-6 !px-2.5 !text-[11px]">×3</span>
          Number of separate collaborations with the same brand.
          <Icon name="arrow-up-right" size={16} className="ml-2 text-ink-denim" />
          Opens the reel or brand page.
        </p>
      </Reveal>

      <BrandGallery />
    </section>
  );
}
