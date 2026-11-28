import Image from "next/image";
import Reveal from "./Reveal";
import { Eyebrow } from "./ds";
import { about, site } from "@/lib/data";

const glance = [
  ["Base", site.location],
  ["Currently", "MBA @ IIT Patna"],
  ["Focus", "Content × Strategy"],
  ["Status", "Open to roles & briefs"],
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7">
          <Eyebrow>About me</Eyebrow>
          {/* the confession: display line → impact line in a Wine box → one script word */}
          <Reveal>
            <h2 className="db-mixed mt-6">
              <span className="db-mixed__serif">Every brand has a story.</span>
              <span className="db-mixed__highlight">I make people watch it,</span>
              <span className="db-mixed__script">beautifully</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[62ch] text-[18px] leading-[28px] text-ink">{about.intro}</p>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[24px] text-ink-muted">
              {about.philosophy}
            </p>
          </Reveal>
        </div>

        <aside className="md:col-span-5">
          <Reveal delay={0.15}>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-sunken shadow-[var(--shadow-paper)]">
                <Image
                  src="/pragati.jpg"
                  alt="Pragati Srivastava smiling at a café table in Lucknow"
                  fill
                  sizes="(min-width: 768px) 420px, 92vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[12px] font-medium tracking-[0.02em] text-ink-muted">
                Lucknow · coffee first, content second
              </figcaption>
            </figure>
            <dl className="mt-6 rounded-[12px] border border-line bg-surface-raised p-6">
              <Eyebrow className="mb-2">At a glance</Eyebrow>
              {glance.map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-4 border-t border-line py-3 text-[14px] leading-[20px]"
                >
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="text-right font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}
