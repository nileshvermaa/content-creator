import Reveal from "./Reveal";
import { SectionHead } from "./ds";
import { services } from "@/lib/data";

/** What she offers, laid out like an Instagram feed row of 4:5 tiles. */
export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <SectionHead
        eyebrow="Services"
        title="Four ways I can"
        script="help"
        lede="From the first idea to the monthly report — content, UGC, social media management and marketing strategy under one roof."
      />

      <ul className="mt-12 grid gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={0.06 * i}>
              <div className={`db-tile db-tile--${s.tone}`}>
                <span className="db-tile__corner db-tile__corner--tl">Pragati</span>
                <span className="db-tile__corner db-tile__corner--tr">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="db-tile__corner db-tile__corner--bl">{s.corner}</span>
                <span className="db-tile__corner db-tile__corner--br" aria-hidden>
                  →
                </span>
                <h3 className="db-tile__title">
                  {s.title}
                  <em>{s.italic}</em>
                </h3>
              </div>
              <p className="mt-4 text-[14px] leading-[20px] text-ink-muted">{s.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
